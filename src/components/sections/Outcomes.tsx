"use client";

import { outcomes } from "@/content/outcomes";
import { ArrowRight, Info } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { trackOutcomeClick } from "@/lib/analytics";

export function Outcomes() {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="on-dark section-pad bg-surface-dark text-ink-inverse">
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-accent-on-dark">The outcomes</p>
            <h2 id="outcomes-title" className="display mt-3 text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">
              What would you like <em className="serif-accent">to change?</em>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-ink-inverse-muted lg:justify-self-end">
            Four goals, one starting point. The workshop teaches the strategy behind each of them; the results that
            follow depend on what you apply.
          </p>
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
          {outcomes.map((o, i) => (
            <RevealItem
              as="li"
              key={o.id}
              className="flex flex-col rounded-[var(--radius-lg)] border border-line-dark bg-surface-dark-raised p-6 sm:p-8"
            >
              <p className="flex items-center gap-3">
                <span className="serif-num text-[1.75rem] leading-none text-accent-on-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="eyebrow text-ink-inverse-muted">{o.label}</span>
              </p>
              <h3 className="mt-5 font-display text-[1.6rem] font-bold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[1.9rem]">
                {o.title}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-inverse-muted">{o.body}</p>
              {o.note ? (
                <p className="mt-4 flex gap-2.5 border-l-2 border-accent-on-dark pl-3 text-sm leading-relaxed text-ink-inverse-muted">
                  <Info className="mt-0.5 size-4 shrink-0 text-ink-inverse" />
                  <span>{o.note}</span>
                </p>
              ) : null}
              {o.resultId ? (
                <a
                  href={`#result-${o.resultId}`}
                  onClick={() => trackOutcomeClick(o.id)}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-5 font-semibold text-ink-inverse underline decoration-accent-on-dark decoration-2 underline-offset-[6px] hover:decoration-ink-inverse"
                >
                  See a real example <ArrowRight className="size-4" />
                </a>
              ) : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
