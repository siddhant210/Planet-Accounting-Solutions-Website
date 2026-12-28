import Link from "next/link";

// trail: [{ name, path }], from data/pages.js trailFor()
export default function Breadcrumbs({ trail }) {
  return (
    <div className="crumbs" role="navigation" aria-label="Breadcrumb"><ol>
      {trail.map((t, i) => (
        <li key={t.path}>{i === trail.length - 1 ? <span aria-current="page">{t.name}</span> : <Link href={t.path}>{t.name}</Link>}</li>
      ))}
    </ol></div>
  );
}
