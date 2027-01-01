import Link from "next/link";
import PageHead from "@/components/PageHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactRow from "@/components/ContactRow";
import Related from "@/components/Related";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { company } from "@/data/site";
import { locationPages } from "@/data/locations";
import { pageMeta, pageGraph, mapsLink } from "@/lib/seo";

const title = "Contact Planet Accounting Solutions | Tally Partner, Airoli";
const description = "Call, WhatsApp or email Planet Accounting Solutions for Tally sales and support. Office: R-181, Sector 4, Airoli, Navi Mumbai 400708. Map and enquiry form.";
export const metadata = pageMeta({ title, description, path: "/contact" });
const trail = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(`${company.name}, ${company.address}`)}&output=embed`;

export default function Contact() {
  return (
    <main className="pg">
      <JsonLd graph={pageGraph({ path: "/contact", title, description, trail, pageType: "ContactPage" })} />
      <PageHead>
      <Breadcrumbs trail={trail} />
      <h1>Contact Us</h1>
      <p className="lead">For Tally sales, support or a demo, call or message us. We reply to email enquiries within 24 hours.</p>
      <ContactRow topic="Tally enquiry" />
      </PageHead>
      <div className="w">
      <div className="fl">
        <div><b>Sales</b><span>{company.phones.map((p) => <a key={p} className="tl blk" href={`tel:${p.replace(/-/g, "")}`}>{p}</a>)}<a className="tl blk" href={`mailto:${company.email}`}>{company.email}</a></span></div>
        <div><b>Support</b><span><a className="tl blk" href={`tel:${company.phones[1].replace(/-/g, "")}`}>{company.phones[1]}</a><a className="tl blk" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a><Link className="tl blk" href="/tally-support#support-form">Support request form</Link></span></div>
        <div><b>Office</b><span>{company.name}<br />{company.address}<br /><a className="tl" href={mapsLink} target="_blank" rel="noopener">Get directions</a></span></div>
      </div>
      <h2 id="quote">Send an enquiry</h2>
      <p>Choose a service and your message is written for you.</p>
      <QuoteForm />
      <h2>Find our office</h2>
      <p>Please call before you visit so that the right person is available.</p>
      <iframe className="map" src={mapEmbed} title={`Map to ${company.name}, Airoli`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <Related heading="Areas we serve" items={locationPages.map((p) => ({ href: `/${p.slug}`, title: `Tally partner in ${p.nav}`, text: p.summary }))} />
    </div></main>
  );
}
