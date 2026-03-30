"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, FileText } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { ADMISSION_STEPS } from "@/lib/utils";

export function Admission() {
  return (
    <section
      id="admission"
      className="section-padding"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:items-end mb-14">
          <div>
            <BlurFade delay={0}>
              <span className="gold-label">How to Join</span>
            </BlurFade>
            <BlurFade delay={0.08}>
              <h2
                className="font-display font-700"
                style={{ fontSize: "var(--text-2xl)", color: "var(--text-primary)" }}
              >
                Four steps to becoming part of our school.
              </h2>
            </BlurFade>
          </div>
          <BlurFade delay={0.12}>
            <div className="flex flex-wrap gap-3">
              <Link href="/admission" className="btn-gold">
                Apply Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact-us" className="btn-outline">
                Ask a Question
              </Link>
            </div>
          </BlurFade>
        </div>

        {/* Steps grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-px border rounded-[1.75rem] overflow-hidden"
          style={{ borderColor: "var(--border)", background: "var(--border)" }}
        >
          {ADMISSION_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="relative flex flex-col gap-4 px-7 py-8"
              style={{ background: "var(--bg)" }}
            >
              {/* Large decorative step number */}
              <span
                className="absolute top-5 right-6 font-display font-700 leading-none select-none pointer-events-none"
                style={{ fontSize: "5rem", color: "var(--surface)", lineHeight: 1 }}
              >
                {step.step}
              </span>

              {/* Content */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-display font-700 relative z-10"
                style={{
                  background: i === 0 || i === 2 ? "var(--cta-bg)" : "var(--gold-bg)",
                  color: i === 0 || i === 2 ? "#fff" : "var(--gold)",
                  border: i === 0 || i === 2 ? "none" : "1px solid var(--border-gold)",
                }}
              >
                {step.step}
              </div>

              <div className="relative z-10">
                <p
                  className="font-display font-700 text-[1.08rem] mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {step.title}
                </p>
                <p className="text-[0.92rem] leading-[1.75]" style={{ color: "var(--text-secondary)" }}>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Info strip */}
        <BlurFade delay={0.2}>
          <div
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div
              className="flex items-start gap-4 rounded-[1.25rem] border px-6 py-5"
              style={{ borderColor: "var(--border)", background: "var(--bg-light)" }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: "var(--gold-bg)", border: "1px solid var(--border-gold)" }}
              >
                <Clock className="w-4 h-4" style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <p className="font-display font-700 text-[0.98rem]" style={{ color: "var(--text-primary)" }}>
                  Office Hours
                </p>
                <p className="text-[0.9rem] mt-1 leading-[1.65]" style={{ color: "var(--text-secondary)" }}>
                  Monday to Friday · 8:30 AM – 2:30 PM
                </p>
              </div>
            </div>

            <div
              className="flex items-start gap-4 rounded-[1.25rem] border px-6 py-5"
              style={{ borderColor: "var(--border-gold)", background: "rgba(201,151,58,0.04)" }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: "var(--gold-bg)", border: "1px solid var(--border-gold)" }}
              >
                <FileText className="w-4 h-4" style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <p className="font-display font-700 text-[0.98rem]" style={{ color: "var(--text-primary)" }}>
                  Admission Forms
                </p>
                <p className="text-[0.9rem] mt-1 leading-[1.65]" style={{ color: "var(--text-secondary)" }}>
                  Available at the school office. Early submission is advised — forms are processed first-come, first-served.
                </p>
              </div>
            </div>
          </div>
        </BlurFade>

      </div>
    </section>
  );
}
