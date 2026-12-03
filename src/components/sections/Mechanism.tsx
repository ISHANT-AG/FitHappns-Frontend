import type { ReactNode } from "react";
import { workshop } from "@/content/workshop";
import { Bowl, Dumbbell, Info, Pulse, Refresh, Shield, Target } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

const stepIcons: ReactNode[] = [
  <Target key="a" className="size-5" />,
  <Bowl key="b" className="size-5" />,
  <Dumbbell key="c" className="size-5" />,
  <Pulse key="d" className="size-5" />,
  <Refresh key="e" className="size-5" />,
  <Shield key="f" className="size-5" />,
];

/**
 * Section 04 "Mechanism" (Workshop Outcome-First brief, p.4). Follows the proof.
 * Labelled as the FitHappns coaching approach behind the examples; registration
 * alone does not include personalised coaching.
 */
export function Mechanism() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section-pad bg-surface">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] max-md:text-center">
            <p className="eyebrow text-accent">The FitHappns coaching approach</p>
            <h2 id="approach-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.25rem]">
              Your life doesn&rsquo;t need to fit into <em className="serif-accent text-accent">a fitness plan.</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">{workshop.mechanismBody}</p>
            <p className="mt-6 flex gap-3 rounded-[var(--radius-md)] border border-line-strong bg-surface-alt p-4 text-[0.95rem] leading-relaxed text-ink max-md:flex-col max-md:items-center">
              <Info className="mt-0.5 size-5 shrink-0 text-accent" />
              <span>
                This is the coaching approach behind the results above. Workshop registration alone does not include
                personalised coaching.
              </span>
            </p>
          </Reveal>

          <div>
            <p className="font-display text-xl font-bold tracking-[-0.01em] text-ink max-md:text-center">Six steps, one outcome</p>
            <RevealGroup as="ol" className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2">
              {workshop.mechanismSteps.map((s, i) => (
                <RevealItem as="li" key={s} className="flex items-start gap-4 bg-surface p-5 sm:p-6 max-md:flex-col max-md:items-center max-md:gap-3 max-md:text-center">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-accent-tint text-accent">
                    {stepIcons[i]}
                  </span>
                  <span>
                    <span className="serif-num block text-lg leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mt-1.5 block font-display text-[1.15rem] font-bold leading-snug tracking-[-0.01em] text-ink">
                      {s}
                    </span>
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
