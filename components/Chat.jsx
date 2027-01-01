"use client";
import { useEffect, useRef, useState } from "react";
import EmailButton from "./EmailButton";
import Glide from "./Glide";
import HoldButton from "./HoldButton";
import ProgressButton from "./ProgressButton";
import Captcha, { getPass, clearPass } from "./Captcha";
import { Next, SendIcon } from "./ButtonIcons";
import { languages, chatText } from "@/data/chatText";

// Gemini sometimes still writes Markdown: show it as plain text (no **bold**, # headings or "* " bullets)
const plain = (t) => t
  .replace(/\*\*(.+?)\*\*/g, "$1").replace(/__(.+?)__/g, "$1")
  .replace(/^#{1,6}\s+/gm, "").replace(/^(\s*)[*-]\s+/gm, "$1• ")
  .replace(/`([^`]+)`/g, "$1").replace(/\*\*/g, "");

export default function Chat() {
  const [lang, setLang] = useState("en");
  const [msgs, setMsgs] = useState([]); // the greeting is shown separately, so it follows the language
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [needCheck, setNeedCheck] = useState(false); // show the quick spam check before the first question
  const pending = useRef(null);
  const log = useRef(null);
  const live = useRef({ msgs, busy, lang });
  live.current = { msgs, busy, lang };
  const t = chatText[lang];

  // Remember the visitor's language
  useEffect(() => { try { const l = localStorage.getItem("planet-lang"); if (chatText[l]) setLang(l); } catch {} }, []);
  const pickLang = (code) => { setLang(code); try { localStorage.setItem("planet-lang", code); } catch {} };

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [msgs, busy, needCheck]);
  useEffect(() => {
    const onAsk = (e) => send(e.detail);
    window.addEventListener("planet-q", onAsk);
    // A question typed in the search box of another page
    try { const q = sessionStorage.getItem("planet-ask"); if (q) { sessionStorage.removeItem("planet-ask"); send(q); } } catch {}
    return () => window.removeEventListener("planet-q", onAsk);
  }, []);

  async function send(q) {
    const content = (q ?? text).trim();
    const cur = live.current;
    if (!content || cur.busy) return;
    const pass = getPass({ serverOnly: true });
    if (!pass) { pending.current = content; setText(""); setNeedCheck(true); return; }
    const next = [...cur.msgs, { role: "user", content }];
    setMsgs(next); setText(""); setBusy(true);
    let reply = "";
    const show = (text) => setMsgs([...next, { role: "assistant", content: text, question: content }]);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json", "x-planet-pass": pass }, body: JSON.stringify({ messages: next, lang: cur.lang }) });
      if ((r.headers.get("content-type") || "").includes("application/json")) {
        const j = await r.json();
        if (j.needCaptcha) { clearPass(); pending.current = content; setMsgs(cur.msgs); setBusy(false); setNeedCheck(true); return; }
        reply = j.reply || "";
      } else {
        // The answer streams in: show each piece as soon as it arrives
        const reader = r.body.getReader();
        const dec = new TextDecoder();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          reply += dec.decode(value, { stream: true });
          if (reply.trim()) show(reply);
        }
      }
    } catch {}
    show(reply.trim() || chatText[cur.lang].error);
    setBusy(false);
  }

  return (
    <div className="chat">
      <div className="s">
        <h3 style={{ fontSize: 22 }}>{t.title}</h3>
        <p style={{ marginTop: 8 }}>{t.intro}</p>
        <Glide className="langs" watch={lang} role="group" aria-label={t.chooseLang}>
          {languages.map((l) => (
            <button key={l.code} type="button" aria-pressed={lang === l.code} onClick={() => pickLang(l.code)}>{l.label}</button>
          ))}
        </Glide>
        <div className="starters">
          {t.starters.map((q) => <button key={q} type="button" className="chip" onClick={() => send(q)}>{q}<Next /></button>)}
        </div>
        {msgs.length > 0 && !busy && <HoldButton onConfirm={() => setMsgs([])}>{t.clear}</HoldButton>}
      </div>
      <div className="ch">
        <div id="log" ref={log} aria-live="polite">
          <div className="m bot">{t.hello}</div>
          {msgs.map((m, i) => (
            <div key={i} className={"m " + (m.role === "user" ? "me" : "bot")}>
              {m.role === "user" ? m.content : plain(m.content)}
              {m.question && <> <EmailButton className="emlink" subject="Question from website chat" lines={["I have a question:", m.question, "", "Please reply by email or call me back."]}>{t.email}</EmailButton></>}
            </div>
          ))}
          {busy && msgs[msgs.length - 1]?.role === "user" && <div className="m bot sk-m" role="status" aria-label={t.thinking}><i className="sk" /><i className="sk" /><i className="sk" /></div>}
          {needCheck && (
            <div className="m bot cap-m">
              <Captcha compact onPass={() => { setNeedCheck(false); const q = pending.current; pending.current = null; if (q) setTimeout(() => send(q), 0); }} />
            </div>
          )}
        </div>
        <form className="in" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t.placeholder} aria-label={t.placeholder} lang={lang} />
          <ProgressButton state={busy ? "busy" : "idle"} disabled={needCheck}>{t.send}<SendIcon /></ProgressButton>
        </form>
      </div>
    </div>
  );
}