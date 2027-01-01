import PageHead from "@/components/PageHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactRow from "@/components/ContactRow";
import Related from "@/components/Related";
import JsonLd from "@/components/JsonLd";
import { ProductGrid } from "@/components/Sections";
import { addons } from "@/data/products";
import { servicePages } from "@/data/services";
import { pageMeta, pageGraph } from "@/lib/seo";

const title = "TallyPrime Products, Prices & Add-ons | Planet";
const description = "TSS, TallyPrime Cloud Access, WhatsApp, TallyPrime Server, TallyDrive, Docs by Ira and 2FA, with prices, plus Transport and Housing Society add-ons.";
export const metadata = pageMeta({ title, description, path: "/products" });
const trail = [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }];

export default function Products() {
  const licence = servicePages.find((p) => p.slug === "tallyprime-licence");
  return (
    <main className="pg">
      <JsonLd graph={pageGraph({ path: "/products", title, description, trail, pageType: "CollectionPage" })} />
      <PageHead>
      <Breadcrumbs trail={trail} />
      <h1>TallyPrime Products and Add-ons</h1>
      <p className="lead">Subscriptions, cloud, backup, AI entry and security for TallyPrime. Open any product for features, prices and answers to common questions.</p>
      <ContactRow topic="TallyPrime products" />
      </PageHead>
      <div className="w">
      <h2>Products and subscriptions</h2>
      <ProductGrid />
      <Related heading="Licences and ready add-ons" items={[licence, ...addons].map((p) => ({ href: `/${p.slug}`, title: p.title, text: p.summary }))} />
    </div></main>
  );
}
