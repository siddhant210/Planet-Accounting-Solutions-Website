import Rows from "@/components/Rows";
import PageHead from "@/components/PageHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { posts } from "@/data/posts";
import { pageMeta, pageGraph } from "@/lib/seo";

const title = "Tally Guides: Pricing, Setup, Migration & Support | Planet";
const description = "Practical TallyPrime guides from a 5 Star Tally partner: choosing a partner, prices, implementation, migration, integration, AMC and industry setups.";
export const metadata = pageMeta({ title, description, path: "/blog" });
const trail = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }];

export default function Blog() {
  return (
    <main className="pg">
      <JsonLd graph={pageGraph({ path: "/blog", title, description, trail, pageType: "CollectionPage" })} />
      <PageHead>
      <Breadcrumbs trail={trail} />
      <h1>Tally Guides and Articles</h1>
      <p className="lead">Plain answers to the questions businesses ask before they buy, move or change Tally.</p>
      </PageHead>
      <div className="w">
      <Rows as="h2" items={posts.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.summary, note: p.topic }))} />
    </div></main>
  );
}
