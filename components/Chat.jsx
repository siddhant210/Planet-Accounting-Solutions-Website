"use client";
import { useEffect, useRef, useState } from "react";
import EmailButton from "./EmailButton";
import { languages, chatText } from "@/data/chatText";

export default function Chat() {
  const [lang, setLang] = useState("en");
  const [msgs, setMsgs] = useState([]); // the greeting is shown separately, so it follows the language
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const log = useRef(null);
  const live = useRef({ msgs, busy, lang });
  live.current = { msgs, busy, lang };
  const t = chatText[lang];

  // Remember the visitor's language
  useEffect(() => { try { const l = localStorage.getItem("planet-lang"); if (chatText[l]) setLang(l); } catch {} }, []);
  const pickLang = (code) => { setLang(code); try { localStorage.setItem("planet-lang", code); } catch {} };

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [msgs, busy]);
  useEffect(() => {
    const onAsk = (e) => send(e.detail);
    window.addEventListener("planet-q", onAsk);
    return () => window.removeEventListener("planet-q", onAsk);
  }, []);

  async function send(q) {
    const content = (q ?? text).trim();
    const cur = live.current;
    if (!content || cur.busy) return;
    const next = [...cur.msgs, { role: "user", content }];
    setMsgs(next); setText(""); setBusy(true);
    let reply = chatText[cur.lang].error;
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next, lang: cur.lang }) });
      reply = (await r.json()).reply || reply;
    } catch {}
    setMsgs([...next, { role: "assistant", content: reply, question: content }]);
    setBusy(false);
  }

  return (
    <div className="chat">
      <div className="s">
        <h3 style={{ fontSize: 22 }}>{t.title}</h3>
        <p style={{ marginTop: 8 }}>{t.intro}</p>
        <div className="langs" role="group" aria-label={t.chooseLang}>
          {languages.map((l) => (
            <button key={l.code} type="button" aria-pressed={lang === l.code} onClick={() => pickLang(l.code)}>{l.label}</button>
          ))}
        </div>
        <div className="starters">
          {t.starters.map((q) => <button key={q} type="button" className="chip" onClick={() => send(q)}>{q}</button>)}
        </div>
      </div>
      <div className="ch">
        <div id="log" ref={log} aria-live="polite">
          <div className="m bot">{t.hello}</div>
          {msgs.map((m, i) => (
            <div key={i} className={"m " + (m.role === "user" ? "me" : "bot")}>
              {m.content}
              {m.question && <> <EmailButton className="emlink" subject="Question from website chat" lines={["I have a question:", m.question, "", "Please reply by email or call me back."]}>{t.email}</EmailButton></>}
            </div>
          ))}
          {busy && <div className="m bot">{t.thinking}</div>}
        </div>
        <form className="in" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t.placeholder} aria-label={t.placeholder} lang={lang} />
          <button className="btn" disabled={busy}>{t.send}</button>
        </form>
      </div>
    </div>
  );
}