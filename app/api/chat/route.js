import { systemFor, answerFor } from "@/lib/assistant";
import { checkPass } from "@/lib/captcha";
import { matchBank } from "@/lib/answerBank";

// Planet AI chat endpoint.
// 1. Questions covered by lib/answerBank.js are answered instantly, without Gemini.
// 2. Anything else goes to Google Gemini (key: GEMINI_API_KEY, never sent to the browser), with a time limit.
// 3. If Gemini is slow or fails, the closest instant answer (or a "contact us" reply) is used.
// "Lite" is Gemini's fastest model. Set GEMINI_MODEL in your host's settings to use another one.
const MODEL = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";
const FIRST_WORDS_MS = 12_000; // give up on Gemini if it has not started answering by then
const SURE = 0.6; // instant-answer match needed to skip Gemini (0..1)
const CLOSE = 0.4; // match good enough to use when Gemini is unavailable

// Simple abuse protection: at most 15 questions per minute per visitor (protects your Gemini quota).
// This counter lives in server memory, so on serverless hosting use a shared store (e.g. Upstash) for strict limits.
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const h = hits.get(ip) ?? { n: 0, t: now };
  if (now - h.t > 60_000) { h.n = 0; h.t = now; }
  h.n++; hits.set(ip, h);
  if (hits.size > 5000) hits.clear();
  return h.n > 15;
}

export async function POST(req) {
  // Spam check: the visitor must have solved the quick check (components/Captcha.jsx) first
  if (!checkPass(req.headers.get("x-planet-pass"))) return Response.json({ needCaptcha: true, reply: "Please complete the quick check first." }, { status: 401 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (tooMany(ip)) return Response.json({ reply: "Too many questions in a short time. Please wait a minute, or email erp@planetsol.co.in." }, { status: 429 });
  if (Number(req.headers.get("content-length") || 0) > 20_000) return Response.json({ reply: "Message too long." }, { status: 413 });
  let body;
  try { body = await req.json(); } catch { return Response.json({ reply: "Invalid request." }, { status: 400 }); }
  const { messages: rawMessages = [], lang: rawLang = "en" } = body;
  const messages = Array.isArray(rawMessages) ? rawMessages : [];
  const lang = ["en", "hi", "mr"].includes(rawLang) ? rawLang : "en";
  const clean = messages.slice(-10).map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: String(m.content).slice(0, 1500) }] }));
  const last = clean.filter((m) => m.role === "user").pop()?.parts[0].text ?? "";
  const key = process.env.GEMINI_API_KEY;

  // X-Planet-AI says which path answered ("bank", "gemini", "no-key", "gemini-timeout", "gemini-403-PERMISSION_DENIED"...),
  // to diagnose the live site from the browser's Network tab. It never includes the key.
  const reply = (text, reason) => Response.json({ reply: text }, { headers: { "X-Planet-AI": reason } });

  // 1. Instant answer from the answer bank
  const hit = matchBank(last);
  const instant = hit.item?.[lang] ?? (lang === "en" ? hit.item?.en : null);
  if (hit.score >= SURE && instant) return reply(instant, "bank");

  // 2. Gemini
  const why = { reason: key ? "no-question" : "no-key" };
  if (key && clean.length) {
    const stream = await geminiStream(key, systemFor(lang), clean, why);
    if (stream) return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no", "X-Planet-AI": "gemini" } });
  }
  // 3. Gemini missing, slow or failed: closest instant answer, else the built-in answers
  if (hit.score >= CLOSE && hit.item) return reply(hit.item[lang] ?? hit.item.en, why.reason + ",bank");
  return reply(answerFor(last, lang), why.reason);
}

// Speed: "thinking" makes Gemini take several seconds before it writes anything, and short
// answers about Tally don't need it. Newer models take thinkingLevel, older (2.5) ones take
// thinkingBudget, so we try each and remember which one this model accepts.
const THINKING = [{ thinkingLevel: "minimal" }, { thinkingBudget: 0 }, null];
let thinkingIdx = 0;

async function startGemini(key, system, contents, why, signal) {
  for (let i = thinkingIdx; i < THINKING.length; i++) {
    const generationConfig = { maxOutputTokens: 600, ...(THINKING[i] && { thinkingConfig: THINKING[i] }) };
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig }),
      signal,
      cache: "no-store",
    });
    if (r.ok) { thinkingIdx = i; return r; }
    const err = await r.text().catch(() => "");
    if (r.status === 400 && /think/i.test(err) && i < THINKING.length - 1) continue; // this model wants another setting
    console.error("Gemini error:", r.status, err.slice(0, 300));
    let code = ""; try { const e = JSON.parse(err).error; code = e?.details?.find((d) => d.reason)?.reason || e?.status || ""; } catch {}
    why.reason = `gemini-${r.status}${code ? "-" + code.replace(/[^A-Z_]/g, "") : ""}`;
    return null;
  }
  return null;
}

// Waits for Gemini's first words (at most FIRST_WORDS_MS), then streams the rest to the browser as plain text.
// Returns null if Gemini fails or is too slow, so the caller can answer another way.
async function geminiStream(key, system, contents, why) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), FIRST_WORDS_MS);
  const dec = new TextDecoder();
  let reader, buf = "";
  const pieces = (chunk) => {
    const out = [];
    buf += chunk;
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line.startsWith("data:")) continue;
      let j; try { j = JSON.parse(line.slice(5)); } catch { continue; }
      const text = j.candidates?.[0]?.content?.parts?.filter((p) => !p.thought).map((p) => p.text || "").join("") || "";
      if (text) out.push(text);
    }
    return out;
  };
  let first = "";
  try {
    const r = await startGemini(key, system, contents, why, ctl.signal);
    if (!r?.body) { clearTimeout(timer); return null; }
    reader = r.body.getReader();
    while (!first) {
      const { done, value } = await reader.read();
      if (done) break;
      first = pieces(dec.decode(value, { stream: true })).join("").trimStart();
    }
  } catch (e) {
    why.reason = ctl.signal.aborted ? "gemini-timeout" : "gemini-unreachable";
    console.error("Gemini request failed:", why.reason, e.message);
  }
  clearTimeout(timer);
  if (!first) { reader?.cancel().catch(() => {}); if (why.reason === "no-question") why.reason = "gemini-empty"; return null; }
  const enc = new TextEncoder();
  return new ReadableStream({
    async start(out) {
      out.enqueue(enc.encode(first));
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          for (const t of pieces(dec.decode(value, { stream: true }))) out.enqueue(enc.encode(t));
        }
      } catch (e) { console.error("Gemini stream failed:", e.message); }
      out.close();
    },
    cancel() { reader.cancel().catch(() => {}); },
  });
}
