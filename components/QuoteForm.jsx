"use client";
// Quote form: builds an email draft to company.email (see mailLink in data/site.js).
import { useState } from "react";
import { company, quoteServices, quoteSizes, serviceNotes, waLink } from "@/data/site";
import EmailButton from "./EmailButton";

// service: option selected at the start, so each page opens with its own service
export default function QuoteForm({ service }) {
  const [svc, setSvc] = useState(quoteServices.includes(service) ? service : quoteServices[0]);
  const [size, setSize] = useState(quoteSizes[0]);
  const [name, setName] = useState("");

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
  ];

  return (
    <div className="fm">
      <label className="f">Service<select value={svc} onChange={(e) => setSvc(e.target.value)}>{quoteServices.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label>Team size<select value={size} onChange={(e) => setSize(e.target.value)}>{quoteSizes.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label>Name or company<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your company name" /></label>
      <EmailButton className="btn f or" subject={subject} lines={lines}>Draft my quote email</EmailButton>
      <a className="btn f wab" target="_blank" rel="noopener" data-place="quote-form"
        href={waLink(`Hello Planet Accounting Solutions, please send me a quotation.\nService: ${svc}\nTeam size: ${size}${name ? `\nCompany / name: ${name}` : ""}`)}>Send on WhatsApp instead</a>
      <p className="mailnote">
        Sends a ready-made email to <b>{company.email}</b>. Choose Gmail, Outlook or your own mail app.
      </p>
    </div>
  );
}