import { site } from "@/content/site";
import { workshop } from "@/content/workshop";
import { Calendar, Clock, Live, Ticket } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import type { Schedule } from "@/lib/schedule";

/** Section 07 final CTA (handover PDF). Repeats the confirmed event facts beside the button; no urgency devices. */
export function FinalCta({ schedule }: { schedule: Schedule }) {
  const facts = [
    {
      icon: <Calendar className="size-5" />,
      term: "Date & time",
      value: schedule.state === "scheduled" ? `${schedule.longDate}, ${schedule.timeLabel}` : "Next session to be announced",
    },
    { icon: <Clock className="size-5" />, term: "Duration", value: `${workshop.durationMinutes} minutes` },
    { icon: <Live className="size-5" />, term: "Format", value: workshop.format },
    { icon: <Ticket className="size-5" />, term: "Fee", value: "Free" },
  ];

  return (
    <section aria-labelledby="final-title" className="on-dark relative overflow-hidden bg-surface-accent text-ink-inverse">
      <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="eyebrow text-ink-inverse">{site.brandLine}</p>
          <h2 id="final-title" className="display mt-3 text-[2.6rem] text-balance sm:text-6xl lg:text-[4.5rem]">
            Your fitness journey can have a <em className="serif-accent">better beginning.</em>
          </h2>
          <p className="mt-6 max-w-xl text-xl leading-relaxed">
            Understand what works, what gets in the way and what your next step could look like.
          </p>
          <p className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">Make this your last first day.</p>
        </Reveal>

        <Reveal delay={0.1} className="rounded-[var(--radius-lg)] bg-surface-dark p-6 sm:p-8">
          <p className="font-display text-2xl font-bold tracking-[-0.02em]">
            {workshop.name}, with {workshop.coachName}
          </p>
          <dl className="mt-5 divide-y divide-line-dark border-y border-line-dark">
            {facts.map((f) => (
              <div key={f.term} className="flex items-center justify-between gap-4 py-3">
                <dt className="flex items-center gap-2.5 text-sm text-ink-inverse-muted">
                  <span className="text-accent-on-dark">{f.icon}</span>
                  {f.term}
                </dt>
                <dd className="text-right font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div id="final-cta" className="mt-7">
            <RegisterButton location="final" variant="primary-on-dark" size="lg" fullWidth />
          </div>
          <p className="mt-3 text-center text-sm leading-snug text-ink-inverse-muted">{workshop.offerNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
