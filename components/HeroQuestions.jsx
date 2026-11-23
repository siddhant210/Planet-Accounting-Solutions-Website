"use client";
// Clicking a question scrolls to the chat and sends it to Planet AI.
export default function HeroQuestions({ questions }) {
  const ask = (q) => {
    document.getElementById("ai")?.scrollIntoView();
    window.dispatchEvent(new CustomEvent("planet-q", { detail: q }));
  };
  return questions.map((q) => <button key={q} className="chip" onClick={() => ask(q)}>{q}</button>);
}
