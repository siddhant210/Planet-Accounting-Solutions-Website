// Shows text from the data files, turning [words](/page) into links.
import Link from "next/link";
import { parseLinks } from "@/lib/text";

// newTab: open our own pages in a new tab too, so a half-filled form is not lost
export default function Rich({ text, newTab }) {
  return parseLinks(text).map((part, i) =>
    typeof part === "string" ? part
      : part.href.startsWith("/") && !newTab ? <Link key={i} className="tl" href={part.href}>{part.label}</Link>
      : <a key={i} className="tl" href={part.href} target="_blank" rel="noopener">{part.label}</a>
  );
}
