import Link from "next/link";
import { company, waLink } from "@/data/site";
import { products } from "@/data/products";
import { legal } from "@/data/legal";
import { servicePages } from "@/data/services";
import { locationPages } from "@/data/locations";
import CookieSettings from "./CookieSettings";
import SocialLinks from "./SocialLinks";
import { MailIcon, PhoneIcon, PinIcon } from "./ButtonIcons";

export default function Footer() {
  return (
    <>
      <footer><div className="w"><div className="g">
        <div>
          <div className="brand"><img src="/logo.png" alt="" width="46" height="46" style={{ width: 46, height: 46 }} /><span>{company.name}</span></div>
          <p style={{ marginTop: 14 }}>5 Star Tally partner in Airoli, serving Navi Mumbai, Mumbai and Thane on-site and all of India online.</p>
          <p className="fol">Follow us</p>
          <SocialLinks variant="foot" />
        </div>
        <div><h4>Company</h4><Link href="/about">About us</Link><Link href="/services">All services</Link><Link href="/products">Products and add-ons</Link><Link href="/blog">Blog and guides</Link><Link href="/contact">Contact</Link>
          {legal.map((p) => <Link key={p.slug} href={`/${p.slug}`}>{p.title}</Link>)}<CookieSettings /></div>
        <div><h4>Services</h4>{servicePages.map((p) => <Link key={p.slug} href={`/${p.slug}`}>{p.nav}</Link>)}</div>
        <div><h4>Products</h4>{products.map((p) => <Link key={p.slug} href={`/${p.slug}`}>{p.title}</Link>)}</div>
        <div id="contact"><h4>Contact</h4><span className="fi"><PinIcon />{company.address}</span>
          <a className="fi" href={`mailto:${company.email}`}><MailIcon />{company.email}</a>
          {company.phones.map((p) => <a key={p} className="fi" data-place="footer" href={`tel:${p.replace(/-/g, "")}`}><PhoneIcon />{p}</a>)}
          <h4 style={{ marginTop: 20 }}>Areas we serve</h4>{locationPages.map((p) => <Link key={p.slug} href={`/${p.slug}`}>Tally partner in {p.nav}</Link>)}
        </div>
      </div><div className="cp">© {new Date().getFullYear()} {company.name}. All rights reserved.</div></div></footer>

      {/* Floating call button (phones only) and WhatsApp button */}
      <a className="callb" data-place="floating" aria-label={`Call ${company.phones[1]}`} href={`tel:${company.phones[1].replace(/-/g, "")}`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
      </a>
      <a data-place="floating" className="wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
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
