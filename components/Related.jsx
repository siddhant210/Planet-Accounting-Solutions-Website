// Cards linking to other pages. items: [{ href, title, text }]
import Link from "next/link";

export default function Related({ heading, items }) {
  if (!items.length) return null;
  return (
    <>
      <h2>{heading}</h2>
      <ul className="rl">{items.map((p) => <li key={p.href}><Link href={p.href}><b>{p.title}</b><span>{p.text}</span></Link></li>)}</ul>
    </>
  );
}
