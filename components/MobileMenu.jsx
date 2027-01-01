"use client";
// Hamburger menu shown on phones and small tablets (the normal menu is hidden there).
// The links come from `nav` in data/site.js.
import Link from "next/link";
import { useEffect, useState } from "react";
import SocialLinks from "./SocialLinks";
import { Go } from "./ButtonIcons";

export default function MobileMenu({ items }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      {open && (
        <div className="mm" onClick={() => setOpen(false)}>
          {items.map((n) => <Link key={n.label} href={n.href}>{n.label}</Link>)}
          <Link className="btn" href="/#quote">Get a free quote<Go /></Link>
          <SocialLinks variant="menu" />
        </div>
      )}
    </>
  );
}
