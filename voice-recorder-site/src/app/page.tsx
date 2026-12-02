import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { StickyBuyBar } from "@/components/StickyBuyBar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { AIDemo } from "@/components/sections/AIDemo";
import { Modes } from "@/components/sections/Modes";
import { Testimonials } from "@/components/sections/Testimonials";
import { Comparison } from "@/components/sections/Comparison";
import { TechDiagram } from "@/components/sections/TechDiagram";
import { Pricing } from "@/components/sections/Pricing";
import { OrderInquiry } from "@/components/sections/OrderInquiry";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <Features />
        <AIDemo />
        <Modes />
        <TechDiagram />
        <Testimonials />
        <Comparison />
        <Pricing />
        <OrderInquiry />
        <BlogTeaser />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyBuyBar />
    </>
  );
}
