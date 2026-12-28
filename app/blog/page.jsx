import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { posts } from "@/data/posts";
import { pageMeta, pageGraph } from "@/lib/seo";
import { dateText } from "@/lib/text";

const title = "Tally Guides: Pricing, Setup, Migration & Support | Planet";
const description = "Practical TallyPrime guides from a 5 Star Tally partner: choosing a partner, prices, implementation, migration, integration, AMC and industry setups.";
export const metadata = pageMeta({ title, description, path: "/blog" });
const trail = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }];

export default function Blog() {
  return (
    <main className="pg"><div className="w">
      <JsonLd graph={pageGraph({ path: "/blog", title, description, trail, pageType: "CollectionPage" })} />
      <Breadcrumbs trail={trail} />
      <h1>Tally Guides and Articles</h1>
      <p className="lead">Plain answers to the questions businesses ask before they buy, move or change Tally.</p>
      <div className="grid">{posts.map((p) => (
        <Link className="card pcard" key={p.slug} href={`/blog/${p.slug}`}>
          <span className="badge">{p.topic}</span><h2 className="ch3">{p.title}</h2><p>{p.summary}</p>
          <span className="by"><time dateTime={p.updated}>{dateText(p.updated)}</time></span>
        </Link>
      ))}</div>
    </div></main>
  );
}
