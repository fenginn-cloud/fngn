import type { Metadata } from "next";
import { Configurator } from "./Configurator";

export const metadata: Metadata = {
  title: "Pencere Fiyat Hesaplayıcı · Demo",
  description:
    "Müşterin ürünü, açılış tipini ve ölçüyü seçsin, fiyatı anında görsün. FNGN Dijital fiyat hesaplayıcı demosu.",
  alternates: { canonical: "/demo/pencere" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Pencere Fiyat Hesaplayıcı · FNGN Demo",
    description: "Formu sil, fiyat hesaplayıcı koy. Seç, fiyatı anında gör, talebi gönder.",
  },
};

export default function PencereDemoPage() {
  return <Configurator />;
}
