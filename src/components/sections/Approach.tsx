import { principles } from "@/content/outcomes";
import { workshop } from "@/content/workshop";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

const steps = [
  {
    title: "Register free",
    body: "Share a few details, then join the FitHappns WhatsApp community for the joining link, reminders and updates.",
  },
  {
    title: `Join the ${workshop.durationMinutes}-minute live workshop`,
    body: "Learn how to train, eat and stay consistent around your real schedule, with Kshitij Roy.",
  },
  {
    title: "Leave with a next step",
    body: "Choose one practical change you can keep, and bring your own questions to the live Q&A.",
  },
  {
    title: "Continue your way",
    body: "Apply the ideas independently, or, only if you want individual guidance, ask about the separate, optional 12-week personal coaching programme.",
  },
];

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section-pad bg-surface">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <p className="eyebrow text-accent">Why this can work</p>
            <h2 id="approach-title" className="display mt-3 text-[2.5rem] text-balance sm:text-6xl">
              Built for the week you <em className="accent-text">actually have</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              Most plans fail busy professionals because they were designed for someone with free time. The workshop
              starts from four principles instead.
            </p>
          </Reveal>

          <RevealGroup as="ol" className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2">
            {principles.map((p, i) => (
              <RevealItem as="li" key={p.title} className="bg-surface p-6 sm:p-8">
                <span className="accent-num text-6xl leading-none text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-[1.65rem] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{p.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>


        <div className="mt-20 md:mt-28">
          <Reveal>
            <p className="eyebrow text-accent">How it works</p>
            <h3 className="display mt-3 text-4xl sm:text-5xl">From sign-up to your next step</h3>
          </Reveal>
          <RevealGroup as="ol" className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            <span aria-hidden="true" className="absolute left-[1.375rem] top-2 bottom-2 w-px bg-line-strong md:left-0 md:right-0 md:top-[1.375rem] md:bottom-auto md:h-px md:w-auto" />
            {steps.map((s, i) => (
              <RevealItem as="li" key={s.title} className="relative grid grid-cols-[2.75rem_1fr] gap-4 md:block">
                <span
                  className={`relative z-[1] flex size-11 items-center justify-center rounded-full font-display text-lg font-extrabold ${
                    i === steps.length - 1 ? "border-2 border-ink bg-surface text-ink" : "bg-ink text-ink-inverse"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="md:mt-5">
                  <h4 className="font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink">{s.title}</h4>
                  <p className="mt-2 leading-relaxed text-ink-muted">{s.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
