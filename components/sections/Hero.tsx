"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CAMPUS_IMAGE_URL } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const STRIP = [
  { value: "449+", label: "Students" },
  { value: "13+",  label: "Faculty" },
  { value: "Class I – XII", label: "Full Schooling" },
  { value: "Est. 1998", label: "Founded" },
];

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">

      {/* ── Background image + overlay ── */}
      <div className="absolute inset-0">
        <Image
          src={CAMPUS_IMAGE_URL}
          alt="Christina Memorial Higher Secondary School campus, Aoyimti, Dimapur"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Natural dark — nearly clear at top, deep at bottom where text sits */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(4,6,18,0.08) 0%, rgba(4,6,18,0.22) 35%, rgba(4,8,24,0.72) 68%, rgba(4,8,24,0.96) 100%)",
          }}
        />
        {/* Soft left-side vignette to ground the text column */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(4,6,18,0.30) 0%, transparent 55%)",
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="section-x relative mx-auto w-full max-w-7xl pb-16 pt-36 md:pb-20 md:pt-44">

        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5"
          style={{ borderColor: "rgba(201,151,58,0.40)", background: "rgba(201,151,58,0.10)" }}
        >
          <MapPin className="h-3.5 w-3.5 flex-shrink-0" style={{ color: "var(--gold)" }} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--gold)" }}>
            Aoyimti · Dimapur · Nagaland
          </span>
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="mb-5 text-[11px] font-semibold uppercase tracking-[0.26em]"
          style={{ color: "rgba(255,255,255,0.40)" }}
        >
          Christina Memorial Higher Secondary School
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
          className="font-display font-700 leading-[0.93] text-white"
          style={{ fontSize: "clamp(3rem, 8.5vw, 6.2rem)" }}
        >
          Where Every Child
          <br />
          <span style={{ color: "var(--gold)" }}>Finds Their</span>
          <br />
          Purpose.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
          className="mt-7 max-w-lg text-base leading-[1.8] md:text-lg"
          style={{ color: "rgba(255,255,255,0.62)" }}
        >
          Quality co-educational schooling from Class&nbsp;I to XII — built on academic
          excellence, discipline, and character formation.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34, ease: EASE }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <Link href="/admission" className="btn-gold">
            Apply for Admission <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/about" className="btn-outline-dark">
            Explore Our School
          </Link>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.46, ease: EASE }}
          className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-4"
          style={{ borderColor: "rgba(255,255,255,0.10)" }}
        >
          {STRIP.map((s) => (
            <div key={s.label}>
              <p
                className="font-display font-700 leading-none text-white"
                style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)" }}
              >
                {s.value}
              </p>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em]" style={{ color: "rgba(255,255,255,0.38)" }}>
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
