"use client";
import { BlurFade } from "@/components/ui/blur-fade";
import { Play } from "lucide-react";

// TODO: Replace with the correct CMHSS video embed URL
// For YouTube: https://www.youtube.com/embed/VIDEO_ID
// For Facebook: use Facebook's oEmbed iframe
const VIDEO_URL = "";

export function SchoolVideos() {
  return (
    <section
      id="videos"
      className="section-padding"
      style={{ background: "var(--cta-bg)" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <BlurFade delay={0}>
              <span
                className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] mb-3"
                style={{ color: "rgba(201,151,58,0.80)" }}
              >
                School Videos
              </span>
            </BlurFade>
            <BlurFade delay={0.08}>
              <h2
                className="font-display font-700 text-white"
                style={{ fontSize: "var(--text-2xl)" }}
              >
                Stories from our campus.
              </h2>
            </BlurFade>
          </div>
          <BlurFade delay={0.12}>
            <a
              href="https://www.facebook.com/christinamemorialschool/videos"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-dark text-sm shrink-0"
            >
              Watch More
            </a>
          </BlurFade>
        </div>

        {/* Video embed */}
        <BlurFade delay={0.14}>
          <div
            className="relative w-full overflow-hidden rounded-[1.75rem]"
            style={{ aspectRatio: "16/9", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)" }}
          >
            {VIDEO_URL ? (
              <iframe
                className="absolute inset-0 w-full h-full"
                src={VIDEO_URL}
                style={{ border: "none" }}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                title="Christina Memorial Higher Secondary School"
              />
            ) : (
              /* Placeholder until correct video URL is provided */
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(201,151,58,0.18)", border: "1px solid rgba(201,151,58,0.35)" }}
                >
                  <Play className="w-7 h-7 ml-1" style={{ color: "var(--gold)" }} />
                </div>
                <p className="text-sm text-center px-6" style={{ color: "rgba(255,255,255,0.40)" }}>
                  Video coming soon — share the CMHSS YouTube or Facebook video link to embed here.
                </p>
              </div>
            )}
          </div>
        </BlurFade>

        {/* Caption */}
        <BlurFade delay={0.2}>
          <p className="mt-6 text-center text-[0.9rem]" style={{ color: "rgba(255,255,255,0.38)" }}>
            Explore highlights from school events, classroom moments, and student achievements.
          </p>
        </BlurFade>

      </div>
    </section>
  );
}
