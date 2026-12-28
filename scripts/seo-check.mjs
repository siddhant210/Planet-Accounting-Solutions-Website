// Checks every page of a running copy of the site for common SEO mistakes.
// Use:  npm run build && npm start      then in a second window:  npm run seo:check
// To check the live site:               npm run seo:check -- https://planetsol.co.in
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const problems = [];
const bad = (page, text) => problems.push(`${page}: ${text}`);
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const get = (path) => fetch(base + path, { redirect: "manual" });

const map = await (await get("/sitemap.xml")).text();
const urls = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) { console.error("No pages found in /sitemap.xml"); process.exit(1); }
const site = new URL(urls[0]).origin;
const seen = { title: new Map(), description: new Map() };
const links = new Map(); // path → first page that links to it
const ids = new Map();   // path → ids on that page
const linkedTo = new Set();

await Promise.all(urls.map(async (url) => {
  const path = url.slice(site.length) || "/";
  const res = await get(path);
  if (res.status !== 200) return bad(path, `returns ${res.status}`);
  const html = await res.text();
  const one = (re) => decode(html.match(re)?.[1] || "");
  const title = one(/<title>(.*?)<\/title>/);
  const description = one(/<meta name="description" content="(.*?)"/);
  for (const [key, value, min, max] of [["title", title, 20, 70], ["description", description, 70, 165]]) {
    if (value.length < min || value.length > max) bad(path, `${key} is ${value.length} characters (aim for ${min} to ${max})`);
    if (seen[key].has(value)) bad(path, `same ${key} as ${seen[key].get(value)}`);
    seen[key].set(value, path);
  }
  if (one(/<link rel="canonical" href="(.*?)"/).replace(/\/$/, "") !== url.replace(/\/$/, "")) bad(path, "canonical does not match its address");
  for (const tag of ["og:title", "og:description", "og:image", "og:url", "twitter:card"]) if (!html.includes(`"${tag}"`)) bad(path, `missing ${tag}`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) bad(path, "is set to noindex");
  const h1 = html.match(/<h1[\s>]/g)?.length || 0;
  if (h1 !== 1) bad(path, `has ${h1} H1 headings`);
  for (const img of html.match(/<img [^>]*>/g) || []) if (!/\balt="/.test(img)) bad(path, `image without alt: ${img.slice(0, 80)}`);
  const nodes = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { nodes.push(...JSON.parse(m[1])["@graph"]); } catch { bad(path, "structured data is not valid JSON"); }
  }
  const known = new Set(nodes.map((n) => n["@id"]));
  JSON.stringify(nodes, (k, v) => { if (v && typeof v === "object" && Object.keys(v).join() === "@id" && !known.has(v["@id"])) bad(path, `structured data points to missing ${v["@id"]}`); return v; });
  for (const q of nodes.filter((n) => n["@type"] === "FAQPage").flatMap((n) => n.mainEntity)) if (!decode(html).includes(`<summary>${q.name}</summary>`)) bad(path, `FAQ in structured data is not visible: ${q.name}`);
  ids.set(path, new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])));
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
    if (!links.has(href)) links.set(href, path);
    if (href.split("#")[0] !== path) linkedTo.add(href.split("#")[0]);
  }
}));

await Promise.all([...links].map(async ([href, from]) => {
  const [path, hash] = href.split("#");
  const res = await get(path);
  if (res.status !== 200) bad(from, `link to ${href} returns ${res.status}`);
  else if (hash && ids.has(path) && !ids.get(path).has(hash)) bad(from, `link to ${href}: no such section`);
}));
for (const url of urls) { const p = url.slice(site.length) || "/"; if (!linkedTo.has(p)) bad(p, "no other page links to it"); }
const missing = await get("/this-page-does-not-exist");
if (missing.status !== 404) bad("404 page", `returns ${missing.status}`);
if (!/noindex/.test(await missing.text())) bad("404 page", "is not set to noindex");

console.log(`Checked ${urls.length} pages and ${links.size} internal links on ${base}`);
if (problems.length) { console.log(problems.map((p) => "  ✗ " + p).join("\n")); process.exit(1); }
console.log("  ✓ No problems found");
