// Home page: the order of sections is defined here. Move or remove lines to change the layout.
import Hero from "@/components/Hero";
import { Stats, About, Products, Services, Testimonials, Addons, Areas, HomeFaqs } from "@/components/Sections";
import ChatSection from "@/components/ChatSection";
import QuoteSection from "@/components/QuoteSection";
import JsonLd from "@/components/JsonLd";
import { pageMeta, pageGraph } from "@/lib/seo";
import { homeFaqs } from "@/data/site";

const title = "Tally Partner in Mumbai & Navi Mumbai | Planet Accounting Solutions";
const description = "5 Star Tally partner in Airoli, Navi Mumbai. TallyPrime licences, implementation, customization, integration, cloud, AMC and support for businesses in Mumbai.";
export const metadata = pageMeta({ title, description, path: "/" });

export default function Home() {
  return (
    <main>
      <JsonLd graph={pageGraph({ path: "/", title, description, faqs: homeFaqs })} />
      <Hero />
      <Stats />
      <About />
      <Products />
      <Services />
      <ChatSection />
      <QuoteSection />
      <Testimonials />
      <Addons />
      <Areas />
      <HomeFaqs />
    </main>
  );
}
