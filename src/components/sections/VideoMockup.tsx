"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { coach } from "@/content/site";
import { workshop } from "@/content/workshop";
import { Close, Play } from "@/components/icons";
import { EASE_OUT } from "@/components/motion";

/**
 * DESIGN MOCKUP of the founder invitation video (handover PDF, section 05).
 * No video file exists yet. Replace this component's inner frame with a
 * 16:9 click-to-play <video> (poster + captions, no autoplay audio) once the
 * approved video is delivered, and fire video_start / video_complete then.
 * Brief (pp.4–5): 60–90 s, captions, 16:9 thumbnail, click-to-play, lazy-loaded,
 * ending with a workshop invitation. The opening line below is the script's first line.
 */
export function VideoMockup({
  tone = "dark",
  priority = false,
  showCaption = true,
}: {
  tone?: "dark" | "light";
  priority?: boolean;
  showCaption?: boolean;
}) {
  const [tapped, setTapped] = useState(false);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] bg-black ring-1 ring-white/10">
        <Image
          src="/images/kshitij-roy-gym.webp"
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 600px, 92vw"
          className="object-cover object-[50%_0%] opacity-70"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />

        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3">
          <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-inverse">
            Video mockup
          </span>
          <span aria-hidden="true" className="rounded border border-white/50 px-1.5 py-0.5 text-[11px] font-bold leading-none text-white">
            CC
          </span>
        </div>

        <button
          type="button"
          onClick={() => setTapped(true)}
          aria-label="Play invitation video (mockup — video not yet available)"
          className="group absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-accent-on-dark text-white shadow-2xl ring-8 ring-white/15 transition-transform hover:scale-105 sm:size-24"
        >
          <Play className="ml-1 size-7 sm:size-10" />
        </button>

        <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5">
          <p className="hidden max-w-lg text-[0.95rem] font-semibold leading-snug text-white sm:block lg:text-base">
            &ldquo;{workshop.videoOpening.split(". ")[0]}.&rdquo;
          </p>
          <div aria-hidden="true" className="mt-3 flex items-center gap-3 text-xs text-white/80">
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
              <span className="block h-full w-0 bg-accent-on-dark" />
            </span>
            <span>0:00</span>
          </div>
        </div>

        <AnimatePresence>
          {tapped ? (
            <motion.div
              key="notice"
              role="status"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 p-6 text-center"
            >
              <p className="font-display text-2xl font-bold text-white">Video coming soon</p>
              <p className="max-w-sm text-sm leading-relaxed text-white/75">
                This is a design mockup. {coach.name}&rsquo;s invitation video will play here once it is recorded.
              </p>
              <button
                type="button"
                onClick={() => setTapped(false)}
                className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/40 px-4 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Close className="size-4" /> Close
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      {showCaption ? (
      <p className={`mt-3 text-sm ${tone === "dark" ? "text-ink-inverse-muted" : "text-ink-muted"}`}>
        A short invitation from {coach.name} to the live FitHappns workshop (60–90 seconds, with captions).
      </p>
      ) : null}
    </div>
  );
}
