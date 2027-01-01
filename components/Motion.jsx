"use client";
// Movement that follows the pointer and the scroll speed, for computers with a mouse:
//  - main buttons are pulled a little towards the pointer
//  - cards lean with the speed of the pointer, and (on phones too) with the speed of scrolling, then settle
import { useEffect } from "react";

const PULL = 70, LEAN = 9; // pixels around a button, degrees
const clamp = (n, m) => Math.max(-m, Math.min(m, n));

export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pulled = new Map(), cards = new Map();
    let x = -999, y = -999, vx = 0, vy = 0, sv = 0, lastY = scrollY, over = null, frame = 0, moved = false, steps = 1, before = 0;

    const spring = (s, tx, ty) => { // small damped spring, the same speed on fast and slow screens
      for (let i = 0; i < steps; i++) {
        s.dx = (s.dx + (tx - s.x) * 0.14) * 0.74; s.dy = (s.dy + (ty - s.y) * 0.14) * 0.74;
        s.x += s.dx; s.y += s.dy;
      }
      return Math.abs(s.dx) + Math.abs(s.dy) + Math.abs(tx - s.x) + Math.abs(ty - s.y) > 0.04;
    };
    const fresh = () => ({ x: 0, y: 0, dx: 0, dy: 0 });

    const draw = (now) => {
      let busy = false;
      steps = before ? Math.max(1, Math.min(12, Math.round((now - before) / 16.7))) : 1;
      before = now;
      if (mouse) {
        if (moved) for (const b of document.querySelectorAll(".btn:not(:disabled)")) {
          const r = b.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) continue;
          const s = pulled.get(b), cx = r.left + r.width / 2 - (s?.x || 0), cy = r.top + r.height / 2 - (s?.y || 0);
          const near = Math.abs(x - cx) < r.width / 2 + PULL / 2 && Math.abs(y - cy) < r.height / 2 + PULL / 2;
          if (near || s) { const t = s || fresh(); t.tx = near ? clamp((x - cx) * 0.16, 9) : 0; t.ty = near ? clamp((y - cy) * 0.26, 8) : 0; pulled.set(b, t); }
        }
        for (const [b, s] of pulled) {
          if (spring(s, s.tx, s.ty)) { b.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`; busy = true; }
          else if (!s.tx && !s.ty) { b.style.translate = ""; pulled.delete(b); }
        }
      }
      moved = false;
      if (Math.abs(sv) > 0.5) for (const c of document.querySelectorAll(".spotlight-card, .pc, .tm figure")) {
        const r = c.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight && !cards.has(c)) cards.set(c, fresh());
      }
      if (over && !cards.has(over)) cards.set(over, fresh());
      for (const [c, s] of cards) {
        const lean = c === over;
        if (spring(s, clamp((lean ? -vy * 0.55 : 0) - sv * 0.09, LEAN), clamp(lean ? vx * 0.55 : 0, LEAN)) || lean) {
          c.style.transform = `perspective(900px) translateY(${lean ? -5 : 0}px) rotateX(${s.x.toFixed(2)}deg) rotateY(${s.y.toFixed(2)}deg)`; c.style.transition = "box-shadow .3s, border-color .3s, transform .12s linear";
        } else { c.style.transform = ""; c.style.transition = ""; cards.delete(c); }
        if (Math.abs(s.dx) + Math.abs(s.dy) > 0.02) busy = true;
      }
      const slow = 0.86 ** steps;
      vx *= slow; vy *= slow; sv *= slow;
      if (Math.abs(vx) + Math.abs(vy) + Math.abs(sv) > 0.3) busy = true;
      frame = busy ? requestAnimationFrame(draw) : 0;
      if (!busy) before = 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      if (x > -999) { vx = vx * 0.6 + (e.clientX - x) * 0.4; vy = vy * 0.6 + (e.clientY - y) * 0.4; }
      x = e.clientX; y = e.clientY; moved = true;
      over = e.target.closest?.(".spotlight-card, .pc") || null;
      wake();
    };
    const scroll = () => { sv = clamp(sv * 0.5 + (scrollY - lastY) * 0.5, 60); lastY = scrollY; wake(); };
    const leave = () => { x = y = -999; over = null; moved = true; wake(); };
    addEventListener("scroll", scroll, { passive: true });
    if (mouse) { addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("pointerleave", leave); }
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", scroll); removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, []);
  return null;
}
