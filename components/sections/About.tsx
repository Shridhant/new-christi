"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";
import { CAMPUS_IMAGE_URL, STUDENTS_IMAGE_URL } from "@/lib/utils";

const PILLARS = [
  {
    label: "01",
    title: "Our Philosophy",
    body: "A balanced education that nurtures academic excellence, character, and personal growth so every student becomes a confident, responsible individual.",
  },
  {
    label: "02",
    title: "Our Principle",
    body: "Foster critical thinking, responsible action, and purposeful living — preparing students not just for exams but for life.",
  },
  {
    label: "03",
    title: "Key to Success",
    body: "Academic rigour, life skills, and ethical values working together under one roof, from Class I all the way through Class XII.",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto">

        {/* ── Top: editorial header ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16 mb-14 lg:items-end">
          <BlurFade delay={0}>
            <span className="gold-label">Our Story</span>
            <h2
              className="font-display font-700 leading-[1.0]"
              style={{ fontSize: "var(--text-2xl)", color: "var(--text-primary)" }}
            >
              Building more than students — building people.
            </h2>
          </BlurFade>
          <BlurFade delay={0.1}>
            <p className="copy-body lg:max-w-prose">
              Christina Memorial Higher Secondary School has grown steadily since 1998 into a
              trusted learning community in Aoyimti, Dimapur. Strong values, disciplined teaching,
              and genuine care for every child sit at the heart of everything we do.
            </p>
          </BlurFade>
        </div>

        {/* ── Middle: image + quote ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-8 items-stretch mb-6">

          {/* Image stack */}
          <BlurFade delay={0.1}>
            <div className="relative h-[320px] sm:h-[400px] lg:h-full min-h-[340px]">
              <div className="relative h-full overflow-hidden rounded-[1.75rem] border" style={{ borderColor: "var(--border)" }}>
                <Image
                  src={STUDENTS_IMAGE_URL}
                  alt="Students of Christina Memorial Higher Secondary School"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 44vw"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(12,21,70,0.55) 100%)" }} />
              </div>
              {/* Floating badge */}
              <div
                className="absolute bottom-5 left-5 rounded-[1.1rem] px-5 py-4"
                style={{ background: "rgba(255,255,255,0.96)", backdropFilter: "blur(12px)", boxShadow: "var(--shadow-card)" }}
              >
                <p className="font-display font-700 text-3xl leading-none" style={{ color: "var(--cta-bg)" }}>
                  1998
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] mt-1" style={{ color: "var(--text-muted)" }}>
                  Est. · Aoyimti, Dimapur
                </p>
              </div>
            </div>
          </BlurFade>

          {/* Right: quote + second image */}
          <div className="flex flex-col gap-6">
            <BlurFade delay={0.15}>
              <div
                className="rounded-[1.75rem] border p-7 flex-1"
                style={{ borderColor: "var(--border-gold)", background: "rgba(201,151,58,0.04)" }}
              >
                <p
                  className="font-display text-[1.22rem] italic leading-[1.75]"
                  style={{ color: "var(--text-primary)" }}
                >
                  &ldquo;We are committed to fostering confident, responsible, and ethically aware
                  individuals prepared to create a positive impact in their communities.&rdquo;
                </p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--gold)" }}>
                  — School Mission
                </p>
              </div>
            </BlurFade>

            <BlurFade delay={0.2}>
              <div className="relative h-[200px] sm:h-[230px] overflow-hidden rounded-[1.75rem] border" style={{ borderColor: "var(--border)" }}>
                <Image
                  src={CAMPUS_IMAGE_URL}
                  alt="Christina Memorial Higher Secondary School campus"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(12,21,70,0.38) 100%)" }} />
                <div className="absolute bottom-4 left-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">Co-educational · English Medium</p>
                  <p className="text-white font-display font-700 text-base mt-0.5">State Board · Class I – XII</p>
                </div>
              </div>
            </BlurFade>
          </div>
        </div>

        {/* ── Bottom: numbered principles ── */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          className="grid grid-cols-1 md:grid-cols-3 gap-px border rounded-[1.5rem] overflow-hidden"
          style={{ borderColor: "var(--border)", background: "var(--border)" }}
        >
          {PILLARS.map((p) => (
            <motion.div
              key={p.label}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }}
              className="flex flex-col gap-3 px-6 py-7"
              style={{ background: "var(--bg)" }}
            >
              <span className="font-display font-700 text-[2rem] leading-none" style={{ color: "var(--surface)" }}>
                {p.label}
              </span>
              <p className="font-display font-700 text-[1.05rem]" style={{ color: "var(--text-primary)" }}>
                {p.title}
              </p>
              <p className="text-[0.92rem] leading-[1.72]" style={{ color: "var(--text-secondary)" }}>
                {p.body}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
