// Security headers are sent with every page. CSP is applied only on the live (production) build.
// Analytics hosts are allowed only when a tracking ID is set (see .env.example).
const { NEXT_PUBLIC_GTM_ID: GTM, NEXT_PUBLIC_GA4_ID: GA4, NEXT_PUBLIC_CLARITY_ID: CLARITY } = process.env;
const google = GTM || GA4 ? " https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com" : "";
const clarity = CLARITY || GTM ? " https://*.clarity.ms https://c.bing.com" : ""; // Clarity may also be loaded through Tag Manager
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${google}${clarity}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  `img-src 'self' data: blob:${google}${clarity}`,
  `connect-src 'self'${google}${clarity}`,
  "frame-src https://www.google.com https://maps.google.com", // office map on /contact
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const headers = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: csp }] : []),
];

// Permanent redirects. Keep these: Google still lists the .html pages of the previous website,
// and a redirect passes their ranking to the new page.
const moved = {
  // previous website
  "/index.html": "/",
  "/about.html": "/about",
  "/contact.html": "/contact",
  "/service.html": "/services",
  "/Products.html": "/products",
  "/our_products.html": "/products",
  "/blog.html": "/blog",
  "/PrivacyPolicy.html": "/privacy",
  "/RefundPolicy.html": "/refund",
  "/TermsOfService.html": "/terms",
  "/detailAWS.html": "/tally-on-cloud",
  "/detailServer.html": "/server",
  "/detailWhatsApp.html": "/whatsapp",
  "/detailtransport.html": "/transport",
  "/detailTallyPrime5.1.html": "/tallyprime-licence",
  // other wordings people may type or link to
  "/tally-customization-services": "/tally-customization",
  "/tally-integration-services": "/tally-integration",
  "/tally-amc-services": "/tally-amc",
  "/tally-software-support": "/tally-support",
  "/tally-support-services": "/tally-support",
};

/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  poweredByHeader: false, // do not advertise "Next.js" in response headers
  productionBrowserSourceMaps: false, // do not publish readable source maps
  async headers() {
    return [
      { source: "/(.*)", headers },
      { source: "/fonts/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    return [
      // One address for search engines: www goes to the address without www.
      // Never also redirect the other way in the hosting panel, or visitors will go round in a loop.
      { source: "/:path*", has: [{ type: "host", value: "www.planetsol.co.in" }], destination: "https://planetsol.co.in/:path*", permanent: true },
      ...Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};
