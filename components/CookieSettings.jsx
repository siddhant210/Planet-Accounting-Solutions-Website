"use client";
// Shown at the end of the privacy policy: lets a visitor see and change their cookie choice.
import { useEffect, useState } from "react";
import { cookieBanner as t } from "@/data/consent";
import { CHOICE_EVENT, getChoice, saveChoice } from "@/lib/cookies";

export default function CookieSettings() {
  const [choice, setChoice] = useState(null);
  useEffect(() => {
    setChoice(getChoice());
    const onChoice = (e) => setChoice(e.detail);
    window.addEventListener(CHOICE_EVENT, onChoice);
    return () => window.removeEventListener(CHOICE_EVENT, onChoice);
  }, []);
  return (
    <section id="cookies" className="cks">
      <h2>Cookie preferences</h2>
      <p role="status">Your current choice: <strong>{choice === "all" ? t.accept : choice === "essential" ? t.essential : "not chosen yet"}</strong></p>
      <div className="ckb-b">
        <button type="button" onClick={() => saveChoice("all")}>{t.accept}</button>
        <button type="button" onClick={() => saveChoice("essential")}>{t.essential}</button>
      </div>
    </section>
  );
}
