// Auto-generated sitemap at /sitemap.xml. New pages added in data/products.js appear here automatically.
import { allPages } from "@/data/products";
import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...allPages.map((p) => ({ url: `${SITE_URL}/${p.slug}`, lastModified: now, changeFrequency: "monthly", priority: ["terms", "refund", "privacy"].includes(p.slug) ? 0.3 : 0.8 })),
  ];
}