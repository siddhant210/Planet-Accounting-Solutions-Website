// Cards linking to other pages. items: [{ href, title, text }]
import Link from "next/link";
import { Icon } from "./Icon";

export default function Related({ heading, items, id }) {
  if (!items.length) return null;
  return (
    <>
      <h2 id={id}>{heading}</h2>
      <ul className="rl">{items.map((p) => <li key={p.href}><Link href={p.href}><Icon for={p.href} tile /><div><b>{p.title}</b><span>{p.text}</span></div></Link></li>)}</ul>
    </>
  );
}
