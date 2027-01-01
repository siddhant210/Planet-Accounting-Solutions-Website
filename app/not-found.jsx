import Link from "next/link";
import PageHead from "@/components/PageHead";
import Related from "@/components/Related";

export const metadata = { title: { absolute: "Page not found | Planet Accounting Solutions" } }; // Next.js adds "noindex" by itself

export default function NotFound() {
  return (
    <main className="pg">
      <PageHead>
      <h1>We can’t find that page</h1>
      <p className="lead">It may have moved when we rebuilt the website. Try one of these, or <Link className="tl" href="/contact">contact us</Link>.</p>
      </PageHead><div className="w">
      <Related heading="Popular pages" items={[
        { href: "/", title: "Home", text: "Start here" },
        { href: "/services", title: "Tally services", text: "Implementation, customization, integration, support and more" },
        { href: "/products", title: "Products and prices", text: "TSS, cloud, WhatsApp, TallyDrive and add-ons" },
        { href: "/blog", title: "Tally guides", text: "Pricing, setup, migration and support" },
      ]} />
    </div></main>
  );
}
