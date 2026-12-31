"use client";
// Consent checkbox for the forms. Never ticked in advance. useConsent() blocks sending until it is ticked.
import { useId, useRef, useState } from "react";
import Rich from "./Rich";

export function useConsent() {
  const [ok, setOk] = useState(false);
  const [error, setError] = useState(false);
  const box = useRef(null);
  const check = () => {
    if (ok) return true;
    setError(true);
    box.current?.focus();
    return false;
  };
  return { ok, check, field: { ok, error, box, onChange: (v) => { setOk(v); if (v) setError(false); } } };
}

export default function Consent({ text, ok, error, box, onChange }) {
  const id = useId();
  return (
    <div className="cons f">
      <input id={id} ref={box} type="checkbox" checked={ok} required aria-invalid={error} aria-describedby={error ? `${id}-e` : undefined} onChange={(e) => onChange(e.target.checked)} />
      <label htmlFor={id}><Rich text={text} newTab /></label>
      {error && <p id={`${id}-e`} role="alert">Please tick this box to continue.</p>}
    </div>
  );
}
