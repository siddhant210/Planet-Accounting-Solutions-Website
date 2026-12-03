import Link from "next/link";
import { company, waLink } from "@/data/site";
import { products, legal } from "@/data/products";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <>
      <footer><div className="w"><div className="g">
        <div>
          <div className="brand" style={{ color: "#fff" }}><img src="/logo.png" alt="" width="46" height="46" style={{ width: 46, height: 46 }} /><span>{company.name}</span></div>
          <p style={{ marginTop: 14 }}>Authorised Tally partner serving Navi Mumbai with licences, cloud, TSS, training and customisation.</p>
          <p className="fol">Follow us</p>
          <SocialLinks variant="foot" />
        </div>
        <div><h4>Company</h4><Link href="/#about">About us</Link><Link href="/#services">Services</Link><Link href="/#addons">Add-ons</Link><Link href="/#contact">Contact</Link></div>
        <div><h4>Products</h4>{products.map((p) => <Link key={p.slug} href={`/${p.slug}`}>{p.title}</Link>)}</div>
        <div><h4>Legal</h4>{legal.map((p) => <Link key={p.slug} href={`/${p.slug}`}>{p.title}</Link>)}</div>
        <div id="contact"><h4>Contact</h4>{company.address}
          <a href={`mailto:${company.email}`}>{company.email}</a>
          {company.phones.map((p) => <a key={p} href={`tel:${p.replace(/-/g, "")}`}>{p}</a>)}
        </div>
      </div><div className="cp">© {new Date().getFullYear()} {company.name}. All rights reserved.</div></div></footer>

      {/* Floating WhatsApp button */}
      <a className="wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
        href={waLink("Hello Planet Accounting Solutions, I would like to know more about your Tally services.")}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
          <path d="M9 8.6c.4 2.4 2.5 4.6 5.4 5.4l1.5-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
