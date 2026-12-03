// Self-hosted image captcha (no outside service, no keys, no tracking).
// 1. GET /api/captcha gives a small sum drawn as a distorted picture, plus a signed token.
// 2. POST /api/captcha checks the answer and returns a "pass" valid for 12 hours.
// 3. The Planet AI chat endpoint only answers requests that carry a valid pass.
// Optional: set CAPTCHA_SECRET in .env.local / your host to any long random text.
import crypto from "crypto";

const SECRET = process.env.CAPTCHA_SECRET || process.env.GEMINI_API_KEY || crypto.randomBytes(32).toString("hex");
const CHALLENGE_MS = 5 * 60_000; // a question must be answered within 5 minutes
const PASS_MS = 12 * 60 * 60_000; // a solved check is remembered for 12 hours

const sign = (text) => crypto.createHmac("sha256", SECRET).update(text).digest("base64url");
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const rnd = (min, max) => min + crypto.randomInt(max - min + 1);

// Each question can be solved once
const used = new Map();
function markUsed(nonce, exp) {
  const now = Date.now();
  if (used.size > 5000) for (const [k, e] of used) if (e < now) used.delete(k);
  if (used.has(nonce)) return false;
  used.set(nonce, exp);
  return true;
}

function drawSvg(text) {
  const w = 168, h = 56;
  const colors = ["#287a73", "#24343b", "#4f8290", "#39766f", "#527f87"];
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" rx="10" fill="#eef4f2"/>`;
  for (let i = 0; i < 6; i++) {
    out += `<path d="M${rnd(0, w)} ${rnd(0, h)} Q${rnd(0, w)} ${rnd(0, h)} ${rnd(0, w)} ${rnd(0, h)}" stroke="${colors[rnd(0, 4)]}" stroke-opacity=".35" stroke-width="${rnd(1, 2)}" fill="none"/>`;
  }
  for (let i = 0; i < 30; i++) out += `<circle cx="${rnd(0, w)}" cy="${rnd(0, h)}" r="${rnd(1, 2)}" fill="${colors[rnd(0, 4)]}" fill-opacity=".3"/>`;
  const chars = [...text];
  const step = (w - 24) / chars.length;
  chars.forEach((c, i) => {
    const x = 14 + i * step + rnd(0, 6), y = 37 + rnd(-6, 6);
    out += `<text x="${x}" y="${y}" transform="rotate(${rnd(-22, 22)} ${x} ${y})" font-family="Verdana,Arial,sans-serif" font-size="${rnd(23, 29)}" font-weight="700" fill="${colors[rnd(0, 4)]}">${c}</text>`;
  });
  return `data:image/svg+xml;base64,${Buffer.from(out + "</svg>").toString("base64")}`;
}

export function newChallenge() {
  let a = rnd(3, 15), b = rnd(1, 9);
  const plus = crypto.randomInt(2) === 0;
  if (!plus && b > a) [a, b] = [b, a];
  const answer = plus ? a + b : a - b;
  const exp = Date.now() + CHALLENGE_MS;
  const nonce = crypto.randomBytes(9).toString("base64url");
  return { image: drawSvg(`${a}${plus ? "+" : "−"}${b}=?`), token: `${exp}.${nonce}.${sign(`c.${answer}.${exp}.${nonce}`)}` };
}

export function checkAnswer(token, answer) {
  const [exp, nonce, sig] = String(token || "").split(".");
  const n = String(answer ?? "").trim();
  if (!exp || !nonce || !sig || !/^-?\d{1,3}$/.test(n) || Number(exp) < Date.now()) return false;
  if (!same(sig, sign(`c.${Number(n)}.${exp}.${nonce}`))) return false;
  return markUsed(nonce, Number(exp));
}

export function newPass() {
  const exp = Date.now() + PASS_MS;
  return { pass: `${exp}.${sign(`p.${exp}`)}`, exp };
}

export function checkPass(pass) {
  const [exp, sig] = String(pass || "").split(".");
  return Boolean(exp && sig && Number(exp) > Date.now() && same(sig, sign(`p.${exp}`)));
}
