// The list the search box in the header looks through. Loaded only when a visitor opens the search.
import { pages } from "@/data/pages";
import { posts } from "@/data/posts";

export const dynamic = "force-static";
const kinds = { service: "Service", product: "Product", addon: "Add-on", location: "Area", legal: "Policy" };

export function GET() {
  const item = (title, text, href, kind) => ({ title, text, href, kind });
  return Response.json([
    ...pages.map((p) => item(p.nav && p.kind !== "location" ? p.nav : p.title, p.summary || "", `/${p.slug}`, kinds[p.kind])),
    ...posts.map((p) => item(p.title, p.summary, `/blog/${p.slug}`, "Guide")),
    item("All services", "Every Tally service in one place.", "/services", "Page"),
    item("Products and prices", "TallyPrime products, subscriptions and add-ons.", "/products", "Page"),
    item("About us", "Who we are and how to verify us.", "/about", "Page"),
    item("Contact", "Phone, WhatsApp, email, address and map.", "/contact", "Page"),
  ], { headers: { "X-Robots-Tag": "noindex" } });
}
