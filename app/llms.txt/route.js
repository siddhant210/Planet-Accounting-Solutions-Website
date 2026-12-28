// /llms.txt: a plain list of the site's pages for AI tools that look for one. Built from the data folder.
// Optional extra. Google says it does not use this file, and it is not a ranking factor.
import { company } from "@/data/site";
import { pages } from "@/data/pages";
import { posts } from "@/data/posts";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";
const list = (heading, items) => `## ${heading}\n\n${items.map((p) => `- [${p.title}](${SITE_URL}${p.path || `/${p.slug}`}): ${p.summary}`).join("\n")}\n`;
const kind = (...k) => pages.filter((p) => k.includes(p.kind));

export function GET() {
  const body = [
    `# ${company.name}\n`,
    `> 5 Star Tally partner in Airoli, Navi Mumbai, India. Sells and renews TallyPrime licences and TSS, and provides implementation, customization, integration, cloud, training, AMC and support. Visits clients in Navi Mumbai, Mumbai and Thane; works remotely across India.\n`,
    `- Address: ${company.address}\n- Phone: ${company.phones.join(", ")}\n- Email: ${company.email} (sales), ${company.supportEmail} (support)\n- Partner listing: ${company.tallyDirectory}\n`,
    list("Services", kind("service")),
    list("Products and add-ons", kind("product", "addon")),
    list("Areas served", kind("location")),
    list("Guides", posts.map((p) => ({ ...p, path: `/blog/${p.slug}` }))),
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
