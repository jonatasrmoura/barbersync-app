import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { UnitsSection } from "@/components/UnitsSection";
import { Experience } from "@/components/Experience";
import { ServicesSection } from "@/components/ServicesSection";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { AboutUs } from "../components/AboutUs";

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <Hero />

        <UnitsSection />

        <Experience />

        <AboutUs />

        <ServicesSection />

        <Testimonials />

        <ContactSection />
        <CTA />
      </main>

      <Footer />
    </>
  );
}
