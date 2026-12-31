"use client";
// Cookie banner, shown until the visitor chooses. Analytics loads only after "Accept All" (see Analytics.jsx).
import { useEffect, useState } from "react";
import { cookieBanner as t } from "@/data/consent";
import { CHOICE_EVENT, getChoice, saveChoice } from "@/lib/cookies";
import Rich from "./Rich";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(null); // used if the browser blocks storage
  useEffect(() => {
    setShow(!getChoice());
    const onChoice = (e) => { setSaved(e.detail); setShow(false); };
    window.addEventListener(CHOICE_EVENT, onChoice);
    return () => window.removeEventListener(CHOICE_EVENT, onChoice);
  }, []);
  if (!show || saved) return null;
  return (
    <section className="ckb" aria-label="Cookie choices"><div className="w">
      <div><b>{t.title}</b><p><Rich text={t.text} /></p></div>
      <div className="ckb-b">
        <button type="button" onClick={() => saveChoice("all")}>{t.accept}</button>
        <button type="button" onClick={() => saveChoice("essential")}>{t.essential}</button>
      </div>
    </div></section>
  );
}
