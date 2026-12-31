// Remembers the visitor's cookie choice: "all", "essential", or null when they have not chosen yet.
const KEY = "cookie-choice";
export const CHOICE_EVENT = "cookie-choice";

export function getChoice() {
  try { const c = localStorage.getItem(KEY); return c === "all" || c === "essential" ? c : null; } catch { return null; }
}

export function saveChoice(choice) {
  const before = getChoice();
  try { localStorage.setItem(KEY, choice); } catch {}
  // Consent withdrawn: delete the analytics cookies and reload, so the tracking scripts are gone too
  if (before === "all" && choice === "essential") {
    const host = window.location.hostname;
    const domains = ["", ...host.split(".").map((_, i, a) => `;domain=.${a.slice(i).join(".")}`)];
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (/^(_ga|_gid|_gat|_gcl|_cl)/.test(name)) for (const d of domains) document.cookie = `${name}=;path=/;max-age=0${d}`;
    }
    window.location.reload();
    return;
  }
  window.dispatchEvent(new CustomEvent(CHOICE_EVENT, { detail: choice }));
}
