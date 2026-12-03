import { newChallenge, checkAnswer, newPass } from "@/lib/captcha";

// Spam check used before email drafts and Planet AI (see lib/captcha.js).
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const h = hits.get(ip) ?? { n: 0, t: now };
  if (now - h.t > 60_000) { h.n = 0; h.t = now; }
  h.n++; hits.set(ip, h);
  if (hits.size > 5000) hits.clear();
  return h.n > 20;
}

export async function GET() {
  return Response.json(newChallenge(), { headers: noStore });
}

export async function POST(req) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (tooMany(ip)) return Response.json({ ok: false, error: "Too many attempts. Please wait a minute." }, { status: 429, headers: noStore });
  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid request." }, { status: 400, headers: noStore }); }
  const { token, answer, website, ms } = body || {};
  // `website` is a hidden field people never see: bots that fill it are rejected. So are instant (sub-second) answers.
  if (website || Number(ms) < 1200 || !checkAnswer(token, answer)) {
    return Response.json({ ok: false, error: "That answer was not right. Please try the new question." }, { status: 400, headers: noStore });
  }
  return Response.json({ ok: true, ...newPass() }, { headers: noStore });
}
