import { workshop } from "@/content/workshop";
import { Calendar, Chat, Check, Clock, Info, Live, Ticket } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import type { Schedule } from "@/lib/schedule";

/** Section 06: workshop experience and the workshop-vs-coaching distinction. */
export function Workshop({ schedule }: { schedule: Schedule }) {
  const scheduled = schedule.state === "scheduled";
  const details = [
    { icon: <Live className="size-5" />, term: "Format", value: workshop.format },
    { icon: <Clock className="size-5" />, term: "Duration", value: `${workshop.durationMinutes} minutes` },
    { icon: <Ticket className="size-5" />, term: "Fee", value: "Free" },
    {
      icon: <Calendar className="size-5" />,
      term: "Next session",
      value: scheduled ? `${schedule.longDate}, ${schedule.timeLabel}` : "To be announced",
    },
    { icon: <Chat className="size-5" />, term: "Includes", value: "Live Q&A" },
  ];

  return (
    <section id="workshop" aria-labelledby="workshop-title" className="section-pad bg-surface-alt">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-accent">{workshop.name}</p>
          <h2 id="workshop-title" className="display mt-3 text-[2.6rem] text-balance sm:text-6xl">
            A practical session for people <em className="serif-accent text-accent">ready to make fitness work.</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted sm:text-xl">
            Learn the principles of effective nutrition, training and consistency. See real coaching examples and
            understand how to approach your own next steps.
          </p>
        </Reveal>

        <div className="mt-12 grid overflow-hidden rounded-[var(--radius-lg)] border border-line-strong lg:grid-cols-[0.95fr_1.05fr]">
          {/* Offer "ticket" */}
          <Reveal className="on-dark relative bg-surface-dark p-6 text-ink-inverse sm:p-10">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-accent-on-dark" />
            <p className="eyebrow text-accent-on-dark">The workshop</p>
            <dl className="mt-6 divide-y divide-line-dark border-y border-line-dark">
              {details.map((d) => (
                <div key={d.term} className="flex items-center justify-between gap-4 py-4">
                  <dt className="flex items-center gap-3 text-ink-inverse-muted">
                    <span className="text-accent-on-dark">{d.icon}</span>
                    {d.term}
                  </dt>
                  <dd className="text-right font-display text-xl font-bold tracking-[-0.01em]">{d.value}</dd>
                </div>
              ))}
            </dl>

            {!scheduled ? (
              <p className="mt-6 flex gap-3 rounded-[var(--radius-md)] bg-white/5 p-4 text-[0.95rem] leading-relaxed text-ink-inverse-muted ring-1 ring-white/10">
                <Info className="mt-0.5 size-5 shrink-0 text-ink-inverse" />
                <span>
                  The next session hasn&rsquo;t been confirmed yet. Register now and the date, time and joining
                  details will be shared with you once it is.
                </span>
              </p>
            ) : null}

            <div id="workshop-cta" className="mt-8">
              <RegisterButton location="workshop" variant="primary-on-dark" size="lg" fullWidth />
              <p className="mt-3 text-center text-sm text-ink-inverse-muted">{workshop.offerNote}</p>
            </div>
          </Reveal>

          {/* What registration includes */}
          <div className="bg-surface p-6 sm:p-10">
            <Reveal>
              <h3 className="font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">What registration includes</h3>
              <ul className="mt-6 space-y-3.5">
                {workshop.includes.map((x) => (
                  <li key={x} className="flex gap-3 text-[1.0625rem] leading-snug text-ink">
                    <Check className="mt-0.5 size-5 shrink-0 text-accent" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-muted">
                No recording, certificate, consultation or bonus is included unless it is confirmed for your session.
              </p>
              <p className="mt-6 flex gap-3 rounded-[var(--radius-md)] border border-line-strong bg-surface-alt p-4 text-[0.975rem] leading-relaxed text-ink">
                <Info className="mt-0.5 size-5 shrink-0 text-accent" />
                <span>
                  <strong className="font-semibold">Please note:</strong> {workshop.coachingDisclosure}
                </span>
              </p>
            </Reveal>
          </div>
        </div>

        {/* Workshop vs optional coaching */}
        <Reveal className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-lg)] border-2 border-ink bg-surface p-6 sm:p-8">
            <p className="eyebrow text-accent">Free</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">The workshop</h3>
            <ul className="mt-4 space-y-2.5">
              {[`${workshop.durationMinutes} minutes, live online`, "Nutrition, training and consistency principles", "Real coaching examples", "Live Q&A"].map(
                (x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check className="mt-0.5 size-5 shrink-0 text-accent" />
                    {x}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-dashed border-line-strong bg-surface p-6 sm:p-8">
            <p className="eyebrow text-ink-subtle">Paid &amp; optional</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">Personalised FitHappns coaching</h3>
            <p className="mt-4 leading-relaxed text-ink-muted">{workshop.coachingNote}</p>
            <p className="mt-3 leading-relaxed text-ink-muted">
              You don&rsquo;t need it to attend the workshop or to use what you learn.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
