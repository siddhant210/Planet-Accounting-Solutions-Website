"use client";
// Button that must be held down for a moment, so nothing is deleted by accident. Works with a finger, a mouse, Enter and Space.
import { useEffect, useRef, useState } from "react";

const TIME = 900;
export default function HoldButton({ onConfirm, children, className = "", ...rest }) {
  const [held, setHeld] = useState(false);
  const timer = useRef(null), touched = useRef(false);
  const stop = () => { clearTimeout(timer.current); timer.current = null; setHeld(false); };
  const start = () => { if (timer.current) return; touched.current = true; setHeld(true); timer.current = setTimeout(() => { stop(); onConfirm(); }, TIME); };
  useEffect(() => () => clearTimeout(timer.current), []);
  const key = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (e.type === "keyup") stop(); else if (!e.repeat) start(); } };
  // Screen readers send a click without a press before it: accept that as the confirmation
  const click = () => { if (!touched.current) onConfirm(); touched.current = false; };
  return <button type="button" {...rest} className={`hold ${held ? "held" : ""} ${className}`} style={{ "--hold": `${TIME}ms` }} onPointerDown={(e) => e.button === 0 && start()} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onKeyDown={key} onKeyUp={key} onBlur={stop} onContextMenu={(e) => e.preventDefault()} onClick={click}><span>{children}</span></button>;
}
