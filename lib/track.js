// Sends one named event to whichever analytics tools are switched on (see components/Analytics.jsx).
// Does nothing when no tracking ID is set. Never pass names, phone numbers or message text here.
export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  try {
    const data = { page_path: window.location.pathname, ...params };
    if (window.gtag) window.gtag("event", event, data);          // Google Analytics 4 on its own
    else if (window.dataLayer) window.dataLayer.push({ event, ...data }); // Google Tag Manager
    if (window.clarity) window.clarity("event", event);          // Microsoft Clarity
  } catch {}
}
