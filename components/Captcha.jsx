"use client";
// "Quick check" shown once per visit before email drafts and Planet AI.
// The question comes from /api/captcha (see lib/captcha.js). If that endpoint can't be reached,
// a simple in-browser sum is used so visitors can still email you.
import { useEffect, useRef, useState } from "react";
import ProgressButton from "./ProgressButton";

const KEY = "planet-pass";

// Returns the saved pass if it is still valid. serverOnly: ignore the in-browser fallback pass.
export function getPass({ serverOnly = false } = {}) {
  try {
    const p = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (!p || p.exp < Date.now() || (serverOnly && p.local)) return null;
    return p.pass;
  } catch { return null; }
}
export function clearPass() { try { sessionStorage.removeItem(KEY); } catch {} }
function savePass(p) { try { sessionStorage.setItem(KEY, JSON.stringify(p)); } catch {} }

function localChallenge() {
  const a = 3 + Math.floor(Math.random() * 12), b = 1 + Math.floor(Math.random() * 9);
  return { local: true, text: `${a} + ${b} = ?`, answer: a + b };
}

export default function Captcha({ onPass, compact = false }) {
  const [ch, setCh] = useState(null);
  const [answer, setAnswer] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const passed = (pass) => { setDone(true); setTimeout(() => onPass?.(pass), 600); }; // time to see the tick
  const shown = useRef(Date.now());
  const hp = useRef(null);
  const input = useRef(null);

  async function load() {
    setAnswer(""); shown.current = Date.now();
    try {
      const r = await fetch("/api/captcha", { cache: "no-store" });
      if (!r.ok) throw new Error();
      setCh(await r.json());
    } catch { setCh(localChallenge()); }
  }
  useEffect(() => { load(); }, []);
  useEffect(() => { if (ch) input.current?.focus({ preventScroll: true }); }, [ch]);

  async function submit(e) {
    e.preventDefault(); e.stopPropagation();
    if (!ch || busy || done || !answer.trim()) return;
    setErr("");
    if (hp.current?.value) return; // bot
    if (ch.local) {
      if (Number(answer) === ch.answer && Date.now() - shown.current > 1200) {
        const p = { pass: "local", exp: Date.now() + 12 * 3600_000, local: true };
        savePass(p); passed(p.pass);
      } else { setErr("That answer was not right. Please try again."); setCh(localChallenge()); setAnswer(""); }
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/captcha", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: ch.token, answer, website: hp.current?.value || "", ms: Date.now() - shown.current }),
      });
      const j = await r.json();
      if (j.ok) { savePass({ pass: j.pass, exp: j.exp }); passed(j.pass); }
      else { setErr(j.error || "Please try again."); load(); }
    } catch { setErr("Connection problem. Please try again."); load(); }
    setBusy(false);
  }

  return (
    <form className={"cap" + (compact ? " cap-c" : "")} onSubmit={submit} noValidate>
      <div className="cap-h">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
        <b>Quick check</b><span>Solve the sum to show you are not a robot.</span>
      </div>
      <div className="cap-row">
        <div className="cap-img" aria-live="polite">
          {!ch ? <span className="cap-load sk" role="status" aria-label="Loading" />
            : ch.local ? <span className="cap-txt">{ch.text}</span>
            : <img src={ch.image} alt="Sum to solve, shown as a picture" width="168" height="56" />}
        </div>
        <button type="button" className="cap-new" onClick={load} aria-label="Show a different question" title="New question">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 4v5h-5" /></svg>
        </button>
      </div>
      {/* Honeypot: hidden from people, bots tend to fill it */}
      <input ref={hp} className="cap-hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="cap-row">
        <input ref={input} inputMode="numeric" pattern="-?[0-9]*" maxLength={4} value={answer} onChange={(e) => setAnswer(e.target.value.replace(/[^\d-]/g, ""))} placeholder="Your answer" aria-label="Answer to the sum" />
        <ProgressButton state={done ? "done" : busy ? "busy" : "idle"} disabled={!ch}>Continue</ProgressButton>
      </div>
      {err && <p className="cap-err" role="alert">{err}</p>}
    </form>
  );
}
