// Row of contact buttons used on inner pages: request a demo (email draft), WhatsApp and call.
import { company, waLink } from "@/data/site";
import EmailButton from "./EmailButton";

export default function ContactRow({ topic, demo = "Request a demo" }) {
  return (
    <div className="cta-row">
      <EmailButton className="btn or" subject={`${demo}: ${topic}`} lines={[`${demo} for: ${topic}`, "Preferred day and time: [ ]", "Number of Tally users: [ ]"]}>{demo}</EmailButton>
      <a className="btn wab" target="_blank" rel="noopener" data-place="cta-row" href={waLink(`Hello Planet Accounting Solutions, I would like to know more about: ${topic}.`)}>WhatsApp us</a>
      <a className="btn g" data-place="cta-row" href={`tel:${company.phones[1].replace(/-/g, "")}`}>Call {company.phones[1]}</a>
    </div>
  );
}
