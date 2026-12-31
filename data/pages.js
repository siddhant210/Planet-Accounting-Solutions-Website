// Joins every page of the site into one list. Used by the routes, sitemap, llms.txt and related links.
import { products, addons } from "./products";
import { legal } from "./legal";
import { servicePages } from "./services";
import { locationPages } from "./locations";

const PRODUCT_DATE = "2026-12-28"; // change when product pages or prices are edited

const as = (kind) => (p) => ({ updated: PRODUCT_DATE, ...p, kind });
export const pages = [
  ...servicePages.map(as("service")),
  ...products.map(as("product")),
  ...addons.map(as("addon")),
  ...locationPages.map(as("location")),
  ...legal.map(as("legal")),
];
export const pageBySlug = (slug) => pages.find((p) => p.slug === slug);

// Breadcrumb: list of { name, path } from the home page down to this page
export function trailFor(page) {
  const up = [];
  if (page.kind === "service") up.push({ name: "Services", path: "/services" });
  if (page.kind === "product" || page.kind === "addon") up.push({ name: "Products", path: "/products" });
  for (let p = pageBySlug(page.parent); p; p = pageBySlug(p.parent)) up.unshift({ name: p.nav, path: `/${p.slug}` });
  return [{ name: "Home", path: "/" }, ...up, { name: page.nav || page.title, path: `/${page.slug}` }];
}
