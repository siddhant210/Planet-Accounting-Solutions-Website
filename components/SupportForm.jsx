"use client";
// Support request form: builds an email draft to company.supportEmail. Nothing is stored on this website.
import Link from "next/link";
import { useState } from "react";
import { company, waLink } from "@/data/site";
import EmailButton from "./EmailButton";
import { MailIcon, WaIcon } from "./ButtonIcons";
import { ConsentField, useConsent } from "./Consent";

const problems = ["Error or crash", "Licence or activation", "GST, e-invoice or e-way bill", "Slow Tally or network", "Printing or email", "Cloud access", "Data problem", "Something else"];

export default function SupportForm() {
  const [v, setV] = useState({ name: "", phone: "", serial: "", problem: problems[0], details: "" });
  const set = (key) => (e) => setV({ ...v, [key]: e.target.value });
  const consent = useConsent();
  const lines = [
    "I need technical support for Tally:",
    "",
    `Company / name: ${v.name || "[ ]"}`,
    `Phone / WhatsApp: ${v.phone || "[ ]"}`,
    `Tally Serial Number: ${v.serial || "[ ]"}`,
    `Problem: ${v.problem}`,
    `Details: ${v.details || "[ ]"}`,
    "",
    "I agreed to the data processing consent on the website support form.",
  ];
  const wa = waLink(["Hello Planet Accounting Solutions,", ...lines].join("\n"));
  return (
    <div className="fm">
      <label>Name or company<input value={v.name} onChange={set("name")} autoComplete="organization" /></label>
      <label>Phone or WhatsApp number<input type="tel" value={v.phone} onChange={set("phone")} autoComplete="tel" /></label>
      <label>Tally Serial Number<input inputMode="numeric" value={v.serial} onChange={set("serial")} /></label>
      <label>What is the problem?<select value={v.problem} onChange={set("problem")}>{problems.map((p) => <option key={p}>{p}</option>)}</select></label>
      <label className="f">Details<textarea rows={4} maxLength={1000} value={v.details} onChange={set("details")} placeholder="What you were doing, and the exact error message" /></label>
      <ConsentField field={consent.field} id="consent-support">
        I consent to Planet Accounting Solutions processing my contact details, Tally Serial Number, and diagnostic logs to provide technical support. Where business or accounting records are shared during troubleshooting, I confirm that I am authorized as the Data Fiduciary to instruct Planet Accounting Solutions to process this data on my behalf under the <Link className="tl" href="/terms" target="_blank">Terms of Service</Link> and <Link className="tl" href="/privacy" target="_blank">Privacy Policy</Link>.
      </ConsentField>
      <div className="f fm-b">
        <EmailButton className="btn" to={company.supportEmail} allow={consent.ask} subject="Tally support request" lines={lines}><MailIcon />Draft support email</EmailButton>
        {consent.agreed
          ? <a className="btn g" target="_blank" rel="noopener" data-place="support-form" href={wa}><WaIcon />Send on WhatsApp</a>
          : <button type="button" className="btn g" onClick={consent.ask}><WaIcon />Send on WhatsApp</button>}
      </div>
      <p className="mailnote">The email goes to <b>{company.supportEmail}</b>. You can check it before you send it. Please do not share passwords here.</p>
    </div>
  );
}
