import { workshop } from "@/content/workshop";
import { ArrowRight, Calendar, Chat, Check, Clock, Info, Live, Ticket } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import type { Schedule } from "@/lib/schedule";

/**
 * Core offer "Your next chapter begins here." (Workshop Outcome-First brief, p.5)
 * plus the coaching invitation (client change list, Dec 2026). Date, time (IST),
 * duration, format, fee and Q&A sit beside the CTA.
 */
export function Workshop({ schedule }: { schedule: Schedule }) {
  const scheduled = schedule.state === "scheduled";
  const details = [
    { icon: <Calendar className="size-5" />, term: "Date", value: scheduled ? schedule.longDate : "To be announced" },
    { icon: <Clock className="size-5" />, term: "Time (IST)", value: scheduled ? schedule.timeLabel : "To be announced" },
    { icon: <Clock className="size-5" />, term: "Duration", value: `${workshop.durationMinutes} minutes` },
    { icon: <Live className="size-5" />, term: "Format", value: workshop.format },
    { icon: <Ticket className="size-5" />, term: "Fee", value: "Free" },
    { icon: <Chat className="size-5" />, term: "Q&A", value: "Live, with Kshitij" },
  ];

  return (
    <section id="workshop" aria-labelledby="workshop-title" className="section-pad bg-surface-alt">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Reveal className="max-md:text-center">
            <p className="eyebrow text-accent">The live FitHappns workshop</p>
            <h2 id="workshop-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.5rem]">
              Your next chapter <em className="accent-text text-accent">begins here.</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">{workshop.offerBody}</p>

            <h3 className="mt-8 font-display text-xl font-bold tracking-[-0.01em]">What registration includes</h3>
            <ul className="mt-4 space-y-3 max-md:mx-auto max-md:w-fit max-md:text-left">
              {workshop.includes.map((x) => (
                <li key={x} className="flex gap-3 text-[1.0625rem] leading-snug text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-accent" />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Event facts beside the CTA */}
          <Reveal delay={0.08} className="on-dark relative overflow-hidden rounded-[var(--radius-lg)] bg-surface-dark p-6 text-ink-inverse sm:p-9">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-accent-on-dark" />
            <p className="eyebrow text-accent-on-dark max-md:text-center">Workshop details</p>
            <dl className="mt-5 divide-y divide-line-dark border-y border-line-dark">
              {details.map((d) => (
                <div key={d.term} className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-3 text-ink-inverse-muted">
                    <span className="text-accent-on-dark">{d.icon}</span>
                    {d.term}
                  </dt>
                  <dd className="text-right font-display text-lg font-bold tracking-[-0.01em]">{d.value}</dd>
                </div>
              ))}
            </dl>
            {!scheduled ? (
              <p className="mt-5 flex gap-3 text-[0.95rem] leading-relaxed text-ink-inverse-muted max-md:flex-col max-md:items-center max-md:text-center">
                <Info className="mt-0.5 size-5 shrink-0 text-ink-inverse" />
                <span>The next session isn&rsquo;t confirmed yet. Register now and we&rsquo;ll share the date, time and joining link once it is.</span>
              </p>
            ) : null}
            <div id="workshop-cta" className="mt-7">
              <RegisterButton location="workshop" variant="primary-on-dark" size="lg" fullWidth className="max-sm:gap-1.5 max-sm:px-3 max-sm:text-[0.9rem] max-sm:tracking-[0.03em]" />
            </div>
          </Reveal>
        </div>

        {/* Coaching invitation */}
        <Reveal className="group relative mt-10 flex flex-col gap-4 overflow-hidden rounded-[var(--radius-lg)] bg-accent p-7 text-ink-inverse sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-9 max-md:items-center max-md:text-center">
          <div aria-hidden="true" className="glow-orb pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-white/15 blur-3xl" />
          <div className="relative">
            <h3 className="font-display text-[1.75rem] font-bold leading-tight tracking-[-0.02em] sm:text-[2.25rem]">
              {workshop.coachingTitle}
            </h3>
            <p className="mt-2 text-lg leading-relaxed text-ink-inverse/90">{workshop.coachingBody}</p>
          </div>
          <span aria-hidden="true" className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-accent transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight className="size-6" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
