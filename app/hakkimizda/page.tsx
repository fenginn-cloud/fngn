import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Manifesto } from "@/components/Manifesto";
import { ClientStrip } from "@/components/ClientStrip";
import { Testimonials } from "@/components/Testimonials";
import { CtaBanner } from "@/components/CtaBanner";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "FNGN Digital; markalar, gayrimenkul projeleri ve modern işletmeler için çalışan Sakarya merkezli dijital reklam ve tasarım ajansı.",
  alternates: { canonical: "/hakkimizda" },
  openGraph: {
    type: "website",
    url: `${site.url}/hakkimizda`,
    title: `Hakkımızda — ${site.brand}`,
    description:
      "Sakarya merkezli dijital reklam ve tasarım ajansı FNGN Digital hakkında.",
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="pt-[72px]">
        <Manifesto />
        <ClientStrip />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
