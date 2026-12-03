import { workshop } from "@/content/workshop";
import { Calendar, Chat, Clock, Live, Ticket } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import type { Schedule } from "@/lib/schedule";

/** Section 07 final CTA (Workshop Outcome-First brief, p.7). Repeats the confirmed event facts beside the button; no countdowns or scarcity. */
export function FinalCta({ schedule }: { schedule: Schedule }) {
  const facts = [
    {
      icon: <Calendar className="size-5" />,
      term: "Date & time",
      value: schedule.state === "scheduled" ? `${schedule.longDate}, ${schedule.timeLabel}` : "To be announced",
    },
    { icon: <Clock className="size-5" />, term: "Duration", value: `${workshop.durationMinutes} minutes` },
    { icon: <Live className="size-5" />, term: "Format", value: workshop.format },
    { icon: <Ticket className="size-5" />, term: "Fee", value: "Free" },
    { icon: <Chat className="size-5" />, term: "Q&A", value: "Live" },
  ];

  return (
    <section aria-labelledby="final-title" className="on-dark relative overflow-hidden bg-surface-dark text-ink-inverse">
      <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
        <Reveal className="max-md:text-center">
          <div aria-hidden="true" className="h-1.5 w-16 bg-accent-on-dark max-md:mx-auto" />
          <h2 id="final-title" className="display mt-6 text-[2.25rem] text-balance sm:text-[3.5rem] lg:text-[4rem]">
            Imagine where you could be <em className="serif-accent text-accent-on-dark">six months from today.</em>
          </h2>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink-inverse-muted max-md:mx-auto">
            A healthier body. More strength. Better-fitting clothes. Greater confidence. A life in which fitness no
            longer means constantly starting over.
          </p>
          <p className="mt-6 font-display text-[1.75rem] font-bold tracking-[-0.02em] text-accent-on-dark sm:text-[2.25rem]">
            Make this your last first day.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="rounded-[var(--radius-lg)] bg-surface-dark-raised p-6 ring-1 ring-line-dark sm:p-8">
          <p className="font-display text-2xl font-bold tracking-[-0.02em] max-md:text-center">
            {workshop.name}, with {workshop.coachName}
          </p>
          <dl className="mt-5 divide-y divide-line-dark border-y border-line-dark">
            {facts.map((f) => (
              <div key={f.term} className="flex items-center justify-between gap-4 py-3">
                <dt className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm text-ink-inverse-muted">
                  <span className="text-accent-on-dark">{f.icon}</span>
                  {f.term}
                </dt>
                <dd className="text-right font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div id="final-cta" className="mt-7">
            <RegisterButton location="final" variant="primary-on-dark" size="lg" fullWidth className="max-sm:gap-1.5 max-sm:px-3 max-sm:text-[0.9rem] max-sm:tracking-[0.03em]" />
          </div>
          <p className="mt-3 text-center text-sm leading-snug text-ink-inverse-muted">{workshop.offerNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
