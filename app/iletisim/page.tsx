import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Projeniz için FNGN Digital ile iletişime geçin: form, e-posta, telefon veya WhatsApp.",
  alternates: { canonical: "/iletisim" },
  openGraph: {
    type: "website",
    url: `${site.url}/iletisim`,
    title: `İletişim — ${site.brand}`,
    description: "Projeniz için FNGN Digital ile iletişime geçin.",
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="pt-[72px]">
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
