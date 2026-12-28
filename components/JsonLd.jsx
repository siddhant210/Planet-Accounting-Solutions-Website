// Prints structured data into the page. "<" is escaped so text can never close the script tag.
export default function JsonLd({ graph }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
