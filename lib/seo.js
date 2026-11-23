// SEO helpers. Set NEXT_PUBLIC_SITE_URL in .env.local (and in your host) to your real live address.
import { company } from "@/data/site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://planetsol.co.in").replace(/\/$/, "");

// Structured data that helps Google show your business details (name, address, phone) correctly.
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  description: "Authorised Tally partner in Navi Mumbai offering TallyPrime licences, Cloud Access, TSS, WhatsApp integration, TallyDrive, training, customisation and API integration.",
  telephone: company.phones,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "R-181, Sector 4",
    addressLocality: "Airoli, Navi Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400708",
    addressCountry: "IN",
  },
  areaServed: ["Navi Mumbai", "Mumbai", "Thane"],
};