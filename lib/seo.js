// SEO helpers: page metadata and structured data (JSON-LD).
// Set NEXT_PUBLIC_SITE_URL in .env.local (and in your host) only if the live address changes.
import { company, socials } from "@/data/site";
import { plainText } from "@/lib/text";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://planetsol.co.in").replace(/\/$/, "");
const abs = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

// ---------- Metadata: one call per page, so title, description, canonical and share cards always match ----------
const shareImage = { url: "/og.jpg", width: 1200, height: 630, alt: `${company.name}: Tally partner in Navi Mumbai and Mumbai` };

export function pageMeta({ title, description, path, type = "website", published, updated }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(path) },
    openGraph: {
      type, title, description, url: abs(path), siteName: company.name, locale: "en_IN", images: [shareImage],
      ...(type === "article" ? { publishedTime: published, modifiedTime: updated } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}

// ---------- Structured data. Only facts that are visible on the site or confirmed in data/site.js ----------
const ORG = `${SITE_URL}/#business`;
const SITE = `${SITE_URL}/#website`;
const areas = ["Navi Mumbai", "Mumbai", "Thane"].map((name) => ({ "@type": "City", name }))
  .concat({ "@type": "State", name: "Maharashtra" }, { "@type": "Country", name: "India" });

export const mapsLink = company.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${company.name}, ${company.address}`)}`;

export const businessNode = {
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": ORG,
  name: company.name,
  url: abs("/"),
  logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png`, width: 512, height: 512 },
  image: `${SITE_URL}/og.jpg`,
  description: "5 Star Tally partner in Airoli, Navi Mumbai: TallyPrime licences, TSS, cloud, implementation, customisation, integration, training, AMC and support.",
  telephone: company.phones[0],
  email: company.email,
  address: { "@type": "PostalAddress", streetAddress: "R-181, Sector 4, Airoli", addressLocality: "Navi Mumbai", addressRegion: "Maharashtra", postalCode: "400708", addressCountry: "IN" },
  hasMap: mapsLink,
  areaServed: areas,
  knowsAbout: ["TallyPrime", "Tally Software Services (TSS)", "Tally Definition Language (TDL)", "TallyPrime Server", "Tally integration", "GST in TallyPrime"],
  contactPoint: [
    ...company.phones.map((telephone) => ({ "@type": "ContactPoint", contactType: "sales", telephone, email: company.email, areaServed: "IN" })),
    { "@type": "ContactPoint", contactType: "technical support", telephone: company.phones[1], email: company.supportEmail, areaServed: "IN" },
  ],
  sameAs: [...socials.map((s) => s.href), company.tallyDirectory].filter(Boolean),
  ...(company.geo ? { geo: { "@type": "GeoCoordinates", latitude: company.geo.lat, longitude: company.geo.lng } } : {}),
  ...(company.openingHours?.length ? { openingHoursSpecification: company.openingHours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })) } : {}),
};

export const websiteNode = { "@type": "WebSite", "@id": SITE, url: abs("/"), name: company.name, inLanguage: "en-IN", publisher: { "@id": ORG } };

const crumbs = (trail) => ({
  "@type": "BreadcrumbList",
  "@id": `${abs(trail[trail.length - 1].path)}#breadcrumb`,
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
});

const faqNode = (path, faqs) => ({
  "@type": "FAQPage",
  "@id": `${abs(path)}#faq`,
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plainText(a) } })),
});

// path, title, description: the page itself.  trail: breadcrumb.  faqs: [[q, a]].
// service: { name, areas } for service, product and location pages.  article: a post from data/posts.js.
export function pageGraph({ path, title, description, trail, faqs, service, article, pageType = "WebPage", updated }) {
  const url = abs(path);
  const graph = [{
    "@type": pageType, "@id": `${url}#webpage`, url, name: title, description, inLanguage: "en-IN",
    isPartOf: { "@id": SITE }, about: { "@id": service ? `${url}#service` : ORG },
    ...(updated ? { dateModified: updated } : {}),
    ...(trail ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  }];
  if (trail) graph.push(crumbs(trail));
  if (faqs?.length) graph.push(faqNode(path, faqs));
  if (service) graph.push({
    "@type": "Service", "@id": `${url}#service`, name: service.name, serviceType: service.name, description, url,
    provider: { "@id": ORG },
    areaServed: service.areas?.map((name) => ({ "@type": "Place", name })) || areas,
  });
  if (article) graph.push({
    "@type": "BlogPosting", "@id": `${url}#article`, headline: article.title, description, url,
    datePublished: article.published, dateModified: article.updated, inLanguage: "en-IN", image: `${SITE_URL}/og.jpg`,
    author: { "@id": ORG }, publisher: { "@id": ORG }, mainEntityOfPage: { "@id": `${url}#webpage` },
    ...(article.sources ? { citation: article.sources.map(([, href]) => href) } : {}),
  });
  return graph;
}
