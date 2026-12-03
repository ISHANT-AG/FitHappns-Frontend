import Image from "next/image";
import { coach } from "@/content/site";
import { Check } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

/** Section 05: founder profile (the invitation video mockup now sits in the hero). */
export function Coach() {
  return (
    <section id="coach" aria-labelledby="coach-title" className="on-dark section-pad bg-surface-dark text-ink-inverse">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-accent-on-dark">Your coach</p>
          <h2 id="coach-title" className="display mt-3 text-[2.6rem] text-balance sm:text-6xl">
            Learn from a coach who understands <em className="serif-accent text-accent-on-dark">real life.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 md:mt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            {/* Light plate; the portrait's white background multiplies into it */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-surface-sunk">
              <div aria-hidden="true" className="absolute inset-y-0 left-0 z-[1] w-2 bg-accent-on-dark" />
              <Image
                src="/images/kshitij-roy-portrait.webp"
                alt={`${coach.name}, founder and head coach of FitHappns`}
                fill
                sizes="(min-width: 1024px) 45vw, (min-width: 640px) 28rem, 92vw"
                className="object-contain object-bottom mix-blend-multiply"
              />
            </div>
            <div aria-hidden="true" className="absolute -bottom-3 -right-3 h-24 w-24 rounded-br-[var(--radius-lg)] border-b-4 border-r-4 border-accent-on-dark" />
          </Reveal>

          <div>
            <Reveal>
              <p className="font-display text-3xl font-bold tracking-[-0.02em]">{coach.name}</p>
              <p className="mt-1 text-[0.95rem] font-semibold uppercase tracking-[0.12em] text-ink-inverse-muted">
                {coach.role}
              </p>
              <p className="mt-6 text-xl leading-relaxed text-ink-inverse">{coach.summary}</p>
              <p className="mt-4 text-lg leading-relaxed text-ink-inverse-muted">{coach.background}</p>
            </Reveal>

            <RevealGroup as="div" className="mt-8 grid grid-cols-2 border-y border-line-dark">
              <RevealItem className="py-5 pr-4">
                <p className="font-display text-5xl font-extrabold leading-none text-accent-on-dark">{coach.experience}</p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-ink-inverse-muted">Of coaching</p>
              </RevealItem>
              <RevealItem className="border-l border-line-dark py-5 pl-6">
                <p className="font-display text-5xl font-extrabold leading-none text-ink-inverse">{coach.clientsCoached}</p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-ink-inverse-muted">
                  Clients worldwide
                </p>
              </RevealItem>
            </RevealGroup>

            <Reveal>
              <ul aria-label="Credentials" className="mt-6 space-y-2.5">
                {coach.credentials.map((c) => (
                  <li key={c} className="flex gap-2.5 text-ink-inverse-muted">
                    <Check className="mt-0.5 size-5 shrink-0 text-accent-on-dark" />
                    {c}
                  </li>
                ))}
              </ul>
              <figure className="mt-8 border-l-2 border-accent-on-dark pl-5">
                <blockquote className="text-xl font-semibold leading-snug text-ink-inverse">
                  &ldquo;{coach.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-2 text-sm uppercase tracking-wider text-ink-inverse-muted">
                  {coach.name}, on his own starting point
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
