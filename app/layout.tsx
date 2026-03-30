import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ScrollProgressBar } from "@/components/shared/ScrollProgressBar";
import { PageLoader } from "@/components/shared/PageLoader";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Christina Memorial Higher Secondary School | Dimapur, Nagaland",
  description:
    "A premier co-educational institution in Dimapur, Nagaland offering quality education from Class I to XII — built on academic excellence, discipline, and holistic development.",
  keywords: [
    "Christina Memorial Higher Secondary School",
    "CMHSS Dimapur",
    "school Nagaland",
    "Dimapur school",
    "higher secondary school Nagaland",
    "admission Nagaland",
    "Aoyimti school",
  ],
  openGraph: {
    title: "Christina Memorial Higher Secondary School | Dimapur, Nagaland",
    description:
      "Quality education from Class I to XII in the heart of Dimapur, Nagaland. Academic excellence, discipline, and holistic student development since 1998.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <PageLoader />
        <ScrollProgressBar />
        {children}
      </body>
    </html>
  );
}
