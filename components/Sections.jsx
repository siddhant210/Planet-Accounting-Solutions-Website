// Static home-page sections. Text lives in data/site.js and data/products.js.
import Link from "next/link";
import { company, stats, about, services, alsoProvide, testimonials, waLink, serviceMessage, homeFaqs } from "@/data/site";
import { products, addons } from "@/data/products";
import { locationPages } from "@/data/locations";
import Rich from "./Rich";

export function Stats() {
  return (
    <div className="stats"><div className="w"><div className="sg">
      {stats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
    </div></div></div>
  );
}

export function About() {
  return (
    <section id="about"><div className="w ab">
      <div>
        <div className="eb">About us</div>
        <h2>{about.heading}</h2>
        {about.paragraphs.map((p, i) => <p key={i} style={i === 0 ? { marginTop: 22 } : undefined}>{p}</p>)}
        <ul className="tick">{about.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <aside className="panel">
        <b>Call to ask any question</b>
        {company.phones.map((p) => <a key={p} className="p" href={`tel:${p.replace(/-/g, "")}`}>{p}</a>)}
        <p style={{ fontSize: 14, margin: "12px 0 18px" }}>Telephone support. We reply within 24 hours.</p>
        <Link className="btn or" href="/#quote">Request a quote</Link>
      </aside>
    </div></section>
  );
}

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const WaIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" /><path d="M9 8.6c.4 2.4 2.5 4.6 5.4 5.4l1.5-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z" />
  </svg>
);

// Pulls the "From ₹…" price out of a product summary so it can be shown as a badge
// Badge for products whose summary has no "From ₹…" price
const badges = { tallydrive: "Free with active TSS", server: "For 10+ users", "tally-2fa": "30 days free trial" };
const fromPrice = (text) => text.match(/From (₹[\d,]+(?:\/\w+| per user per month)?)/)?.[1];

export function ProductGrid() {
  return (
      <div className="grid">{products.map((p) => {
        const price = fromPrice(p.summary);
        return (
          <Link className="card pcard" key={p.slug} href={`/${p.slug}`}>
            <span className="badge">{price ? `From ${price}` : badges[p.slug] || "Price on request"}</span>
            <h3>{p.title}</h3>
            <p>{p.summary.replace(/\s*From ₹.*$/, "")}</p>
            <span className="cta">View details and pricing <Arrow /></span>
          </Link>
        );
      })}</div>
  );
}

// Grid of product cards, also used on /products
export function Products() {
  return (
    <section id="products" className="alt"><div className="w">
      <div className="eb">Products</div><h2>TallyPrime products and subscriptions</h2>
      <p className="sub">Open any product for features, pricing and FAQs.</p>
      <ProductGrid />
    </div></section>
  );
}

export function Services() {
  return (
    <section id="services"><div className="w">
      <div className="eb">Our services</div><h2>Customised solutions for your successful business</h2>
      <p className="sub">Tap “View details and pricing” on any service and we reply on WhatsApp with the details.</p>
      <div className="grid">{services.map((s) => (
        <div className="card scard" key={s.title}>
          <h3><Link href={`/${s.slug}`}>{s.title}</Link></h3><p>{s.text} <Link className="tl" href={`/${s.slug}`} aria-label={`Read about ${s.title}`}>Read more</Link></p>
          <a className="cta wa-cta" target="_blank" rel="noopener" href={waLink(serviceMessage(s.title))} aria-label={`View details and pricing for ${s.title} on WhatsApp`}>
            <WaIcon /> View details and pricing <Arrow />
          </a>
        </div>
      ))}</div>
      <p style={{ margin: "34px 0 0", fontWeight: 700 }}>We also provide</p>
      <ul className="ex">{alsoProvide.map((t) => <li key={t}>{t}</li>)}</ul>
      <p style={{ margin: "26px 0 0" }}><Link className="btn g" href="/services">See all Tally services</Link></p>
    </div></section>
  );
}

export function Testimonials() {
  return (
    <section className="alt"><div className="w">
      <div className="eb">Testimonials</div><h2>What our clients say</h2>
      <div className="tm">{testimonials.map((t) => <div className="card" key={t.name}><p>{t.text}</p><b>{t.name}</b></div>)}</div>
    </div></section>
  );
}

export function Addons() {
  return (
    <section id="addons"><div className="w">
      <div className="eb">Ready add-ons</div><h2>Fast-moving add-ons for TallyPrime</h2>
      <div className="grid">{addons.map((a) => (
        <Link className="card pcard" key={a.slug} href={`/${a.slug}`}><h3>{a.title}</h3><p>{a.summary}</p><span className="cta ghost">View details <Arrow /></span></Link>
      ))}</div>
    </div></section>
  );
}

export function Areas() {
  return (
    <section id="areas" className="alt"><div className="w">
      <div className="eb">Areas we serve</div><h2>Tally partner for Mumbai, Navi Mumbai and beyond</h2>
      <p className="sub">Our office is in Airoli. We visit clients in and around Mumbai and work online with businesses everywhere else.</p>
      <div className="grid">{locationPages.map((p) => (
        <Link className="card pcard" key={p.slug} href={`/${p.slug}`}><h3>Tally partner in {p.nav}</h3><p>{p.summary}</p><span className="cta ghost">How we work here <Arrow /></span></Link>
      ))}</div>
    </div></section>
  );
}

export function HomeFaqs() {
  return (
    <section id="faq"><div className="w faqw">
      <div className="eb">Questions</div><h2>Common questions about our Tally services</h2>
      <div style={{ marginTop: 28 }}>{homeFaqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p><Rich text={a} /></p></details>)}</div>
    </div></section>
  );
}
