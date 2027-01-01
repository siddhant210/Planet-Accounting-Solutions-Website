// Renders the "sections" of a page or blog article defined in the data folder.
// Every price / enquiry button opens an email draft to company.email.
import { pageNotes } from "@/data/site";
import EmailButton from "./EmailButton";
import Rich from "./Rich";
import { Go } from "./ButtonIcons";
import { Icon } from "./Icon";

function Tier({ tier, page }) {
  const currency = tier.currency ?? "₹";
  const subject = `${tier.button} – ${page.title} (${tier.name})`;
  const lines = [
    `I am interested in: ${page.title} – ${tier.name}`,
    `Price shown on your website: ${currency}${tier.price} ${tier.unit}`,
    pageNotes[page.slug] || "",
    "",
    "Please confirm availability, the final amount including GST, and the next steps.",
  ];
  return (
    <div className={"pc" + (tier.hot ? " hot" : "")}>
      <h3>{tier.name}</h3>
      {tier.was && <div className="was">{currency}{tier.was}</div>}
      <div className="n">{currency}{tier.price}<small> {tier.unit}</small></div>
      <ul>{tier.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <EmailButton className="btn" subject={subject} lines={lines}>{tier.button}<Go /></EmailButton>
    </div>
  );
}

function Section({ s, page }) {
  const head = s.heading && <h2>{s.heading}</h2>;
  switch (s.type) {
    case "text": return <>{head}<p className={s.lead ? "lead" : undefined}><Rich text={s.text} /></p></>;
    case "legal": return <>{head}{s.body.map((b, i) => typeof b === "string" ? <p key={i}>{b}</p>
      : <ul key={i}>{b.map((li, j) => <li key={j}>{typeof li === "string" ? li : <><strong>{li[0]}:</strong> {li[1]}</>}</li>)}</ul>)}</>;
    case "note": return <div className="note"><Rich text={s.text} /></div>;
    case "steps": return <>{head}<ol className="st">{s.items.map(([t, d]) => <li key={t}><b>{t}</b><span><Rich text={d} /></span></li>)}</ol></>;
    case "table": return (
      <>{head}<div className="tbl" tabIndex={0} role="region" aria-label={s.heading || page.title}><table>
        <thead><tr>{s.columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
        <tbody>{s.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row"><Rich text={c} /></th> : <td key={i}><Rich text={c} /></td>)}</tr>)}</tbody>
      </table></div></>
    );
    case "checks": return <>{head}<ul className="ck">{s.items.map((i) => <li key={i}><Rich text={i} /></li>)}</ul></>;
    case "features": return <>{head}<div className="fl">{s.items.map(([t, d]) => <div key={t}><Icon for={t} tile /><b>{t}</b><span><Rich text={d} /></span></div>)}</div></>;
    case "faqs": return <>{head}{s.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p><Rich text={a} /></p></details>)}</>;
    case "cta": return (
      <p><EmailButton className="btn" subject={`Enquiry – ${page.title}`} lines={[s.message + ".", pageNotes[page.slug] || "", "", "Please share the details and pricing."]}>{s.label}<Go /></EmailButton></p>
    );
    case "pricing": return (
      <>{head}{s.note && <p>{s.note}</p>}
        {s.groups.map((g, i) => (
          <div key={i}>{g.label && <b>{g.label}</b>}<div className="pr">{g.tiers.map((t, j) => <Tier key={j} tier={t} page={page} />)}</div></div>
        ))}
      </>
    );
    default: return null;
  }
}

export default function PageSections({ page }) {
  return page.sections.map((s, i) => <Section key={i} s={s} page={page} />);
}