import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { Sectors } from "@/components/Sectors";
import { Products } from "@/components/Products";
import { Process } from "@/components/Process";
import { FAQ } from "@/components/FAQ";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/jsonld";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Marka ve grafik tasarım, dijital pazarlama, fotoğraf ve video prodüksiyon, web, mobil ve özel yazılım hizmetleri — FNGN Digital, Sakarya.",
  alternates: { canonical: "/hizmetler" },
  openGraph: {
    type: "website",
    url: `${site.url}/hizmetler`,
    title: `Hizmetler — ${site.brand}`,
    description:
      "Marka ve grafik tasarım, dijital pazarlama, fotoğraf ve video prodüksiyon, web, mobil ve özel yazılım hizmetleri.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <Navbar />
      <main id="main" className="pt-[72px]">
        <ServicesAccordion />
        <Sectors />
        <Products />
        <Process />
        <FAQ />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
