"use client";
// Question box and suggestions in the hero. Both scroll to the chat and send the question to Planet AI.
import { useEffect, useState } from "react";
import { Next, SendIcon } from "./ButtonIcons";

const FIRST = "For example: how do I renew TSS?";
// Types the suggested questions in the empty box, one after another, until the visitor clicks into it
function useTyping(list, on) {
  const [shown, setShown] = useState(FIRST);
  useEffect(() => {
    if (!on || matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(FIRST); return; }
    let q = 0, n = 0, timer; // goes through the list once, then rests
    const step = () => {
      n += 1; setShown(list[q].slice(0, n));
      const done = n >= list[q].length;
      if (done) { q += 1; n = 0; }
      timer = setTimeout(q < list.length ? step : () => setShown(FIRST), done ? 2200 : 55);
    };
    timer = setTimeout(step, 2600);
    return () => clearTimeout(timer);
  }, [list, on]);
  return shown;
}

export default function HeroQuestions({ questions }) {
  const [text, setText] = useState("");
  const [focus, setFocus] = useState(false);
  const hint = useTyping(questions, !focus && !text);
  const ask = (q) => {
    if (!q.trim()) return;
    document.getElementById("ai")?.scrollIntoView();
    window.dispatchEvent(new CustomEvent("planet-q", { detail: q }));
    setText("");
  };
  return (
    <>
      <form className="ask-in" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder={hint} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} aria-label="Your Tally question" />
        <button className="btn">Ask<SendIcon /></button>
      </form>
      <ul className="ask-q">{questions.map((q) => <li key={q}><button type="button" onClick={() => ask(q)}>{q}<Next /></button></li>)}</ul>
    </>
  );
}
