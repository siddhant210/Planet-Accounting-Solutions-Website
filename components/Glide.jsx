"use client";
// A soft pill behind a row of links or buttons. It glides to the item under the pointer, then back to the chosen one.
// The chosen item is the one with aria-current or aria-pressed="true".
import { useEffect, useRef } from "react";

export default function Glide({ className = "", watch, children, ...rest }) {
  const row = useRef(null), pill = useRef(null);
  useEffect(() => {
    const box = row.current, p = pill.current;
    const items = () => [...box.querySelectorAll("a, button")];
    const chosen = () => box.querySelector('[aria-current], [aria-pressed="true"]');
    const to = (el) => {
      if (!el) { p.style.opacity = 0; return; }
      if (p.style.opacity !== "1") { p.style.transition = "opacity .2s"; } // first time: appear in place
      Object.assign(p.style, { left: `${el.offsetLeft}px`, top: `${el.offsetTop}px`, width: `${el.offsetWidth}px`, height: `${el.offsetHeight}px`, opacity: 1 });
      void p.offsetWidth; p.style.transition = "";
    };
    const over = (e) => { const el = e.target.closest("a, button"); if (el && items().includes(el)) to(el); };
    const back = () => to(chosen());
    back();
    const size = new ResizeObserver(back);
    size.observe(box);
    box.addEventListener("pointerover", over); box.addEventListener("focusin", over);
    box.addEventListener("pointerleave", back); box.addEventListener("focusout", back);
    return () => { size.disconnect(); box.removeEventListener("pointerover", over); box.removeEventListener("focusin", over); box.removeEventListener("pointerleave", back); box.removeEventListener("focusout", back); };
  }, [watch]);
  return <div ref={row} className={`glide ${className}`} {...rest}><i ref={pill} className="pill" aria-hidden="true" />{children}</div>;
}
