import { workshop } from "@/content/workshop";
import { Chat } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";

/** Section 04: the seven-part learning journey, grouped into three blocks (handover PDF). */
const groups = [
  { title: "Understand your body", items: [3, 5] },
  { title: "Build your strategy", items: [0, 1] },
  { title: "Make it sustainable", items: [2, 4, 6] },
] as const;

export function Learn() {
  return (
    <section id="learn" aria-labelledby="learn-title" className="section-pad bg-surface">
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow text-accent">What you&rsquo;ll learn</p>
            <h2 id="learn-title" className="display mt-3 text-[2.6rem] text-balance sm:text-6xl">
              Leave with a <em className="serif-accent text-accent">clearer way forward.</em>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-ink-muted lg:justify-self-end">{workshop.learnIntro}</p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-3">
          {groups.map((g, gi) => (
            <Reveal
              key={g.title}
              delay={gi * 0.06}
              className="rounded-[var(--radius-lg)] border border-line bg-surface-alt p-6 sm:p-7"
            >
              <p className="eyebrow text-ink-subtle">Part {gi + 1}</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink">{g.title}</h3>
              <RevealGroup as="ol" className="mt-5 space-y-5 border-t border-line pt-5">
                {g.items.map((idx) => {
                  const l = workshop.lessons[idx];
                  return (
                    <RevealItem as="li" key={l.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                      <span className="serif-num text-[2rem] leading-none text-accent">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block font-semibold leading-snug text-ink">{l.title}</span>
                        <span className="mt-1 block text-[0.975rem] leading-snug text-ink-muted">{l.body}</span>
                      </span>
                    </RevealItem>
                  );
                })}
              </RevealGroup>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-col gap-6 rounded-[var(--radius-lg)] border border-line-strong p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <Chat className="size-5 text-accent" /> Bring your questions to the live Q&amp;A.
            </p>
            <p className="mt-2 text-[0.975rem] leading-relaxed text-ink-muted">
              {workshop.durationMinutes} minutes is the length of the session, not a transformation timeline. Changes in
              fat, strength or health markers come from what you apply consistently afterwards.
            </p>
          </div>
          <RegisterButton location="learn" size="lg" className="shrink-0" />
        </Reveal>
      </div>
    </section>
  );
}
