"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, Star, Trophy } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

const FEATURES = [
  {
    icon: BookOpen,
    title: "Academic Excellence",
    body: "NBSE-recognised curriculum with a strong track record in board examinations — students consistently achieve top scores in HSLC and HSSLC.",
    gold: false,
  },
  {
    icon: Users,
    title: "Personal Attention",
    body: "A ~27:1 student-teacher ratio ensures every student receives focused guidance, mentorship, and individual support throughout their journey.",
    gold: true,
  },
  {
    icon: Star,
    title: "Holistic Development",
    body: "Sports, co-curricular activities, and character formation sit alongside academics — shaping well-rounded, confident individuals ready for life.",
    gold: false,
  },
  {
    icon: Trophy,
    title: "Class I to XII",
    body: "One institution, one community, one continuous journey of growth. From early primary all the way through higher secondary under one roof.",
    gold: true,
  },
];

const card = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] } },
};

export function WhyCMHSS() {
  return (
    <section className="section-padding section-paper-soft">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="max-w-2xl mb-12">
          <BlurFade delay={0}>
            <span className="gold-label">Why CMHSS</span>
          </BlurFade>
          <BlurFade delay={0.08}>
            <h2
              className="font-display font-700"
              style={{ fontSize: "var(--text-2xl)", color: "var(--text-primary)" }}
            >
              Why Families Choose Christina Memorial
            </h2>
            <div className="gold-line mt-3" />
          </BlurFade>
          <BlurFade delay={0.14}>
            <p className="copy-body mt-1">
              A trusted institution in Dimapur for over two decades — known for academic rigour,
              disciplined learning, and genuine care for every student.
            </p>
          </BlurFade>
        </div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                variants={card}
                className="card-dark flex flex-col gap-5 rounded-[1.4rem] p-6"
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    background: f.gold ? "var(--gold-bg)" : "rgba(30,48,140,0.07)",
                    border: `1px solid ${f.gold ? "var(--border-gold)" : "var(--border)"}`,
                  }}
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: f.gold ? "var(--gold)" : "var(--cta-bg)" }}
                  />
                </div>
                <div>
                  <p
                    className="font-display font-700 text-[1.05rem] mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {f.title}
                  </p>
                  <p className="text-[0.93rem] leading-[1.72]" style={{ color: "var(--text-secondary)" }}>
                    {f.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
