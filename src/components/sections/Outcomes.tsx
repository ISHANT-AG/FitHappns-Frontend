"use client";

import { outcomes } from "@/content/outcomes";
import { ArrowRight } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { trackOutcomeClick } from "@/lib/analytics";
import { SHOW_RESULT_EVENT } from "@/components/sections/Results";

/**
 * Section 02 "Dream outcomes" (Workshop Outcome-First brief, p.2).
 * 2 × 2 grid on desktop, stacked on mobile; outcome headlines dominate and each
 * card with a matching case links to it in the transformations carousel.
 */
export function Outcomes() {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="on-dark section-pad bg-surface-dark text-ink-inverse">
      <div className="container-page">
        <Reveal className="max-w-3xl max-md:mx-auto max-md:text-center">
          <p className="eyebrow text-accent-on-dark">Your transformation</p>
          <h2 id="outcomes-title" className="display mt-3 text-[2.25rem] sm:text-[3.5rem] lg:text-[4rem]">
            A better &lsquo;You&rsquo; awaits &ndash; <em className="accent-text text-accent-on-dark">live at your Best!</em>
          </h2>
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
          {outcomes.map((o, i) => (
            <RevealItem
              as="li"
              key={o.id}
              className="outcome-card group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line-dark bg-surface-dark-raised p-6 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent-on-dark/60 hover:shadow-[0_30px_60px_-30px_#e2475a55] sm:p-8 max-md:items-center max-md:text-center"
            >
              <p className="flex items-center gap-3 max-md:justify-center">
                <span className="accent-num text-[1.75rem] leading-none text-accent-on-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="eyebrow text-ink-inverse-muted">{o.label}</span>
              </p>
              <h3 className="mt-5 font-display text-[1.9rem] font-bold leading-[1.05] tracking-[-0.03em] text-balance sm:text-[2.4rem]">
                {o.title}
              </h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-inverse-muted">{o.body}</p>
              {o.resultId ? (
                <a
                  href={`#result-${o.resultId}`}
                  onClick={(e) => {
                    trackOutcomeClick(o.id);
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent(SHOW_RESULT_EVENT, { detail: o.resultId }));
                  }}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 self-start max-md:self-center pt-5 font-semibold text-ink-inverse underline decoration-accent-on-dark decoration-2 underline-offset-[6px] hover:decoration-ink-inverse"
                >
                  See the real result <ArrowRight className="size-4" />
                </a>
              ) : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
