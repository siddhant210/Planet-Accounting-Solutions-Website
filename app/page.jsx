// Home page: the order of sections is defined here. Move or remove lines to change the layout.
import Hero from "@/components/Hero";
import { Stats, About, Products, Services, Testimonials, Addons } from "@/components/Sections";
import ChatSection from "@/components/ChatSection";
import QuoteSection from "@/components/QuoteSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Products />
      <Services />
      <ChatSection />
      <QuoteSection />
      <Testimonials />
      <Addons />
    </>
  );
}
