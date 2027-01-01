"use client";
// Search in the header: the round button opens into a field. Searches /search.json; anything else can be sent to Planet AI.
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Next } from "./ButtonIcons";

const popular = ["/tss", "/cloud", "/tallyprime-licence", "/tally-support", "/contact"];

function find(list, q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return popular.map((h) => list.find((x) => x.href === h)).filter(Boolean);
  return list.map((x) => {
    const t = x.title.toLowerCase(), all = `${t} ${x.text} ${x.kind} ${x.href}`.toLowerCase();
    return [x, words.every((w) => all.includes(w)) ? words.reduce((n, w) => n + (t.startsWith(w) ? 3 : t.includes(w) ? 2 : 1), 0) : 0];
  }).filter(([, n]) => n).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([x]) => x);
}

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [list, setList] = useState(null);
  const [q, setQ] = useState("");
  const box = useRef(null), input = useRef(null), button = useRef(null);
  const path = usePathname(), router = useRouter();

  useEffect(() => { setOpen(false); setQ(""); }, [path]);
  useEffect(() => {
    if (!open) return;
    input.current.focus();
    if (!list) fetch("/search.json").then((r) => r.json()).then(setList).catch(() => setList([]));
    const out = (e) => { if (!box.current.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const found = list && find(list, q);
  const close = () => { setOpen(false); setQ(""); button.current.focus(); };
  const ask = () => {
    const text = q.trim();
    setOpen(false); setQ("");
    if (path === "/") { document.getElementById("ai")?.scrollIntoView(); window.dispatchEvent(new CustomEvent("planet-q", { detail: text })); return; }
    try { sessionStorage.setItem("planet-ask", text); } catch {} // the chat on the home page picks it up
    router.push("/#ai");
  };
  const keys = (e) => {
    if (e.key === "Escape") { e.stopPropagation(); close(); }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const all = [input.current, ...box.current.querySelectorAll(".sx-r a, .sx-r button")];
    all[(all.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1) + all.length) % all.length].focus();
  };
  const go = (e) => {
    e.preventDefault();
    if (!q.trim() || !found) return;
    if (found[0]) { setOpen(false); router.push(found[0].href); } else ask();
  };

  return (
    <div className={"sx" + (open ? " on" : "")} ref={box} onKeyDown={keys}>
      <form role="search" onSubmit={go}>
        <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} maxLength={120} placeholder="Search products, services, guides" aria-label="Search this website" autoComplete="off" />
      </form>
      <button ref={button} type="button" className="sx-b" aria-expanded={open} aria-label={open ? "Close search" : "Search this website"} onClick={() => (open ? close() : setOpen(true))}><Search size={20} aria-hidden="true" /><X size={20} aria-hidden="true" /></button>
      {open && (
        <div className="sx-r">
          {!found ? <div className="sk-l" role="status" aria-label="Loading">{[70, 52, 62].map((w) => <i key={w} className="sk" style={{ width: `${w}%` }} />)}</div> : <>
            <p role="status">{!q.trim() ? "Popular pages" : found.length ? `${found.length} ${found.length === 1 ? "result" : "results"}` : "No page found"}</p>
            <ul>{found.map((x, i) => <li key={x.href} style={{ "--i": i }}><Link href={x.href} onClick={() => setOpen(false)}><span>{x.title}<small>{x.text}</small></span><em>{x.kind}</em></Link></li>)}</ul>
            {q.trim() && <button type="button" className="sx-ai" onClick={ask}><span>Ask Planet AI: “{q.trim()}”</span><Next /></button>}
          </>}
        </div>
      )}
    </div>
  );
}
