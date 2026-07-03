import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { LogoCloud } from "@/components/sections/LogoCloud";
import { Statement } from "@/components/sections/Statement";
import { Features } from "@/components/sections/Features";
import { Highlights } from "@/components/sections/Highlights";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Statement />
        <Features />
        <Highlights />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
