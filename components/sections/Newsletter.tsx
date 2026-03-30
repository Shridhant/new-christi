"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

export function CTABand() {
  return (
    <section
      className="section-x py-20 md:py-24"
      style={{ background: "var(--cta-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:items-center">

          {/* Left — text */}
          <div>
            <BlurFade delay={0}>
              <span
                className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] mb-5"
                style={{ color: "rgba(201,151,58,0.80)" }}
              >
                Admissions Open · 2025 – 26
              </span>
            </BlurFade>
            <BlurFade delay={0.08}>
              <h2
                className="font-display font-700 text-white"
                style={{ fontSize: "var(--text-2xl)", lineHeight: 1.08, maxWidth: "18ch" }}
              >
                Ready to Join Our School Family?
              </h2>
            </BlurFade>
            <BlurFade delay={0.16}>
              <p
                className="mt-5 text-base leading-[1.8] max-w-md"
                style={{ color: "rgba(247,242,232,0.55)" }}
              >
                Seats are limited — secure your child&apos;s future today. Contact our admissions
                team or start your application now.
              </p>
            </BlurFade>
            <BlurFade delay={0.22}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/admission" className="btn-accent">
                  Apply for Admission <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact-us" className="btn-outline-dark">
                  Contact Admissions
                </Link>
              </div>
            </BlurFade>
          </div>

          {/* Right — contact card */}
          <BlurFade delay={0.18}>
            <div
              className="rounded-[1.5rem] p-6 flex flex-col gap-4 min-w-[240px]"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}
            >
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "rgba(201,151,58,0.70)" }}
              >
                Talk to us directly
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "rgba(201,151,58,0.14)", border: "1px solid rgba(201,151,58,0.28)" }}
                >
                  <Phone className="h-4 w-4" style={{ color: "var(--gold)" }} />
                </div>
                <a
                  href="tel:+919436211550"
                  className="font-display font-700 text-white transition-colors hover:text-[var(--gold)]"
                  style={{ fontSize: "1.1rem" }}
                >
                  +91 9436211550
                </a>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(247,242,232,0.38)" }}>
                Mon – Fri · 8:30 AM to 2:30 PM
                <br />
                Aoyimti, Dimapur – 797115
              </p>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

// Keep named export alias so existing import still works
export { CTABand as Newsletter };
