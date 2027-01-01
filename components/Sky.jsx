"use client";
// Moving planet behind the home page headline. A still picture (see .sky in app/globals.css) shows first
// and stays when the visitor prefers less motion or the browser cannot draw it.
import { useEffect, useRef } from "react";
import { makeSky, HERO } from "@/lib/skyShader";

export default function Sky() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const draw = makeSky(c);
    if (!draw) return;
    const isDay = () => (document.documentElement.dataset.theme === "dark" ? 0 : 1);
    let day = isDay(), raf = 0, seen = false, last = 0, time = 0;
    const paint = () => draw({ time, day, planet: innerWidth > 860 ? HERO.wide : HERO.tall });
    const size = () => {
      const k = Math.min(devicePixelRatio, innerWidth > 860 ? 1.5 : 1.25);
      c.width = c.clientWidth * k; c.height = c.clientHeight * k; paint();
    };
    const loop = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now; time += dt;
      day += (isDay() - day) * Math.min(1, dt * 2.5); // sunrise or nightfall when the theme changes
      paint(); raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(size); ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting; cancelAnimationFrame(raf);
      if (seen) { last = performance.now(); raf = requestAnimationFrame(loop); c.classList.add("on"); }
    });
    io.observe(c);
    const lost = () => { cancelAnimationFrame(raf); c.classList.remove("on"); };
    c.addEventListener("webglcontextlost", lost);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); c.removeEventListener("webglcontextlost", lost); };
  }, []);
  return <div className="sky" aria-hidden="true"><canvas ref={ref} /></div>;
}
