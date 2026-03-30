"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { LOGO_URL } from "@/lib/utils";

export function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("cmhss-loaded")) {
      setDone(true);
      return;
    }
    const start = performance.now();
    const duration = 1800;
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (now - start < duration) requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("cmhss-loaded", "1");
        }, 280);
    };
    requestAnimationFrame(tick);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
          style={{ background: "var(--cta-bg)" }}
          exit={{ y: "-100%", transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}
        >
          {/* Amber progress bar at top */}
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "rgba(247,242,232,0.12)" }}>
            <div
              className="h-full transition-all duration-100"
              style={{ width: `${progress}%`, background: "var(--gold)" }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-7"
          >
            <div
              className="relative w-28 h-28 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.92)", padding: "10px" }}
            >
              <Image src={LOGO_URL} alt="Christina Memorial Higher Secondary School" fill className="object-contain p-2.5" />
            </div>

            <div className="text-center">
              <p
                className="font-display font-700 text-2xl tracking-wide"
                style={{ color: "var(--cta-text)", letterSpacing: "0.01em" }}
              >
                Christina Memorial
              </p>
              <p
                className="font-display italic text-base mt-0.5"
                style={{ color: "rgba(247,242,232,0.65)" }}
              >
                Higher Secondary School
              </p>
            </div>

            <div className="w-44 mt-1">
              <div className="h-px rounded-full overflow-hidden" style={{ background: "rgba(247,242,232,0.14)" }}>
                <div
                  className="h-full transition-all duration-100"
                  style={{ width: `${progress}%`, background: "var(--gold)" }}
                />
              </div>
              <p
                className="text-center text-xs mt-2 tabular-nums tracking-widest"
                style={{ color: "rgba(247,242,232,0.45)" }}
              >
                {progress}%
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-10 text-xs tracking-[0.22em] uppercase"
            style={{ color: "rgba(247,242,232,0.35)" }}
          >
            Aoyimti · Dimapur · Nagaland
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
