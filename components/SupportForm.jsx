"use client";
// Support request form: builds an email draft to company.supportEmail, or a WhatsApp message.
import { useState } from "react";
import { company, waLink } from "@/data/site";
import { supportConsent, consentLine } from "@/data/consent";
import Consent, { useConsent } from "./Consent";
import EmailButton from "./EmailButton";

export default function SupportForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serial, setSerial] = useState("");
  const [problem, setProblem] = useState("");
  const consent = useConsent();

  const details = [
    `Company / name: ${name || "[Your company]"}`,
    `Phone: ${phone || "[Your phone number]"}`,
    `Tally serial number: ${serial || "[Serial number]"}`,
    `Problem: ${problem || "[What happens, and the exact error message]"}`,
    ...(consent.ok ? ["", consentLine] : []),
  ];

  return (
    <div className="fm">
      <label>Name or company<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="organization" /></label>
      <label>Phone number<input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></label>
      <label className="f">Tally serial number<input value={serial} onChange={(e) => setSerial(e.target.value)} inputMode="numeric" /></label>
      <label className="f">What is the problem?<textarea rows={4} value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="What happens, and the exact error message" /></label>
      <Consent text={supportConsent} {...consent.field} />
      <EmailButton className="btn f or" to={company.supportEmail} before={consent.check} subject="Tally support request" lines={["I need help with Tally:", "", ...details]}>Draft my support email</EmailButton>
      <a className="btn f wab" target="_blank" rel="noopener" data-place="support-form" data-blocked={consent.ok ? undefined : "1"} onClick={(e) => { if (!consent.check()) { e.preventDefault(); e.stopPropagation(); } }}
        href={waLink(["Hello Planet Accounting Solutions, I need help with Tally.", ...details].join("\n"))}>Send on WhatsApp instead</a>
      <p className="mailnote">Writes a ready-made email to <b>{company.supportEmail}</b>. Please do not include passwords.</p>
    </div>
  );
}
