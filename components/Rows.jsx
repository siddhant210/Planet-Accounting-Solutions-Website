// List of links with a line between each. items: [{ href, title, text, note }]
import Link from "next/link";
import { Icon } from "./Icon";

export default function Rows({ items, as: Title = "h3" }) {
  return (
    <ul className="rows">{items.map((p) => (
      <li key={p.href}><Link href={p.href}>
        <Icon for={p.href} tile /><Title className="rt">{p.title}</Title><p>{p.text}</p>{p.note && <span className="rn">{p.note}</span>}
        <svg className="arr" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </Link></li>
    ))}</ul>
  );
}
