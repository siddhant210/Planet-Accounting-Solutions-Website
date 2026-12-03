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

  if (key && clean.length) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: "POST",
        headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemFor(lang) }] },
          contents: clean,
          generationConfig: { maxOutputTokens: 1000 },
        }),
      });
      const j = await r.json();
      if (!r.ok) console.error("Gemini error:", r.status, j.error?.message);
      const reply = j.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
      if (reply) return Response.json({ reply });
    } catch (e) {
      console.error("Gemini request failed:", e.message);
    }
  }
  // No key, or Gemini failed: built-in answers in the chosen language
  return Response.json({ reply: answerFor(last, lang) });
}