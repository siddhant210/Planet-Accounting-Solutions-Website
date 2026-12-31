// The visitor's cookie choice, kept in this browser: "all", "essential", or "" while they have not chosen.
// Analytics tools load only when it is "all" (see components/Analytics.jsx).
const KEY = "planet-consent";
export const CONSENT_EVENT = "planet-consent-change";
export const OPEN_EVENT = "planet-consent-open";

export function getConsent() {
  try {
    const { choice } = JSON.parse(localStorage.getItem(KEY) || "{}");
    return choice === "all" || choice === "essential" ? choice : "";
  } catch { return ""; }
}

// Removes the cookies that Google Analytics and Microsoft Clarity leave behind
function clearAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl|_clck|_clsk)/.test(name)) continue;
    for (const d of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
  }
}

export function setConsent(choice) {
  const before = getConsent();
  try { localStorage.setItem(KEY, JSON.stringify({ choice, at: new Date().toISOString() })); } catch {}
  if (before === "all" && choice !== "all") {
    clearAnalyticsCookies();
    location.reload(); // the only sure way to stop tools that are already running
    return;
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
}
