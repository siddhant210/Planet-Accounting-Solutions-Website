// Shows text from the data files, turning [words](/page) into links.
import Link from "next/link";
import { parseLinks } from "@/lib/text";

export default function Rich({ text }) {
  return parseLinks(text).map((part, i) =>
    typeof part === "string" ? part
      : part.href.startsWith("/") ? <Link key={i} className="tl" href={part.href}>{part.label}</Link>
      : <a key={i} className="tl" href={part.href} target="_blank" rel="noopener">{part.label}</a>
  );
}
