// Blog articles. Add one in data/posts.js and it appears here, on /blog, in the sitemap and in llms.txt.
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/data/posts";
import { pageBySlug } from "@/data/pages";
import { company } from "@/data/site";
import { pageMeta, pageGraph } from "@/lib/seo";
import { dateText } from "@/lib/text";
import PageSections from "@/components/PageSections";
import PageHead from "@/components/PageHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactRow from "@/components/ContactRow";
import Related from "@/components/Related";
import JsonLd from "@/components/JsonLd";

const find = (slug) => posts.find((p) => p.slug === slug);
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }) => {
  const p = find(params.slug);
  return p ? pageMeta({ title: p.seoTitle, description: p.seoDescription, path: `/blog/${p.slug}`, type: "article", published: p.published, updated: p.updated }) : {};
};

export default function Post({ params }) {
  const post = find(params.slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const trail = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path }];
  const faqs = post.sections.filter((s) => s.type === "faqs").flatMap((s) => s.items);
  return (
    <main className="pg"><article>
      <JsonLd graph={pageGraph({ path, title: post.seoTitle, description: post.seoDescription, trail, faqs, article: post, updated: post.updated })} />
      <PageHead>
      <Breadcrumbs trail={trail} />
      <h1>{post.title}</h1>
      <p className="by">By the <Link className="tl" href="/about">{company.name}</Link> team · Updated <time dateTime={post.updated}>{dateText(post.updated)}</time></p>
      </PageHead>
      <div className="w">
      <PageSections page={post} />
      <h2>Sources</h2>
      <ul className="src">{post.sources.map(([label, href]) => <li key={href}><a className="tl" href={href} target="_blank" rel="noopener">{label}</a></li>)}</ul>
      <h2>Need help with this?</h2>
      <p>Tell us about your setup and we will suggest the next step.</p>
      <ContactRow topic={post.title} demo="Book a consultation" />
      <Related heading="Related services" items={post.related.map(pageBySlug).map((p) => ({ href: `/${p.slug}`, title: p.title, text: p.summary }))} />
      <Related heading="More guides" items={posts.filter((p) => p !== post).slice(0, 3).map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.summary }))} />
    </div></article></main>
  );
}
