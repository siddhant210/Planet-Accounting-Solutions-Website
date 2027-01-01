"use client";
// Tabs that jump to the parts of a long page and show which part is on screen. items: [{ id, label }]
import { useEffect, useState } from "react";
import Glide from "./Glide";

export default function JumpTabs({ items, label }) {
  const [now, setNow] = useState(items[0].id);
  useEffect(() => {
    const spy = () => {
      const passed = items.filter((x) => document.getElementById(x.id)?.getBoundingClientRect().top < 260);
      setNow((passed.at(-1) || items[0]).id);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    return () => window.removeEventListener("scroll", spy);
  }, [items]);
  return <Glide className="jump" watch={now} role="navigation" aria-label={label}>{items.map((x) => <a key={x.id} href={`#${x.id}`} aria-current={now === x.id ? "true" : undefined}>{x.label}</a>)}</Glide>;
}
