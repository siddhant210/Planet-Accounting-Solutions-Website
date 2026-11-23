// One route for every product, add-on and legal page. Add a page by adding it to data/products.js.
import Link from "next/link";
import { notFound } from "next/navigation";
import { allPages } from "@/data/products";
import PageSections from "@/components/PageSections";
import { pageNotes } from "@/data/site";
import EmailButton from "@/components/EmailButton";

export const dynamicParams = false;
export const generateStaticParams = () => allPages.map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }) => {
  const p = allPages.find((x) => x.slug === params.slug);
  if (!p) return {};
  const firstText = p.sections.find((s) => s.type === "text" && s.text)?.text;
  const description = (p.summary || firstText || p.title).slice(0, 160);
  return {
    title: p.title, // the site name is added automatically (see app/layout.jsx)
    description,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { title: p.title, description, url: `/${p.slug}` },
  };
};

export default function Page({ params }) {
  const page = allPages.find((p) => p.slug === params.slug);
  if (!page) notFound();
  const lines = [`I would like to know more about: ${page.title}`, pageNotes[page.slug] || "", "", "Please share the details and pricing."];
  return (
    <div className="pg"><div className="w">
      <Link className="back" href="/">← Back to home</Link>
      <h1>{page.title}</h1>
      <PageSections page={page} />
      <div className="rel">
        <Link className="btn g s" href="/#products">All products</Link>
        <Link className="btn g s" href="/#quote">Get a quote</Link>
        <EmailButton className="btn or s" subject={`Enquiry – ${page.title}`} lines={lines}>Email us about this</EmailButton>
      </div>
    </div></div>
  );
}