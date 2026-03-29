"use client";
import Image from "next/image";
import { BlurFade } from "@/components/ui/blur-fade";
import { motion } from "framer-motion";
import { CAMPUS_IMAGE_URL, STUDENTS_IMAGE_URL } from "@/lib/utils";

const VALUES = [
  {
    title: "Our Philosophy",
    body: "At Christina Memorial School, our philosophy is to provide a balanced education that nurtures academic excellence, character, and personal growth so students become confident, responsible, and well-rounded individuals.",
  },
  {
    title: "Our Principle",
    body: "Our guiding principle is to foster an environment where students are encouraged to think critically, act responsibly, and develop the skills necessary to lead purposeful and meaningful lives.",
  },
  {
    title: "Key to Success",
    body: "The key to our success lies in our commitment to holistic education, where academic rigor, life skills, and ethical values come together to prepare students for success in both personal and professional spheres.",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding section-paper-soft">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <BlurFade delay={0}>
            <span className="gold-label">About Us</span>
          </BlurFade>
          <BlurFade delay={0.1}>
            <h2 className="font-display font-800 mb-3" style={{ fontSize: "var(--text-2xl)", color: "var(--text-primary)" }}>
              Christina Memorial School&apos;s Story
            </h2>
            <div className="gold-line" />
          </BlurFade>
          <BlurFade delay={0.15}>
            <p className="text-xs uppercase tracking-widest mb-6" style={{ color: "var(--text-muted)" }}>
              Know us better
            </p>
          </BlurFade>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-8 lg:gap-10 items-start">
          <div>
            <BlurFade delay={0.2}>
              <p className="copy-body mb-4">
                Christina Memorial School continues to grow as a learning community built on strong values, disciplined teaching, and care for every child. We believe education should shape both intellect and character.
              </p>
              <p className="copy-body mb-6">
                With a focus on academic strength, co-curricular development, and a supportive campus environment, the school works to help students discover their talents and grow with confidence.
              </p>
              <div className="rounded-2xl border px-5 py-4" style={{ borderColor: "var(--border)", background: "rgba(255,255,255,0.88)" }}>
                <p className="text-[1.02rem] italic leading-[1.85]" style={{ color: "var(--text-secondary)" }}>
                  &ldquo;At Christina Memorial School, we are committed to fostering confident, responsible, and ethically aware individuals prepared to create a positive impact in their communities.&rdquo;
                </p>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={0.1}>
            <div className="space-y-4 lg:pt-1">
              <div className="relative rounded-[2rem] overflow-hidden border h-[280px] sm:h-[320px] lg:h-[360px]" style={{ borderColor: "var(--border)" }}>
                <Image
                  src={STUDENTS_IMAGE_URL}
                  alt="Students of Christina Memorial School"
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(12,18,24,0.02) 35%, rgba(12,18,24,0.18) 100%)" }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div
                  className="rounded-2xl border px-5 py-5"
                  style={{ background: "rgba(255,255,255,0.88)", borderColor: "var(--border)" }}
                >
                  <p className="font-display font-800 text-3xl mb-1" style={{ color: "var(--gold)" }}>
                    1996
                  </p>
                  <p className="text-[0.95rem] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                    Year Founded
                  </p>
                </div>

                <div
                  className="rounded-2xl border px-5 py-5"
                  style={{ background: "rgba(255,255,255,0.88)", borderColor: "var(--border)" }}
                >
                  <p className="font-display font-800 text-3xl mb-1" style={{ color: "var(--gold)" }}>
                    700+
                  </p>
                  <p className="text-[0.95rem] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                    Students Enrolled
                  </p>
                </div>

                <div className="relative rounded-2xl overflow-hidden border min-h-[110px]" style={{ borderColor: "var(--border)" }}>
                  <Image
                    src={CAMPUS_IMAGE_URL}
                    alt="Christina Memorial School campus"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
        className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {VALUES.map((value) => (
          <motion.div
            key={value.title}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
            }}
            className="card-dark px-5 py-5"
          >
            <p className="font-display font-700 text-lg mb-2" style={{ color: "var(--gold)" }}>
              {value.title}
            </p>
            <p className="text-[1rem] leading-[1.8]" style={{ color: "var(--text-secondary)" }}>
              {value.body}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
