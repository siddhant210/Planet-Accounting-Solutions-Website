"use client";
// Question box and suggestions in the hero. Both scroll to the chat and send the question to Planet AI.
import { useState } from "react";

export default function HeroQuestions({ questions }) {
  const [text, setText] = useState("");
  const ask = (q) => {
    if (!q.trim()) return;
    document.getElementById("ai")?.scrollIntoView();
    window.dispatchEvent(new CustomEvent("planet-q", { detail: q }));
    setText("");
  };
  return (
    <>
      <form className="ask-in" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="For example: how do I renew TSS?" aria-label="Your Tally question" />
        <button className="btn">Ask</button>
      </form>
      <ul className="ask-q">{questions.map((q) => <li key={q}><button type="button" onClick={() => ask(q)}>{q}</button></li>)}</ul>
    </>
  );
}
