import PageHead from "@/components/PageHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactRow from "@/components/ContactRow";
import Related from "@/components/Related";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { servicePages } from "@/data/services";
import { locationPages } from "@/data/locations";
import { pageMeta, pageGraph } from "@/lib/seo";

const title = "Tally Services in Mumbai & Navi Mumbai | Planet";
const description = "All Tally services in one place: implementation, customization, TDL, integration, automation, cloud, data migration, recovery, training, support and AMC.";
export const metadata = pageMeta({ title, description, path: "/services" });
const trail = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }];

// Order of the groups on this page. Every service in data/services.js should appear in one group.
const groups = [
  ["Start with TallyPrime", ["tallyprime-licence", "tally-implementation", "tally-data-migration", "tally-training"]],
  ["Make Tally fit your business", ["tally-customization", "tally-tdl-development", "tally-integration", "tally-automation", "custom-app-development"]],
  ["Keep Tally running", ["tally-support", "tally-amc", "tally-data-recovery", "tally-on-cloud"]],
];
const card = (slug) => { const p = servicePages.find((x) => x.slug === slug); return { href: `/${slug}`, title: p.nav, text: p.summary }; };

export default function Services() {
  return (
    <main className="pg">
      <JsonLd graph={pageGraph({ path: "/services", title, description, trail, pageType: "CollectionPage" })} />
      <PageHead>
      <Breadcrumbs trail={trail} />
      <h1>Tally Services</h1>
      <p className="lead">Planet Accounting Solutions helps businesses buy, set up, adapt and maintain TallyPrime. Choose a service below, or tell us the problem and we will suggest where to start.</p>
      <ContactRow topic="Tally services" demo="Book a consultation" />
      </PageHead>
      <div className="w">
      {groups.map(([heading, slugs]) => <Related key={heading} heading={heading} items={slugs.map(card)} />)}
      <Related heading="Where we work" items={locationPages.map((p) => ({ href: `/${p.slug}`, title: `Tally partner in ${p.nav}`, text: p.summary }))} />
      <h2 id="quote">Get a quotation</h2>
      <p>Tell us what you need. We reply within 24 hours.</p>
      <QuoteForm />
    </div></main>
  );
}
