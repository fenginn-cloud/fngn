import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SelectedWorks } from "@/components/SelectedWorks";
import { CtaBanner } from "@/components/CtaBanner";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "İşlerimiz",
  description:
    "FNGN Digital'in marka kimliği, web tasarım, UI/UX, sosyal medya ve gayrimenkul pazarlama çalışmaları.",
  alternates: { canonical: "/isler" },
  openGraph: {
    type: "website",
    url: `${site.url}/isler`,
    title: `İşlerimiz — ${site.brand}`,
    description:
      "Marka kimliği, web tasarım, UI/UX, sosyal medya ve gayrimenkul pazarlama çalışmaları.",
  },
};

export default function WorksPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <SelectedWorks />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
