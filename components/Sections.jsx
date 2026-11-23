// Static home-page sections. Text lives in data/site.js and data/products.js.
import Link from "next/link";
import { company, stats, about, services, alsoProvide, testimonials } from "@/data/site";
import { products, addons } from "@/data/products";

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

export function Products() {
  return (
    <section id="products" className="alt"><div className="w">
      <div className="eb">Products</div><h2>TallyPrime products and subscriptions</h2>
      <p className="sub">Open any product for features, pricing and FAQs.</p>
      <div className="grid">{products.map((p) => (
        <div className="card" key={p.slug}><h3>{p.title}</h3><p>{p.summary}</p><Link className="l" href={`/${p.slug}`}>View details and pricing →</Link></div>
      ))}</div>
    </div></section>
  );
}

export function Services() {
  return (
    <section id="services"><div className="w">
      <div className="eb">Our services</div><h2>Customised solutions for your successful business</h2>
      <div className="grid">{services.map((s) => <div className="card" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}</div>
      <p style={{ margin: "34px 0 0", fontWeight: 700 }}>We also provide</p>
      <ul className="ex">{alsoProvide.map((t) => <li key={t}>{t}</li>)}</ul>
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
        <div className="card" key={a.slug}><h3>{a.title}</h3><p>{a.summary}</p><Link className="l" href={`/${a.slug}`}>View details →</Link></div>
      ))}</div>
    </div></section>
  );
}
