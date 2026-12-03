"use client";

import { useEffect, useRef } from "react";
import { resultsContext, resultsDisclaimer, transformations, type Transformation } from "@/content/proof";
import { Info } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { trackProofView } from "@/lib/analytics";

/**
 * Case layout (brief p.3): result in large type → actual before/after photos
 * and labs → context → outcome. Every figure on the owner's deck slide is shown,
 * and photos are shown whole, never cropped.
 */
function ResultCase({ t, flip }: { t: Transformation; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);

  // proof_view (case views): once per case, when at least 40% of it has been on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trackProofView(t.id);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [t.id]);

  return (
    <article
      ref={ref}
      id={`result-${t.id}`}
      aria-labelledby={`result-${t.id}-title`}
      className="scroll-mt-24 overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface"
    >
      <div className="grid lg:grid-cols-2">
        {/* Photos, whole and uncropped */}
        <div
          className={`flex items-center justify-center bg-surface-alt p-4 sm:p-6 lg:p-8 ${flip ? "lg:order-2" : ""}`}
        >
          <BeforeAfter t={t} maxHeight={440} />
        </div>

        {/* Full case details */}
        <div className="flex flex-col p-5 sm:p-8 lg:p-10 max-md:text-center">
          <p className="eyebrow flex items-center gap-3 text-accent max-md:justify-center">
            <span className="serif-num text-2xl normal-case tracking-normal">{t.num}</span>
            {t.outcome}
          </p>
          <h3
            id={`result-${t.id}-title`}
            className="mt-3 font-display text-[2rem] font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
          >
            {t.result}
          </h3>
          <p className="mt-4 text-lg font-semibold leading-tight text-ink">
            {t.name}
            <span className="block text-[0.95rem] font-normal text-ink-muted">{t.role}</span>
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 rounded-[var(--radius-md)] bg-surface-accent-tint p-5 sm:p-6">
            {t.metrics.map((m) => (
              <div key={m.label} className="min-w-0">
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">{m.label}</dt>
                <dd className="mt-1 whitespace-nowrap font-display text-[1.25rem] font-bold leading-none tracking-[-0.02em] text-ink min-[400px]:text-[1.45rem] sm:text-[1.9rem]">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-xl leading-snug text-ink">
            <em className="serif-accent text-[1.15em]">{t.headline}</em>
          </p>
          <p className="mt-auto pt-5 text-sm leading-snug text-ink-muted">{t.note}</p>
        </div>
      </div>
    </article>
  );
}

/** Section 03 "Belief" (brief p.3): real client evidence matched to the outcome cards. */
export function Results() {
  return (
    <section id="results" aria-labelledby="results-title" className="section-pad bg-surface-alt">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent">Real FitHappns clients</p>
          <h2 id="results-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.5rem]">
            Real people. <em className="serif-accent text-accent">Real transformations.</em>
          </h2>
          <p className="mx-auto mt-5 flex max-w-2xl items-start justify-center gap-2 text-[0.95rem] leading-relaxed text-ink-muted">
            <Info className="mt-0.5 size-5 shrink-0 text-accent" />
            <span>
              <strong className="font-semibold text-ink">{resultsDisclaimer}</strong> {resultsContext}
            </span>
          </p>
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-6 md:mt-14 lg:gap-8">
          {transformations.map((t, i) => (
            <RevealItem as="li" key={t.id}>
              <ResultCase t={t} flip={i % 2 === 1} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <RegisterButton location="results" size="lg" />
          <p className="text-sm text-ink-muted">{resultsDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
