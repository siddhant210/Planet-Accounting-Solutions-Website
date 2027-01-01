"use client";
// Counts up to a number such as "3,600+". The finished number is in the page itself, for Google and for browsers without scripts.
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
const CountUp = dynamic(() => import("./bits/CountUp"), { ssr: false });

export default function StatNumber({ value }) {
  const [run, setRun] = useState(false);
  const box = useRef(null);
  const to = Number(value.replace(/\D/g, ""));
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return <b ref={box} className="num"><span className={run ? "cap-sr" : undefined}>{value}</span>{run && <span aria-hidden="true"><CountUp to={to} duration={1.8} separator="," suffix={value.replace(/[\d,]/g, "")} trigger="load" style={{ fontVariantNumeric: "normal" }} /></span>}</b>;
}
