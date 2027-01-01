import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import Motion from "@/components/Motion";
import Reveal from "@/components/Reveal";
import { SITE_URL, businessNode, websiteNode } from "@/lib/seo";

// Each page sets its own title, description, canonical address and share card with pageMeta() in lib/seo.js.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Planet Accounting Solutions | Tally Partner, Navi Mumbai", template: "%s | Planet Accounting Solutions" },
  applicationName: "Planet Accounting Solutions",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Codes from Google Search Console and Bing Webmaster Tools (see .env.example)
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#121817" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before the page paints, so there is no flash */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}})();` }} />
        <link rel="preload" href="/fonts/google-sans-flex-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <JsonLd graph={[businessNode, websiteNode]} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <CookieConsent />
        <Reveal />
        <Motion />
        <Analytics />
      </body>
    </html>
  );
}
