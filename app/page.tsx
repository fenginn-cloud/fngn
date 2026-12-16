import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { IntroVideo } from "@/components/IntroVideo";
import { ClientStrip } from "@/components/ClientStrip";
import { Manifesto } from "@/components/Manifesto";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { Products } from "@/components/Products";
import { WorksCarousel } from "@/components/WorksCarousel";
import { Testimonials } from "@/components/Testimonials";
import { Process } from "@/components/Process";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { portfolioSchema, faqSchema } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <JsonLd data={portfolioSchema()} />
      <JsonLd data={faqSchema()} />
      <Navbar />
      <main id="main">
        <Hero />
        <IntroVideo />
        <ClientStrip />
        <Manifesto />
        <ServicesAccordion />
        <Products joined />
        <WorksCarousel />
        <Testimonials />
        <Process />
        <FAQ />
        <Contact />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
