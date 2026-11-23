import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL, businessJsonLd } from "@/lib/seo";

const title = "Planet Accounting Solutions | Tally Partner, Navi Mumbai";
const description = "5 Star authorised Tally Partner in Navi Mumbai: TallyPrime licences, Cloud Access, TSS, WhatsApp integration, TallyDrive, training, customisation and API integration.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Planet Accounting Solutions" },
  description,
  keywords: ["Tally partner Navi Mumbai", "TallyPrime", "Tally on cloud", "Tally TSS renewal", "Tally customisation", "Tally training", "Tally AMC", "Airoli"],
  applicationName: "Planet Accounting Solutions",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Planet Accounting Solutions", locale: "en_IN", url: "/", title, description, images: [{ url: "/logo.png", width: 150, height: 150, alt: "Planet Accounting Solutions logo" }] },
  twitter: { card: "summary", title, description, images: ["/logo.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f5f8f7" }, { media: "(prefers-color-scheme: dark)", color: "#111d22" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before the page paints, so there is no flash */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}})();` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}