"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GALLERY_IMAGES } from "@/lib/utils";

const ASPECT = [
  "aspect-[4/5.2]",
  "aspect-[4/3.2]",
  "aspect-[4/5.6]",
  "aspect-[4/3.4]",
  "aspect-[4/6]",
  "aspect-[4/3]",
];

export function Gallery() {
  return (
    <section
      id="gallery"
      className="section-padding"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="gold-label">Campus Life</span>
            <h2
              className="font-display font-700"
              style={{ fontSize: "var(--text-2xl)", color: "var(--text-primary)" }}
            >
              Life at CMHSS.
            </h2>
          </div>
          <Link href="/gallery" className="btn-outline text-sm shrink-0">
            View Full Gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Masonry */}
        <div className="relative overflow-hidden max-h-[26rem] md:max-h-[30rem] xl:max-h-[34rem]">
          <motion.div
            className="columns-2 gap-3 md:columns-3 xl:columns-4 [column-fill:_balance]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.065 } } }}
          >
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="mb-3 break-inside-avoid"
              >
                <a
                  href={img.full ?? img.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={img.alt}
                  className={`group relative block overflow-hidden rounded-[1.1rem] border ${ASPECT[i % ASPECT.length]}`}
                  style={{ borderColor: "var(--border)", background: "var(--surface)" }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw"
                  />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: "rgba(12,21,70,0.14)" }}
                  />
                </a>
              </motion.div>
            ))}
          </motion.div>

          {/* Fade out bottom */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 md:h-20"
            style={{ background: "linear-gradient(to top, var(--bg), transparent)" }}
          />
        </div>

      </div>
    </section>
  );
}
