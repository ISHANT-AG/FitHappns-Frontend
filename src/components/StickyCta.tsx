"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { workshop } from "@/content/workshop";
import { EASE_OUT } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import { useRegistration } from "@/components/registration/RegistrationProvider";

/**
 * Compact mobile-only CTA. Appears after the hero, hides when the workshop
 * offer or final CTA is on screen (redundant) and while the dialog is open.
 * Publishes its height to --sticky-cta-h so the footer is never covered.
 */
export function StickyCta() {
  const { schedule, isOpen } = useRegistration();
  const [heroGone, setHeroGone] = useState(false);
  const [ctaInView, setCtaInView] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const targets = ["workshop-cta", "final-cta"]
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => !!n);
    const visible = new Set<Element>();
    const heroObs = new IntersectionObserver(([entry]) => {
      setHeroGone(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    const ctaObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCtaInView(visible.size > 0);
    });
    if (hero) heroObs.observe(hero);
    targets.forEach((t) => ctaObs.observe(t));
    return () => {
      heroObs.disconnect();
      ctaObs.disconnect();
    };
  }, []);

  const show = heroGone && !ctaInView && !isOpen;

  useEffect(() => {
    const root = document.documentElement;
    const h = barRef.current?.offsetHeight ?? 72;
    root.style.setProperty("--sticky-cta-h", `${h}px`);
    return () => root.style.setProperty("--sticky-cta-h", "0px");
  }, []);

  const meta =
    schedule.state === "scheduled"
      ? `${schedule.shortDate} · ${schedule.timeLabel}`
      : `Free · ${workshop.durationMinutes} min · Date TBA`;

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="sticky"
          className="fixed inset-x-0 bottom-0 z-40 md:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
        >
          <div
            ref={barRef}
            className="on-dark flex items-center justify-between gap-3 border-t border-line-dark bg-surface-dark px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-ink-inverse"
          >
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-lg font-bold uppercase tracking-wide">{workshop.name}</p>
              <p className="truncate text-sm text-ink-inverse-muted">{meta}</p>
            </div>
            <RegisterButton location="sticky-mobile" variant="primary-on-dark" size="sm" labelKind="short" className="shrink-0" />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
