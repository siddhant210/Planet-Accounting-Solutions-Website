"use client";
// Light / dark switch. Saves the choice in the browser (localStorage) and sets data-theme on <html>.
// The colors for each theme are in app/globals.css. The new theme opens as a circle from the switch.
export default function ThemeToggle() {
  const toggle = (e) => {
    const root = document.documentElement, knob = e.currentTarget;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const set = () => { root.dataset.theme = next; };
    try { localStorage.setItem("theme", next); } catch {}
    knob.classList.remove("squash"); void knob.offsetWidth; knob.classList.add("squash");
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { set(); return; }
    const r = knob.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const far = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
    document.startViewTransition(set).ready.then(() => {
      root.animate({ clipPath: [`circle(0 at ${cx}px ${cy}px)`, `circle(${far}px at ${cx}px ${cy}px)`] }, { duration: 550, easing: "cubic-bezier(.5, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" });
    }).catch(() => {});
  };
  return (
    <button className="tt" onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
      <i className="tt-k">
        <svg className="sun" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        <svg className="moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      </i>
    </button>
  );
}
