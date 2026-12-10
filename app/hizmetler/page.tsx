import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { Process } from "@/components/Process";
import { FAQ } from "@/components/FAQ";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/jsonld";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Web tasarım, marka kimliği, sosyal medya, UI/UX ve dijital pazarlama hizmetleri — FNGN Digital, Sakarya.",
  alternates: { canonical: "/hizmetler" },
  openGraph: {
    type: "website",
    url: `${site.url}/hizmetler`,
    title: `Hizmetler — ${site.brand}`,
    description:
      "Web tasarım, marka kimliği, sosyal medya, UI/UX ve dijital pazarlama hizmetleri.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <Navbar />
      <main id="main" className="pt-[72px]">
        <ServicesAccordion />
        <Process />
        <FAQ />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
