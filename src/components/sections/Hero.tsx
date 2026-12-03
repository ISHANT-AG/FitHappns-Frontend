import { coach } from "@/content/site";
import { workshop } from "@/content/workshop";
import { Calendar, Clock, Live, Ticket } from "@/components/icons";
import { HeroEntrance, HeroImage, HeroItem } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import { VideoMockup } from "@/components/sections/VideoMockup";
import type { Schedule } from "@/lib/schedule";

export function Hero({ schedule }: { schedule: Schedule }) {
  const dateText = schedule.state === "scheduled" ? `${schedule.shortDate}, ${schedule.timeLabel}` : "To be announced";
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-surface lg:flex lg:min-h-[calc(100svh-var(--header-h))] lg:items-center"
    >
      <div className="container-page grid gap-10 pb-12 pt-8 md:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-14 lg:py-14 xl:gap-16">
        <HeroEntrance className="relative z-10 min-w-0">
          <HeroItem>
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-accent">
              <span>Live online workshop</span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />
              <span className="text-ink-muted">With {coach.name}</span>
            </p>
          </HeroItem>

          {/* H1 is not opacity-animated so the main message renders immediately */}
          <h1 id="hero-title" className="display mt-5 text-[2.6rem] text-balance text-ink sm:text-[3.5rem] lg:text-[3.35rem] xl:text-[3.85rem]">
            Lose the weight. Reclaim your health.{" "}
            <em className="serif-accent text-accent">Build a stronger you.</em>
          </h1>

          <HeroItem>
            <p className="mt-6 max-w-[36rem] text-[1.0625rem] leading-relaxed text-ink-muted sm:text-lg">{workshop.promise}</p>
          </HeroItem>

          <HeroItem>
            <div id="hero-cta" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
              <RegisterButton location="hero" size="lg" />
              <a
                href="#results"
                className="inline-flex min-h-12 items-center justify-center gap-2 font-semibold sm:whitespace-nowrap text-ink underline decoration-accent decoration-2 underline-offset-[6px] hover:decoration-ink"
              >
                See real transformations
              </a>
            </div>
          </HeroItem>

        </HeroEntrance>

        {/* Top edge aligns with the H1 (eyebrow height + H1 margin); the hero fills the first screen on desktop */}
        <HeroImage className="relative flex w-full min-w-0 flex-col gap-5 lg:mt-[2.6rem] lg:self-stretch">
          <VideoMockup tone="light" priority showCaption={false} />
          <div className="rounded-[var(--radius-lg)] border border-line bg-surface-alt lg:mt-auto">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div>
                <p className="font-display text-lg font-bold leading-none tracking-[-0.01em]">{coach.name}</p>
                <p className="mt-1 text-sm text-ink-muted">Founder &amp; head coach · {coach.experience} coaching</p>
              </div>
              <p className="text-right leading-none">
                <span className="block font-display text-2xl font-extrabold text-accent">{coach.clientsCoached}</span>
                <span className="whitespace-nowrap text-xs uppercase tracking-wider text-ink-subtle">clients coached</span>
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-5 gap-y-4 px-5 py-4 text-[0.95rem] sm:grid-cols-[1fr_1fr_0.7fr_1.4fr]">
              <Meta icon={<Live className="size-4" />} term="Format" value={workshop.format} />
              <Meta icon={<Clock className="size-4" />} term="Duration" value={`${workshop.durationMinutes} min`} />
              <Meta icon={<Ticket className="size-4" />} term="Fee" value="Free" />
              <Meta icon={<Calendar className="size-4" />} term="Date" value={dateText} />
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
      <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-subtle">
        <span className="text-accent">{icon}</span>
        {term}
      </dt>
      <dd className="mt-0.5 font-semibold leading-snug text-ink">{value}</dd>
    </div>
  );
}
