import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { MarqueeBanner } from "@/components/shared/Marquee";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { WhyCMHSS } from "@/components/sections/WhyCMHSS";
import { About } from "@/components/sections/About";
import { Pillars } from "@/components/sections/Pillars";
import { Admission } from "@/components/sections/Admission";
import { Gallery } from "@/components/sections/Gallery";
import { SchoolVideos } from "@/components/sections/SchoolVideos";
import { Contact } from "@/components/sections/Contact";
import { Newsletter } from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Cinematic full-bleed hero */}
        <Hero />

        {/* Dark stats band — visually continues the dark hero */}
        <Stats />

        {/* Thin scrolling marquee band */}
        <MarqueeBanner />

        {/* Why CMHSS — 4 feature cards */}
        <WhyCMHSS />

        {/* School story */}
        <About />

        {/* Three pillars — academics, school life, sports */}
        <Pillars />

        {/* Admission process */}
        <Admission />

        {/* Photo gallery */}
        <Gallery />

        {/* School videos */}
        <SchoolVideos />

        {/* Contact */}
        <Contact />

        {/* CTA band — replaces newsletter */}
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
