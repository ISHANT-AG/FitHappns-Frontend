"use client";

import { outcomes, outcomesFootnote } from "@/content/outcomes";
import { ArrowRight } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { trackOutcomeClick } from "@/lib/analytics";

/**
 * Section 02 "Dream outcomes" (Workshop Outcome-First brief, p.2).
 * 2 × 2 grid on desktop, stacked on mobile; outcome headlines dominate and each
 * card links to its matching client evidence.
 */
export function Outcomes() {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="on-dark section-pad bg-surface-dark text-ink-inverse">
      <div className="container-page">
        <Reveal className="max-w-3xl max-md:mx-auto max-md:text-center">
          <p className="eyebrow text-accent-on-dark">Your transformation</p>
          <h2 id="outcomes-title" className="display mt-3 text-[2.25rem] sm:text-[3.5rem] lg:text-[4rem]">
            Four reasons <em className="serif-accent text-accent-on-dark">to want this.</em>
          </h2>
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
          {outcomes.map((o, i) => (
            <RevealItem
              as="li"
              key={o.id}
              className="flex flex-col rounded-[var(--radius-lg)] border border-line-dark bg-surface-dark-raised p-6 sm:p-8 max-md:items-center max-md:text-center"
            >
              <p className="flex items-center gap-3 max-md:justify-center">
                <span className="serif-num text-[1.75rem] leading-none text-accent-on-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="eyebrow text-ink-inverse-muted">{o.label}</span>
              </p>
              <h3 className="mt-5 font-display text-[1.9rem] font-bold leading-[1.05] tracking-[-0.03em] text-balance sm:text-[2.4rem]">
                {o.title}
                {o.footnote ? (
                  <sup className="ml-0.5 align-super text-[0.5em] text-accent-on-dark">
                    <a href="#outcomes-footnote" aria-label="See footnote">*</a>
                  </sup>
                ) : null}
              </h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-inverse-muted">{o.body}</p>
              {o.resultId ? (
                <a
                  href={`#result-${o.resultId}`}
                  onClick={() => trackOutcomeClick(o.id)}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 self-start max-md:self-center pt-5 font-semibold text-ink-inverse underline decoration-accent-on-dark decoration-2 underline-offset-[6px] hover:decoration-ink-inverse"
                >
                  See the real result <ArrowRight className="size-4" />
                </a>
              ) : (
                <p className="mt-auto pt-5 text-sm text-ink-inverse-muted">Verified maintenance case coming soon.</p>
              )}
            </RevealItem>
          ))}
        </RevealGroup>

        <p id="outcomes-footnote" className="mt-6 max-w-4xl max-md:text-center text-sm leading-relaxed text-ink-inverse-muted">
          <span className="text-accent-on-dark">*</span> {outcomesFootnote}
        </p>
      </div>
    </section>
  );
}
