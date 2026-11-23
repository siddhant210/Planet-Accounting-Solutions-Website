import Link from "next/link";
import { company, nav } from "@/data/site";
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <>
      <div className="top"><div className="w"><span>{company.address}</span><span>{company.phones[0]} · {company.email}</span></div></div>
      <header><div className="w"><nav>
        <Link className="brand" href="/"><img src="/logo.png" alt={`${company.name} logo`} /><span>{company.name}<small>{company.tagline}</small></span></Link>
        <div className="nl">{nav.map((n) => <Link key={n.label} href={n.href}>{n.label}</Link>)}</div>
        <div className="nr">
          <Link className="btn s or" href="/#quote">Free quote</Link>
          <ThemeToggle />
          <MobileMenu items={nav} />
        </div>
      </nav></div></header>
    </>
  );
}