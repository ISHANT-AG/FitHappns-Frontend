"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { resultsDisclaimer, transformations, type Transformation } from "@/content/proof";
import { Info } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import { trackProofView } from "@/lib/analytics";

function Photo({ src, position, label, name }: { src: string; position?: string; label: string; name: string }) {
  return (
    <figure className="relative overflow-hidden rounded-[var(--radius-md)] bg-surface-sunk">
      <Image
        src={src}
        alt={`${name}, ${label.toLowerCase()} coaching`}
        width={400}
        height={500}
        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 44vw"
        className="aspect-[4/5] h-auto w-full object-cover"
        style={{ objectPosition: position ?? "50% 0%" }}
      />
      <figcaption
        className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] ${
          label === "After" ? "bg-accent text-ink-inverse" : "bg-surface-dark/85 text-ink-inverse"
        }`}
      >
        {label}
      </figcaption>
    </figure>
  );
}

function ResultCard({ t }: { t: Transformation }) {
  const ref = useRef<HTMLElement>(null);

  // proof_view: once per case, when at least half the card has been on screen.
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
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [t.id]);

  return (
    <article
      ref={ref}
      id={`result-${t.id}`}
      aria-labelledby={`result-${t.id}-name`}
      className="flex h-full scroll-mt-24 flex-col rounded-[var(--radius-lg)] border border-line bg-surface p-4 sm:p-5"
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <Photo src={t.before.src} position={t.before.position} label="Before" name={t.name} />
        <Photo src={t.after.src} position={t.after.position} label="After" name={t.name} />
      </div>

      <div className="flex flex-1 flex-col px-1 pt-5 sm:px-2">
        <p className="eyebrow text-accent">{t.outcome}</p>
        <p className="mt-3 font-display text-[2.1rem] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[2.5rem]">
          {t.weight}
          <span className="ml-2 align-middle text-base font-semibold tracking-normal text-ink-muted">in {t.duration}</span>
        </p>
        <h3 id={`result-${t.id}-name`} className="mt-4 text-lg font-semibold leading-tight text-ink">
          {t.name}
          <span className="block text-[0.95rem] font-normal text-ink-muted">{t.role}</span>
        </h3>
        <p className="mt-3 text-[1.0625rem] leading-snug text-ink">
          <em className="serif-accent text-[1.2em] text-ink">{t.headline}</em>
        </p>

        {t.markers?.length ? (
          <dl className="mt-4 grid grid-cols-2 gap-x-4 border-t border-line">
            {t.markers.map((m) => (
              <div key={m.label} className="border-b border-line py-2.5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">{m.label}</dt>
                <dd className="mt-0.5 font-display text-lg font-bold text-ink">{m.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <p className="mt-auto pt-4 text-sm leading-snug text-ink-subtle">{t.note}</p>
      </div>
    </article>
  );
}

export function Results() {
  return (
    <section id="results" aria-labelledby="results-title" className="section-pad bg-surface-alt">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent">Coaching transformations</p>
          <h2 id="results-title" className="display mt-3 text-[2.5rem] text-balance sm:text-6xl">
            Real people. Real lives. <em className="serif-accent text-accent">Real transformations.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Different starting points. Different challenges. A personalised approach to meaningful progress.
          </p>
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-2">
          {transformations.map((t) => (
            <RevealItem as="li" key={t.id}>
              <ResultCard t={t} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="flex gap-3 text-left text-[0.95rem] leading-relaxed text-ink-muted sm:text-center">
            <Info className="mt-0.5 size-5 shrink-0 text-ink sm:hidden" />
            <span>
              <strong className="font-semibold text-ink">{resultsDisclaimer}</strong> These are results from
              personalised FitHappns coaching, not from attending the workshop alone, and coaching does not replace
              medical treatment.
            </span>
          </p>
          <RegisterButton location="results" size="lg" />
        </div>
      </div>
    </section>
  );
}
