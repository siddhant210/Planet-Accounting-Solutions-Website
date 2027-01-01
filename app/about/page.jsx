import PageHead from "@/components/PageHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactRow from "@/components/ContactRow";
import Related from "@/components/Related";
import JsonLd from "@/components/JsonLd";
import { company, stats, testimonials } from "@/data/site";
import { pageBySlug } from "@/data/pages";
import { pageMeta, pageGraph } from "@/lib/seo";

const title = "About Planet Accounting Solutions | 5 Star Tally Partner";
const description = "Planet Accounting Solutions is a 5 Star Tally partner in Airoli, Navi Mumbai, with 15+ years of experience and 3,600+ clients. See who we are and what we do.";
export const metadata = pageMeta({ title, description, path: "/about" });
const trail = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }];
const card = (slug) => { const p = pageBySlug(slug); return { href: `/${slug}`, title: p.title, text: p.summary }; };

export default function About() {
  return (
    <main className="pg">
      <JsonLd graph={pageGraph({ path: "/about", title, description, trail, pageType: "AboutPage" })} />
      <PageHead>
      <Breadcrumbs trail={trail} />
      <h1>About Planet Accounting Solutions</h1>
      <p className="lead">Planet Accounting Solutions is a 5 Star certified Tally partner based in Airoli, Navi Mumbai. For over 15 years we have supplied, set up, customised and supported Tally for businesses in Navi Mumbai, Mumbai and across India.</p>
      <ContactRow topic="Planet Accounting Solutions" demo="Book a consultation" />
      </PageHead>
      <div className="w">
      <h2>In numbers</h2>
      <div className="fl">{stats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}</div>
      <h2>What we do</h2>
      <p>Our technical team handles installation, implementation, data synchronisation, customisation and training. Our support team answers daily questions by phone and online, and visits clients in and around Mumbai.</p>
      <h2>How to verify us</h2>
      <p>Tally Solutions publishes a directory of its partners. <a className="tl" href={company.tallyDirectory} target="_blank" rel="noopener">See our listing on tallysolutions.com</a> and compare the address with the one below.</p>
      <h2>Company details</h2>
      <div className="tbl"><table><tbody>
        <tr><th scope="row">Name</th><td>{company.name}</td></tr>
        <tr><th scope="row">Office</th><td>{company.address}</td></tr>
        <tr><th scope="row">Phone</th><td>{company.phones.join(", ")}</td></tr>
        <tr><th scope="row">Sales email</th><td>{company.email}</td></tr>
        <tr><th scope="row">Support email</th><td>{company.supportEmail}</td></tr>
      </tbody></table></div>
      <h2>What clients say</h2>
      <div className="fl">{testimonials.map((t) => <div key={t.name}><b>{t.name}</b><span>{t.text}</span></div>)}</div>
      <Related heading="Where to go next" items={["tally-implementation", "tally-customization", "tally-support", "tally-partner-navi-mumbai"].map(card)} />
    </div></main>
  );
}
