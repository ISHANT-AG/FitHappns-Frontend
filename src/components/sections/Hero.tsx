import { coach } from "@/content/site";
import { workshop } from "@/content/workshop";
import { Calendar, Clock, Live, Ticket } from "@/components/icons";
import { CountUp, HeroEntrance, HeroImage, HeroItem } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import { VideoMockup } from "@/components/sections/VideoMockup";
import type { Schedule } from "@/lib/schedule";

/**
 * Section 01 "Sell the destination" (Workshop Outcome-First brief, p.1).
 * Headline first, primary button above the fold. The founder video stays in the
 * hero at the owner's request; on mobile the CTA comes before it. The card below
 * the video carries the brief's credibility strip and the event facts.
 */
export function Hero({ schedule }: { schedule: Schedule }) {
  const [l1, l2, l3] = workshop.heroLines;
  const dateText = schedule.state === "scheduled" ? `${schedule.shortDate}, ${schedule.timeLabel}` : "To be announced";
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-surface lg:flex lg:min-h-[calc(100svh-var(--header-h))] lg:items-center"
    >
      <div className="container-page grid gap-10 pb-12 pt-8 md:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-14 lg:py-14 xl:gap-16">
        <HeroEntrance className="relative z-10 min-w-0 max-md:text-center">
          <HeroItem>
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-accent max-md:justify-center">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="pulse-dot block size-2 rounded-full bg-accent" />
                Live FitHappns workshop
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />
              <span className="text-ink-muted">With {coach.name}</span>
            </p>
          </HeroItem>

          {/* H1 is not opacity-animated so the main message renders immediately */}
          <h1 id="hero-title" className="display mt-5 text-[2.1rem] text-ink sm:text-[2.9rem] lg:text-[3.2rem] xl:text-[3.6rem]">
            <span className="line-mask" style={{ "--i": 0 } as React.CSSProperties}>
              <span>{l1}</span>
            </span>
            <span className="line-mask" style={{ "--i": 1 } as React.CSSProperties}>
              <span>{l2}</span>
            </span>
            <em className="accent-text line-mask mt-1 text-accent" style={{ "--i": 2 } as React.CSSProperties}>
              <span>{l3}</span>
            </em>
          </h1>

          <HeroItem>
            <p className="mt-6 max-w-[34rem] max-md:mx-auto text-[1.0625rem] leading-relaxed text-ink-muted sm:text-lg">{workshop.heroSub}</p>
          </HeroItem>

          <HeroItem>
            <div id="hero-cta" className="mt-8">
              <RegisterButton location="hero" size="lg" className="w-full max-sm:min-h-13 max-sm:px-4 max-sm:text-base sm:w-auto" />
              <p className="mt-3 max-w-[34rem] max-md:mx-auto text-[0.95rem] leading-snug text-ink">{workshop.supportingLine}</p>
            </div>
          </HeroItem>
        </HeroEntrance>

        {/* Top edge aligns with the H1 (eyebrow height + H1 margin); both columns end level on desktop */}
        <HeroImage className="relative flex w-full min-w-0 flex-col gap-5 lg:mt-[2.6rem] lg:self-stretch">
          <VideoMockup tone="light" priority showCaption={false} />
          <div className="rounded-[var(--radius-lg)] border border-line bg-surface-alt lg:mt-auto">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 max-md:flex-col max-md:text-center">
              <div>
                <p className="font-display text-lg font-bold leading-none tracking-[-0.01em]">{coach.name}</p>
                <p className="mt-1 text-sm text-ink-muted">Founder &amp; head coach · {coach.experience} coaching</p>
              </div>
              <p className="text-right leading-none max-md:text-center">
                <CountUp value={coach.clientsCoached} className="block font-display text-2xl font-extrabold text-accent" />
                <span className="whitespace-nowrap text-xs uppercase tracking-wider text-ink-subtle">clients worldwide</span>
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-5 gap-y-4 px-5 py-4 max-md:text-center text-[0.95rem] sm:grid-cols-[1fr_1fr_0.7fr_1.4fr]">
              <Meta icon={<Live className="size-4" />} term="Format" value={workshop.format} />
              <Meta icon={<Clock className="size-4" />} term="Duration" value={`${workshop.durationMinutes} min`} />
              <Meta icon={<Ticket className="size-4" />} term="Fee" value="Free" />
              <Meta icon={<Calendar className="size-4" />} term="Date (IST)" value={dateText} />
            </dl>
          </div>
        </HeroImage>
      </div>
    </section>
  );
}

function Meta({ icon, term, value }: { icon: React.ReactNode; term: string; value: string }) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 max-md:justify-center text-xs font-semibold uppercase tracking-wider text-ink-subtle">
        <span className="text-accent">{icon}</span>
        {term}
      </dt>
      <dd className="mt-0.5 font-semibold leading-snug text-ink">{value}</dd>
    </div>
  );
}
