"use client";
// Consent checkbox for forms. It always starts empty: a pre-ticked box is not valid consent under the DPDP Act.
import { useRef, useState } from "react";

// ask() returns true when the box is ticked. If not, it shows the message and moves to the box.
export function useConsent() {
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState(false);
  const box = useRef(null);
  const ask = () => { if (!agreed) { setError(true); box.current?.focus(); } return agreed; };
  const change = (e) => { setAgreed(e.target.checked); setError(false); };
  return { agreed, ask, field: { agreed, error, box, change } };
}

export function ConsentField({ field, id, children }) {
  return (
    <div className="f consent">
      <input ref={field.box} type="checkbox" id={id} checked={field.agreed} onChange={field.change} required aria-invalid={field.error} aria-describedby={field.error ? `${id}-err` : undefined} />
      <label htmlFor={id}>{children}</label>
      {field.error && <p id={`${id}-err`} className="cap-err" role="alert">Please tick this box to continue.</p>}
    </div>
  );
}
