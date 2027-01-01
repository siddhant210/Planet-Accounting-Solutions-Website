"use client";
// Parts of the page slide in gently the first time they are scrolled into view.
// Nothing is hidden in the page itself, so search engines and browsers without scripts see everything.
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const PARTS = "main h2, .sub, .panel, .tick li, .rows li, .grid > *, .tm figure, .rl li, .fl > div, .pc, .st li, .ck li, .fm, .chat, main details, .tbl, footer .g > div";

export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let first = true;
    const io = new IntersectionObserver((list) => {
      let n = 0;
      for (const e of list) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        if (!first) e.target.animate([{ opacity: 0, transform: "translateY(26px)" }, { opacity: 1, transform: "none" }], { duration: 650, delay: Math.min(n++ * 70, 420), easing: "cubic-bezier(.2,.75,.25,1)", fill: "backwards" });
        if (!first) e.target.querySelectorAll(".ico svg *").forEach((line) => {
          const len = line.getTotalLength?.();
          if (len) line.animate([{ strokeDasharray: `${len} ${len}`, strokeDashoffset: len }, { strokeDasharray: `${len} ${len}`, strokeDashoffset: 0 }], { duration: 900, delay: 250 + Math.min(n * 70, 420), easing: "ease-in-out", fill: "backwards" });
        });
      }
      first = false; // what is on screen at the start stays still
    });
    document.querySelectorAll(PARTS).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
