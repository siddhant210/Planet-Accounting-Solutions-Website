"use client";
// Cookie banner. Shown until the visitor chooses, and again when they open "Cookie settings".
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getConsent, setConsent, OPEN_EVENT } from "@/lib/consent";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    setOpen(!getConsent());
    const reopen = () => { setOpen(true); setTimeout(() => box.current?.focus(), 0); };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);
  if (!open) return null;
  const choose = (choice) => { setOpen(false); setConsent(choice); };
  return (
    <section ref={box} tabIndex={-1} className="cookie" aria-labelledby="cookie-title">
      <h2 id="cookie-title">We Respect Your Privacy</h2>
      <p>Planet Accounting Solutions uses essential cookies to keep our site secure and functional, and optional analytics cookies to improve your browsing experience. By clicking Accept All, you consent to our use of analytics cookies in accordance with the DPDP Act, 2023. You can manage preferences or withdraw consent anytime via our <Link className="tl" href="/privacy">Privacy Policy</Link>.</p>
      <div className="cookie-b">
        <button type="button" className="btn g" onClick={() => choose("all")}>Accept All</button>
        <button type="button" className="btn g" onClick={() => choose("essential")}>Essential Only</button>
      </div>
    </section>
  );
}
