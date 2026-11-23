"use client";
// Quote form: builds an email draft to company.email (see mailLink in data/site.js).
import { useState } from "react";
import { company, quoteServices, quoteSizes, serviceNotes } from "@/data/site";
import EmailButton from "./EmailButton";

export default function QuoteForm() {
  const [svc, setSvc] = useState(quoteServices[0]);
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
      <p className="mailnote">
        Sends a ready-made email to <b>{company.email}</b>. Choose Gmail, Outlook or your own mail app.
      </p>
    </div>
  );
}