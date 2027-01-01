"use client";
// Loads tracking tools after the visitor clicks "Accept All" (lib/consent.js), and only those whose ID is set (see .env.example).
// If a Tag Manager ID is set, GA4 is expected to be configured inside Tag Manager, so it is not loaded twice.
import Script from "next/script";
import { useEffect, useState } from "react";
import { getConsent, CONSENT_EVENT } from "@/lib/consent";
import ClickTracker from "./ClickTracker";

const clean = (id) => (/^[A-Za-z0-9-]+$/.test(id || "") ? id : "");
const GTM = clean(process.env.NEXT_PUBLIC_GTM_ID);
const GA4 = clean(process.env.NEXT_PUBLIC_GA4_ID);
const CLARITY = clean(process.env.NEXT_PUBLIC_CLARITY_ID);

export default function Analytics() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const read = () => setAllowed(getConsent() === "all");
    read();
    window.addEventListener(CONSENT_EVENT, read);
    return () => window.removeEventListener(CONSENT_EVENT, read);
  }, []);
  if (!allowed || (!GTM && !GA4 && !CLARITY)) return null;
  return (
    <>
      {GTM && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}</Script>}
      {!GTM && GA4 && <>
        <Script id="ga4-src" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${GA4}`} />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA4}');`}</Script>
      </>}
      {CLARITY && <Script id="clarity" strategy="lazyOnload">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY}");`}</Script>}
      <ClickTracker />
    </>
  );
}
