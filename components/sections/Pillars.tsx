"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { CAMPUS_IMAGE_URL, STUDENTS_IMAGE_URL } from "@/lib/utils";

const ROWS = [
  {
    id: "academics",
    label: "Academics",
    title: "Academic Excellence First",
    body: "Our NBSE-recognised curriculum pushes every student to think clearly, work rigorously, and achieve at the highest level. Strong board results are a reflection of the consistent, focused teaching our students receive every day.",
    image: STUDENTS_IMAGE_URL,
    alt: "Students engaged in class at CMHSS",
    imageLeft: false,
  },
  {
    id: "school-life",
    label: "School Life",
    title: "A Campus That Feels Like Home",
    body: "From morning assembly to after-school activities, school life at CMHSS is shaped by warmth, routine, and community. Students grow alongside peers who challenge and support them, forming bonds and habits that last a lifetime.",
    image: CAMPUS_IMAGE_URL,
    alt: "CMHSS campus view",
    imageLeft: true,
  },
  {
    id: "sports",
    label: "Sports & Activities",
    title: "Strength Beyond the Classroom",
    body: "Sports, cultural events, and co-curricular programmes build the resilience, teamwork, and leadership that no textbook can teach. Every student is encouraged to discover and develop their unique strengths outside the classroom.",
    image: STUDENTS_IMAGE_URL,
    alt: "Students in activities at CMHSS",
    imageLeft: false,
  },
];

export function Pillars() {
  return (
    <section
      id="pillars"
      className="section-padding"
      style={{ background: "var(--bg-light)" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <div>
            <BlurFade delay={0}>
              <span className="gold-label">What We Offer</span>
            </BlurFade>
            <BlurFade delay={0.08}>
              <h2
                className="font-display font-700"
                style={{ fontSize: "var(--text-2xl)", color: "var(--text-primary)" }}
              >
                Three pillars of school life.
              </h2>
            </BlurFade>
          </div>
          <BlurFade delay={0.12}>
            <Link href="/about" className="btn-outline text-sm shrink-0">
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </BlurFade>
        </div>

        {/* Alternating rows */}
        <div className="flex flex-col gap-6">
          {ROWS.map((row, i) => (
            <motion.div
              key={row.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[1.75rem] border ${
                row.imageLeft ? "lg:[&>*:first-child]:order-1 lg:[&>*:last-child]:order-2" : ""
              }`}
              style={{ borderColor: "var(--border)", background: "var(--bg)" }}
            >
              {/* Text side */}
              <div
                className={`flex flex-col justify-center gap-5 px-8 py-10 ${row.imageLeft ? "lg:order-2" : "lg:order-1"}`}
              >
                <div>
                  <span className="gold-label mb-1">{row.label}</span>
                  <h3
                    className="font-display font-700 leading-[1.1]"
                    style={{ fontSize: "var(--text-xl)", color: "var(--text-primary)" }}
                  >
                    {row.title}
                  </h3>
                </div>
                <p className="copy-body max-w-md">{row.body}</p>
                <span
                  className="inline-block w-8 h-[2px] rounded-full"
                  style={{ background: "var(--gold)" }}
                />
              </div>

              {/* Image side */}
              <div
                className={`relative h-[260px] lg:h-auto min-h-[280px] ${row.imageLeft ? "lg:order-1" : "lg:order-2"}`}
              >
                <Image
                  src={row.image}
                  alt={row.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Row number overlay */}
                <div className="absolute top-5 right-5">
                  <span
                    className="font-display font-700 text-[4rem] leading-none select-none"
                    style={{ color: "rgba(255,255,255,0.18)" }}
                  >
                    0{i + 1}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
