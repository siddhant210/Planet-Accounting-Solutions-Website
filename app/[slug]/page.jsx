// One route for every service, product, add-on, location and legal page.
// Add a page by adding it to data/services.js, data/products.js or data/locations.js.
import { notFound } from "next/navigation";
import { pages, pageBySlug, trailFor } from "@/data/pages";
import { posts } from "@/data/posts";
import { pageMeta, pageGraph } from "@/lib/seo";
import PageSections from "@/components/PageSections";
import PageHead from "@/components/PageHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactRow from "@/components/ContactRow";
import Related from "@/components/Related";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import SupportForm from "@/components/SupportForm";
import CookieSettings from "@/components/CookieSettings";

export const dynamicParams = false;
export const generateStaticParams = () => pages.map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }) => {
  const p = pageBySlug(params.slug);
  return p ? pageMeta({ title: p.seoTitle, description: p.seoDescription, path: `/${p.slug}` }) : {};
};

export default function Page({ params }) {
  const page = pageBySlug(params.slug);
  if (!page) notFound();
  const trail = trailFor(page);
  const legal = page.kind === "legal";
  const faqs = page.sections.filter((s) => s.type === "faqs").flatMap((s) => s.items);
  const related = (page.related || []).map(pageBySlug).map((p) => ({ href: `/${p.slug}`, title: p.nav ? (p.kind === "location" ? `Tally partner: ${p.nav}` : p.nav) : p.title, text: p.summary }));
  const guides = posts.filter((p) => p.related.includes(page.slug)).slice(0, 3).map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.summary }));
  const [first, ...rest] = page.sections;
  return (
    <main className={legal ? "pg doc" : "pg"}>
      <JsonLd graph={pageGraph({
        path: `/${page.slug}`, title: page.seoTitle, description: page.seoDescription, trail, faqs, updated: page.updated,
        service: legal ? undefined : { name: page.title, areas: page.areas },
      })} />
      <PageHead plain={legal}>
        <Breadcrumbs trail={trail} />
        <h1>{page.title}</h1>
        {!legal && <PageSections page={{ ...page, sections: [first] }} />}
        {!legal && <ContactRow topic={page.title} />}
      </PageHead>
      <div className="w">
      {legal && <PageSections page={{ ...page, sections: [first] }} />}
      {page.slug === "tally-support" && <>
        <h2 id="support-form">Request support</h2>
        <p>Tell us the problem and we will have the details ready when we call you.</p>
        <SupportForm />
      </>}
      <PageSections page={{ ...page, sections: rest }} />
      {page.slug === "privacy" && <p><CookieSettings className="btn g" /></p>}
      {!legal && <>
        <Related heading="Related services and products" items={related} />
        <Related heading="Helpful guides" items={guides} />
        <h2 id="quote">Get a quotation</h2>
        <p>Tell us what you need. We reply within 24 hours.</p>
        <QuoteForm service={page.quote} />
      </>}
    </div></main>
  );
}
