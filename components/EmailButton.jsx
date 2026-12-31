"use client";
// A button that opens a small chooser: Gmail, Outlook, the visitor's own mail app, or copy the text.
// Used by every quote / price / enquiry button. The draft itself is built in data/site.js.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { company, mailLink, gmailLink, outlookLink, draftText } from "@/data/site";
import Captcha, { getPass } from "./Captcha";
import { track } from "@/lib/track";

// to: who receives it. before: optional check; if it returns false the box does not open (used for form consent).
export default function EmailButton({ to = company.email, before, subject, lines, className, children }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [verified, setVerified] = useState(false); // spam check passed (once per visit)
  const first = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setVerified(Boolean(getPass()));
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);
  useEffect(() => { if (open && verified) first.current?.focus(); }, [open, verified]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(draftText(subject, lines, to)); setCopied(true); sent("copy"); setTimeout(() => setCopied(false), 2200); } catch {}
  };
  const close = () => setOpen(false);
  // Analytics: "enquiry_start" = box opened, "generate_lead" = visitor chose how to send the email
  const sent = (method) => track("generate_lead", { method, topic: subject });
  const start = () => { if (before && !before()) return; setOpen(true); track("enquiry_start", { topic: subject }); };

  return (
    <>
      <button type="button" className={className} onClick={start}>{children}</button>
      {open && createPortal(
        <div className="em-back" onClick={close}>
          <div className="em-box" role="dialog" aria-modal="true" aria-label="Choose how to send your email" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="em-x" onClick={close} aria-label="Close">×</button>
            <h3>Send your request by email</h3>
            <p className="em-sub">To <b>{to}</b><br />Subject: {subject}</p>
            {!verified ? <Captcha onPass={() => setVerified(true)} /> : <>
            <a ref={first} className="em-opt" target="_blank" rel="noopener" href={gmailLink(subject, lines, to)} onClick={() => { sent("gmail"); close(); }}>
              <i style={{ background: "#d9503f" }}>G</i><span>Gmail<small>Opens Gmail in a new tab</small></span>
            </a>
            <a className="em-opt" target="_blank" rel="noopener" href={outlookLink(subject, lines, to)} onClick={() => { sent("outlook"); close(); }}>
              <i style={{ background: "#0f6cbd" }}>O</i><span>Outlook<small>Outlook.com or Microsoft 365 on the web</small></span>
            </a>
            <a className="em-opt" href={mailLink(subject, lines, to)} onClick={() => { sent("mail_app"); close(); }}>
              <i style={{ background: "#3c8479" }}>✉</i><span>Default mail app<small>Outlook desktop, Apple Mail, phone mail app</small></span>
            </a>
            <button type="button" className="em-opt" onClick={copy}>
              <i style={{ background: "#6b7f86" }}>{copied ? "✓" : "⧉"}</i><span>{copied ? "Copied to clipboard" : "Copy email text"}<small>Paste it into any email service</small></span>
            </button>
            </>}
          </div>
        </div>, document.body // outside the form, so it covers the whole screen
      )}
    </>
  );
}