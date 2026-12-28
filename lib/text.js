// Text in the data files may contain links written as [words](/page). These helpers read that format.
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// "See [TSS](/tss)." → "See TSS."   (for structured data and llms.txt)
export const plainText = (text) => text.replace(LINK, "$1");

// → ["See ", { label: "TSS", href: "/tss" }, "."]
export function parseLinks(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ label: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// "2026-12-28" → "28 December 2026"
export const dateText = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
