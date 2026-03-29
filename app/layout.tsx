import type { Metadata } from "next";
import "./globals.css";
import { ScrollProgressBar } from "@/components/shared/ScrollProgressBar";
import { PageLoader } from "@/components/shared/PageLoader";

export const metadata: Metadata = {
  title: "Christina Memorial School | Empowering Future Leaders",
  description:
    "A premier school in Nagaland focused on holistic learning, academic growth, and confident future leaders.",
  keywords: ["Christina Memorial School", "school Nagaland", "Dimapur school", "NBSE school", "admission Nagaland"],
  openGraph: {
    title: "Christina Memorial School | Empowering Future Leaders",
    description: "A vibrant school community focused on academic excellence and holistic growth.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PageLoader />
        <ScrollProgressBar />
        {children}
      </body>
    </html>
  );
}
