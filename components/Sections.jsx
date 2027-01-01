// Static home-page sections. Text lives in data/site.js and data/products.js.
import Link from "next/link";
import { company, stats, about, services, alsoProvide, testimonials, waLink, serviceMessage, homeFaqs } from "@/data/site";
import { products, addons } from "@/data/products";
import { locationPages } from "@/data/locations";
import Rich from "./Rich";
import Rows from "./Rows";
import StatNumber from "./StatNumber";
import SpotlightCard from "./bits/SpotlightCard";
import { Go, PhoneIcon, WaIcon } from "./ButtonIcons";
import { Icon, Quote, numbers, points } from "./Icon";

const inTheme = { "--spotlight-card-surface": "var(--sf)", "--spotlight-card-border": "var(--ln)", "--spotlight-card-shadow": "none" };

export function Stats() {
  return (
    <div className="stats"><div className="w"><div className="sg">
      {stats.map((s, i) => { const I = numbers[i]; return <div key={s.label}><span className="ico"><I size={24} strokeWidth={1.8} aria-hidden="true" /></span><div><StatNumber value={s.value} /><span>{s.label}</span></div></div>; })}
    </div></div></div>
  );
}

export function About() {
  return (
    <section id="about"><div className="w ab">
      <div>
        <h2>{about.heading}</h2>
        {about.paragraphs.map((p, i) => <p key={i} style={i === 0 ? { marginTop: 22 } : undefined}>{p}</p>)}
        <ul className="tick">{about.points.map((p, i) => { const I = points[i]; return <li key={p}><I size={20} strokeWidth={1.9} aria-hidden="true" />{p}</li>; })}</ul>
      </div>
      <aside className="panel">
        <b>Call to ask any question</b>
        {company.phones.map((p) => <a key={p} className="p" href={`tel:${p.replace(/-/g, "")}`}><PhoneIcon />{p}</a>)}
        <p style={{ fontSize: 14, margin: "12px 0 18px" }}>Telephone support. We reply within 24 hours.</p>
        <Link className="btn" href="/#quote">Request a quote<Go /></Link>
      </aside>
    </div></section>
  );
}

// Pulls the "From ₹…" price out of a product summary, to show it at the end of the row
// Shown instead for products whose summary has no "From ₹…" price
const badges = { tallydrive: "Free with active TSS", server: "For 10+ users", "tally-2fa": "30 days free trial" };
const fromPrice = (text) => text.match(/From (₹[\d,]+(?:\/\w+| per user per month)?)/)?.[1];

export function ProductGrid() {
  return <Rows items={products.map((p) => {
    const price = fromPrice(p.summary);
    return { href: `/${p.slug}`, title: p.title, text: p.summary.replace(/\s*From ₹.*$/, ""), note: price ? `From ${price}` : badges[p.slug] || "Price on request" };
  })} />;
}

// List of products, also used on /products
export function Products() {
  return (
    <section id="products" className="alt"><div className="w">
      <h2>TallyPrime products and subscriptions</h2>
      <p className="sub">Open any product for features, pricing and FAQs.</p>
      <ProductGrid />
    </div></section>
  );
}

export function Services() {
  return (
    <section id="services"><div className="w">
      <h2>Customised solutions for your successful business</h2>
      <p className="sub">Read about any service here, or ask for its details and pricing on WhatsApp.</p>
      <div className="grid">
        {services.map((s) => (
          <SpotlightCard className="card" key={s.title} style={inTheme} spotlightColor="var(--pr)" intensity={0.13} spotlightSize={300}>
            <Icon for={`/${s.slug}`} tile size={24} />
            <h3><Link href={`/${s.slug}`}>{s.title}</Link></h3><p>{s.text}</p>
            <div className="card-l">
              <Link href={`/${s.slug}`} aria-label={`Read about ${s.title}`}>Read more<Go /></Link>
              <a target="_blank" rel="noopener" href={waLink(serviceMessage(s.title))} aria-label={`Details and pricing for ${s.title} on WhatsApp`}><WaIcon size={16} />Details and pricing</a>
            </div>
          </SpotlightCard>
        ))}
        <div className="card more">
          <h3>We also provide</h3>
          <ul>{alsoProvide.map((t) => <li key={t}><Icon for={t} size={18} />{t}</li>)}</ul>
          <div className="card-l"><Link href="/services">See all Tally services<Go /></Link></div>
        </div>
      </div>
    </div></section>
  );
}

export function Testimonials() {
  return (
    <section className="alt"><div className="w">
      <h2>What our clients say</h2>
      <div className="tm">{testimonials.map((t) => <figure key={t.name}><Quote size={30} strokeWidth={1.6} aria-hidden="true" /><blockquote>{t.text}</blockquote><figcaption>{t.name}</figcaption></figure>)}</div>
    </div></section>
  );
}

export function Addons() {
  return (
    <section id="addons"><div className="w split">
      <h2>Fast-moving <span className="nb">add-ons</span> for TallyPrime</h2>
      <Rows items={addons.map((a) => ({ href: `/${a.slug}`, title: a.title, text: a.summary }))} />
    </div></section>
  );
}

export function Areas() {
  return (
    <section id="areas" className="alt"><div className="w split">
      <div>
        <h2>Tally partner for Mumbai, Navi Mumbai and beyond</h2>
        <p className="sub">Our office is in Airoli. We visit clients in and around Mumbai and work online with businesses everywhere else.</p>
      </div>
      <Rows items={locationPages.map((p) => ({ href: `/${p.slug}`, title: `Tally partner in ${p.nav}`, text: p.summary }))} />
    </div></section>
  );
}

export function HomeFaqs() {
  return (
    <section id="faq"><div className="w split">
      <h2>Common questions about our Tally services</h2>
      <div>{homeFaqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p><Rich text={a} /></p></details>)}</div>
    </div></section>
  );
}
