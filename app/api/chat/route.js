import { systemFor, answerFor } from "@/lib/assistant";
import { checkPass } from "@/lib/captcha";

// Planet AI chat endpoint, powered by Google Gemini.
// The key is read from .env.local (GEMINI_API_KEY). It never goes to the browser.
const MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";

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

  // X-Planet-AI says which path answered (e.g. "no-key", "gemini-403-PERMISSION_DENIED"), to diagnose
  // the live site from the browser's Network tab. It never includes the key.
  const why = { reason: key ? "no-question" : "no-key" };
  if (key && clean.length) {
    const stream = await geminiStream(key, systemFor(lang), clean, () => answerFor(last, lang), why);
    if (stream) return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no", "X-Planet-AI": "gemini" } });
  }
  // No key, or Gemini could not start: built-in answers in the chosen language
  return Response.json({ reply: answerFor(last, lang) }, { headers: { "X-Planet-AI": why.reason } });
}

// Speed: "thinking" makes Gemini take several seconds before it writes anything, and short
// answers about Tally don't need it. Newer models take thinkingLevel, older (2.5) ones take
// thinkingBudget, so we try each and remember which one this model accepts.
const THINKING = [{ thinkingLevel: "minimal" }, { thinkingBudget: 0 }, null];
let thinkingIdx = 0;

async function startGemini(key, system, contents, why) {
  for (let i = thinkingIdx; i < THINKING.length; i++) {
    const generationConfig = { maxOutputTokens: 800, ...(THINKING[i] && { thinkingConfig: THINKING[i] }) };
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig }),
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

// Streams the answer to the browser as plain text, word by word, as Gemini writes it.
// Returns null if Gemini could not start, so the caller can use the built-in answers.
async function geminiStream(key, system, contents, fallback, why) {
  let r;
  try { r = await startGemini(key, system, contents, why); } catch (e) { console.error("Gemini request failed:", e.message); why.reason = "gemini-unreachable"; }
  if (!r?.body) return null;
  const reader = r.body.getReader();
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  return new ReadableStream({
    async start(ctl) {
      let buf = "", sent = false;
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          let i;
          while ((i = buf.indexOf("\n")) >= 0) {
            const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
            if (!line.startsWith("data:")) continue;
            let j; try { j = JSON.parse(line.slice(5)); } catch { continue; }
            const text = j.candidates?.[0]?.content?.parts?.filter((p) => !p.thought).map((p) => p.text || "").join("") || "";
            if (text) { ctl.enqueue(enc.encode(sent ? text : text.trimStart())); sent = true; }
          }
        }
      } catch (e) { console.error("Gemini stream failed:", e.message); }
      if (!sent) ctl.enqueue(enc.encode(fallback())); // nothing came back: use the built-in answer
      ctl.close();
    },
    cancel() { reader.cancel().catch(() => {}); },
  });
}
