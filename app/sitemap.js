// Auto-generated sitemap at /sitemap.xml. New pages and articles in the data folder appear here automatically.
// lastModified is the real edit date ("updated" in the data files). Search engines ignore dates that change every day.
import { pages } from "@/data/pages";
import { posts } from "@/data/posts";
import { SITE_URL } from "@/lib/seo";

const newest = (list) => list.map((x) => x.updated).sort().at(-1);

export default function sitemap() {
  const all = newest([...pages, ...posts]);
  return [
    { url: `${SITE_URL}/`, lastModified: all },
    ...["/services", "/products", "/about", "/contact"].map((p) => ({ url: SITE_URL + p, lastModified: newest(pages) })),
    ...pages.map((p) => ({ url: `${SITE_URL}/${p.slug}`, lastModified: p.updated })),
    { url: `${SITE_URL}/blog`, lastModified: newest(posts) },
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated })),
  ];
}
