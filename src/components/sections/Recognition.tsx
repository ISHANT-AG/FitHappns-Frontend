import { recognition } from "@/content/outcomes";
import { ArrowRight } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

export function Recognition() {
  return (
    <section aria-labelledby="recognition-title" className="section-pad bg-surface-alt">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-accent">Sound familiar?</p>
          <h2 id="recognition-title" className="display mt-3 text-[2.5rem] text-balance sm:text-6xl">
            If this sounds like your week, you&rsquo;re in the <em className="serif-accent">right place.</em>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Every obstacle below maps to a specific part of the workshop. Not more motivation, a clearer way to
            follow through.
          </p>
        </Reveal>

        <div className="mt-12 hidden grid-cols-[1fr_auto_1fr] gap-6 border-b-2 border-ink pb-3 md:grid">
          <p className="eyebrow text-ink">What gets in the way</p>
          <span className="w-10" aria-hidden="true" />
          <p className="eyebrow text-accent">What the workshop works on</p>
        </div>

        <RevealGroup as="ol" className="mt-6 md:mt-0">
          {recognition.map((r, i) => (
            <RevealItem
              as="li"
              key={r.obstacle}
              className="grid gap-3 border-b border-line-strong py-6 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6 md:py-7"
            >
              <p className="flex gap-4 text-xl font-semibold leading-snug text-ink sm:text-[1.35rem]">
                <span className="serif-num text-[1.6rem] leading-[1.1] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="sr-only">Obstacle: </span>
                  {r.obstacle}
                </span>
              </p>
              <span
                aria-hidden="true"
                className="ml-10 flex size-10 items-center justify-center rounded-full bg-accent text-ink-inverse md:ml-0"
              >
                <ArrowRight className="size-5 rotate-90 md:rotate-0" />
              </span>
              <p className="ml-10 text-[1.0625rem] leading-relaxed text-ink-muted md:ml-0">
                <span className="sr-only">What the workshop works on: </span>
                {r.response}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
