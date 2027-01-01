"use client";
// A button that opens a small chooser: Gmail, Outlook, the visitor's own mail app, or copy the text.
// Used by every quote / price / enquiry button. The draft itself is built in data/site.js.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, Copy, Laptop, Mail, MailOpen } from "lucide-react";
import { createPortal } from "react-dom";
import { company, mailLink, gmailLink, outlookLink, draftText } from "@/data/site";
import Captcha, { getPass } from "./Captcha";
import { track } from "@/lib/track";

const icon = { size: 22, strokeWidth: 1.8, "aria-hidden": true };

// to: another address than company.email. allow: runs first, and the box opens only if it returns true.
export default function EmailButton({ subject, lines, className, children, to = company.email, allow }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [verified, setVerified] = useState(false); // spam check passed (once per visit)
  const [leaving, setLeaving] = useState(false);
  const first = useRef(null), box = useRef(null), from = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setVerified(Boolean(getPass()));
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);
  // The box grows out of the button that was pressed
  useLayoutEffect(() => {
    if (!open || !box.current || !from.current) return;
    const b = box.current, r = from.current.getBoundingClientRect();
    b.style.transformOrigin = `${r.left + r.width / 2 - b.offsetLeft}px ${r.top + r.height / 2 - b.offsetTop}px`;
  }, [open]);
  useEffect(() => { if (open && verified) first.current?.focus(); }, [open, verified]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(draftText(subject, lines, to)); setCopied(true); sent("copy"); setTimeout(() => setCopied(false), 2200); } catch {}
  };
  const close = () => { setLeaving(true); setTimeout(() => { setOpen(false); setLeaving(false); }, 180); };
  // Analytics: "enquiry_start" = box opened, "generate_lead" = visitor chose how to send the email
  const sent = (method) => track("generate_lead", { method, topic: subject });
  const start = () => { if (allow && !allow()) return; setOpen(true); track("enquiry_start", { topic: subject }); };

  return (
    <>
      <button ref={from} type="button" className={className} onClick={start}>{children}</button>
      {open && createPortal(
        <div className={"em-back" + (leaving ? " out" : "")} onClick={close}>
          <div ref={box} className="em-box" role="dialog" aria-modal="true" aria-label="Choose how to send your email" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="em-x" onClick={close} aria-label="Close">×</button>
            <h3>Send your request by email</h3>
            <p className="em-sub">To <b>{to}</b><br />Subject: {subject}</p>
            {!verified ? <Captcha onPass={() => setVerified(true)} /> : <>
            <a ref={first} className="em-opt" target="_blank" rel="noopener" href={gmailLink(subject, lines, to)} onClick={() => { sent("gmail"); close(); }}>
              <Mail {...icon} /><span>Gmail<small>Opens Gmail in a new tab</small></span>
            </a>
            <a className="em-opt" target="_blank" rel="noopener" href={outlookLink(subject, lines, to)} onClick={() => { sent("outlook"); close(); }}>
              <MailOpen {...icon} /><span>Outlook<small>Outlook.com or Microsoft 365 on the web</small></span>
            </a>
            <a className="em-opt" href={mailLink(subject, lines, to)} onClick={() => { sent("mail_app"); close(); }}>
              <Laptop {...icon} /><span>Default mail app<small>Outlook desktop, Apple Mail, phone mail app</small></span>
            </a>
            <button type="button" className="em-opt" onClick={copy}>
              {copied ? <Check {...icon} className="tick-in" /> : <Copy {...icon} />}<span>{copied ? "Copied to clipboard" : "Copy email text"}<small>Paste it into any email service</small></span>
            </button>
            </>}
          </div>
        </div>, document.body // outside the form, so it always covers the whole screen
      )}
    </>
  );
}