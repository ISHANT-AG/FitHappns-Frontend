import type { ReactNode } from "react";
import { workshop } from "@/content/workshop";
import { Bowl, Dumbbell, Refresh, Target } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

const icons: ReactNode[] = [
  <Target key="a" className="size-5" />,
  <Refresh key="b" className="size-5" />,
  <Bowl key="c" className="size-5" />,
  <Dumbbell key="d" className="size-5" />,
];

/** Section 04 "The Last First Day" (client change list, Dec 2026). Follows the transformations. */
export function Mechanism() {
  const c = workshop.lastFirstDay;
  return (
    <section id="approach" aria-labelledby="approach-title" className="section-pad bg-surface">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] max-md:text-center">
            <p className="eyebrow text-accent">The FitHappns coaching approach</p>
            <h2 id="approach-title" className="display mt-3 text-[2.5rem] text-balance sm:text-[3.75rem]">
              The <em className="accent-text text-accent">Last First Day</em>
            </h2>
            <p className="mt-5 text-xl font-semibold leading-snug text-ink sm:text-2xl">{c.subtitle}</p>
            <div aria-hidden="true" className="draw-line mt-8 h-1 w-24 origin-left rounded-full bg-accent max-md:mx-auto" />
          </Reveal>

          <RevealGroup as="ol" className="grid gap-4">
            {c.points.map((p, i) => (
              <RevealItem
                as="li"
                key={p.lead}
                className="group relative flex items-start gap-5 overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface p-5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_24px_48px_-32px_#bf203466] sm:p-6 max-md:flex-col max-md:items-center max-md:gap-3 max-md:text-center"
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-accent-tint text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink-inverse">
                  {icons[i]}
                </span>
                <span>
                  <span className="accent-num block text-sm leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-2 block text-[1.0625rem] leading-relaxed text-ink-muted sm:text-lg">
                    <strong className="font-display font-bold text-ink">{p.lead}</strong> {p.text}
                  </span>
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal className="on-dark relative mt-10 overflow-hidden rounded-[var(--radius-lg)] bg-surface-dark p-7 text-ink-inverse sm:p-10 md:mt-14">
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-accent-on-dark" />
          <div aria-hidden="true" className="glow-orb pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/30 blur-3xl" />
          <p className="relative max-w-4xl font-display text-[1.5rem] font-bold leading-snug tracking-[-0.02em] text-balance sm:text-[2rem] max-md:text-center">
            {c.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
