"use client";
// Hamburger menu shown on phones and small tablets (the normal menu is hidden there).
// The links come from `nav` in data/site.js.
import Link from "next/link";
import { useEffect, useState } from "react";
import SocialLinks from "./SocialLinks";
import { Go } from "./ButtonIcons";

export default function MobileMenu({ items }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false); // stays a moment longer, so the menu can shrink back into the button
  useEffect(() => { if (open) { setShown(true); return; } const t = setTimeout(() => setShown(false), 200); return () => clearTimeout(t); }, [open]);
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
      {(open || shown) && (
        <div className={"mm" + (open ? "" : " out")} onClick={() => setOpen(false)}>
          {items.map((n) => <Link key={n.label} href={n.href}>{n.label}</Link>)}
          <Link className="btn" href="/#quote">Get a free quote<Go /></Link>
          <SocialLinks variant="menu" />
        </div>
      )}
    </>
  );
}
