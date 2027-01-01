"use client";
// Office map with a grey placeholder that fades into the real map once it has loaded
import { useEffect, useState } from "react";

export default function MapFrame({ src, title }) {
  const [state, setState] = useState(""); // "" in the page itself, so the map also shows without scripts
  useEffect(() => {
    setState((s) => s || (performance.getEntriesByName(src).length ? "ready" : "wait")); // it may have loaded before this script
    const late = setTimeout(() => setState("ready"), 8000);
    return () => clearTimeout(late);
  }, [src]);
  return (
    <div className={`map ${state}`}>
      <div className="map-sk sk" aria-hidden="true"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></div>
      <iframe src={src} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" onLoad={() => setState("ready")} />
    </div>
  );
}
