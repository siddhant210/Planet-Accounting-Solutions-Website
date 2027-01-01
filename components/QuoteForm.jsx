"use client";
// Quote form: builds an email draft to company.email (see mailLink in data/site.js).
import Link from "next/link";
import { useState } from "react";
import { company, quoteServices, quoteSizes, serviceNotes, waLink } from "@/data/site";
import EmailButton from "./EmailButton";
import { MailIcon, WaIcon } from "./ButtonIcons";
import { ConsentField, useConsent } from "./Consent";

// service: option selected at the start, so each page opens with its own service
export default function QuoteForm({ service }) {
  const [svc, setSvc] = useState(quoteServices.includes(service) ? service : quoteServices[0]);
  const [size, setSize] = useState(quoteSizes[0]);
  const [name, setName] = useState("");
  const consent = useConsent();

  const subject = `Quote Request – ${svc}`;
  const lines = [
    "I would like a quotation for the following:",
    "",
    `Service: ${svc}`,
    `Team size: ${size}`,
    `Company / name: ${name || "[Your company]"}`,
    serviceNotes[svc] || "",
    "",
    "Please share the pricing, the process and the expected timeline.",
    "",
    "I agreed to the data processing consent on the website quote form.",
  ];

  const wa = waLink(`Hello Planet Accounting Solutions, please send me a quotation.\nService: ${svc}\nTeam size: ${size}${name ? `\nCompany / name: ${name}` : ""}\nI agreed to the data processing consent on the website quote form.`);

  return (
    <div className="fm">
      <label className="f">Service<select value={svc} onChange={(e) => setSvc(e.target.value)}>{quoteServices.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label>Team size<select value={size} onChange={(e) => setSize(e.target.value)}>{quoteSizes.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label>Name or company<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your company name" /></label>
      <ConsentField field={consent.field} id="consent-quote">
        I consent to Planet Accounting Solutions collecting and processing my name, contact details, and business requirements to respond to my inquiry, provide quotations, and send service updates. I understand I may withdraw my consent or exercise my data rights at any time by emailing <a className="tl" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>, as detailed in the <Link className="tl" href="/privacy" target="_blank">Privacy Policy</Link>.
      </ConsentField>
      <div className="f fm-b">
        <EmailButton className="btn" allow={consent.ask} subject={subject} lines={lines}><MailIcon />Draft my quote email</EmailButton>
        {consent.agreed
          ? <a className="btn g" target="_blank" rel="noopener" data-place="quote-form" href={wa}><WaIcon />Send on WhatsApp</a>
          : <button type="button" className="btn g" onClick={consent.ask}><WaIcon />Send on WhatsApp</button>}
      </div>
      <p className="mailnote">
        Sends a ready-made email to <b>{company.email}</b>. Choose Gmail, Outlook or your own mail app.
      </p>
    </div>
  );
}