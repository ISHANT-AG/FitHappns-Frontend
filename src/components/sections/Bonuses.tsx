import { libraryEligibility, libraryIntro, lifestyleLibrary } from "@/content/bonuses";
import { bonusIcons, extraIcons } from "@/components/BonusIcons";
import { Info } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

/** Red glow position per card, cycling every 6 cards (matches the live cover art). */
const glowPositions = ["20% 0", "100% 0", "50% 0", "0 55%", "100% 45%", "50% 100%"];

function coverBackground(index: number) {
  const pos = glowPositions[index % glowPositions.length];
  const base = index % 6 === 0 ? "linear-gradient(170deg,#222,#111 72%)" : "#111";
  return `radial-gradient(#ffffff13 1px, transparent 1.4px) 0 0/14px 14px, radial-gradient(120% 85% at ${pos}, #da382a88, transparent 62%), ${base}`;
}

/**
 * "The FitHappns Lifestyle Library" (handover PDF, section 06).
 * Coaching-programme resources, clearly labelled as NOT included with workshop registration.
 */
export function Bonuses() {
  return (
    <section id="library" aria-labelledby="library-title" className="section-pad bg-surface">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent">For FitHappns coaching clients</p>
          <h2 id="library-title" className="display mt-3 text-[2.6rem] sm:text-6xl">
            The FitHappns <em className="serif-accent text-accent">Lifestyle Library.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-[650px] text-base leading-relaxed text-ink-muted sm:text-lg">{libraryIntro}</p>
          <p className="mx-auto mt-5 inline-flex items-start gap-2 rounded-[var(--radius-md)] border border-line-strong bg-surface-alt px-4 py-2.5 text-left text-[0.95rem] font-semibold leading-snug text-ink">
            <Info className="mt-0.5 size-5 shrink-0 text-accent" />
            {libraryEligibility}
          </p>
        </Reveal>

        <RevealGroup
          as="ol"
          className="mt-8 grid grid-cols-2 gap-3 sm:mt-11 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5"
        >
          {lifestyleLibrary.map((b, i) => {
            const num = String(i + 1).padStart(2, "0");
            const icon = typeof b.icon === "number" ? bonusIcons[b.icon] : extraIcons[b.icon];
            return (
              <RevealItem
                as="li"
                key={b.title}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface-alt shadow-[0_2px_3px_#11111107,0_14px_26px_-20px_#11111144] transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_40px_-26px_#11111177]"
              >
                <div
                  className="relative flex h-[230px] flex-col justify-end p-3 text-white sm:h-[240px] sm:p-4"
                  style={{ background: coverBackground(i) }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 rounded-[7px] border border-white/45 px-1 py-[7px] text-[9px] font-medium leading-none tracking-[0.14em] [writing-mode:vertical-rl] sm:right-3 sm:top-3 sm:px-[5px] sm:py-[9px] sm:text-[11px]"
                  >
                    GUIDE {num}
                  </span>
                  <svg
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                    className="bonus-icon absolute left-[calc(50%-10px)] top-[19px] size-[43px] -translate-x-1/2 transition-[scale] duration-400 group-hover:scale-[1.06] sm:top-[22px] sm:size-[54px]"
                  >
                    {icon}
                  </svg>
                  <h3 className="text-[15px] font-semibold leading-[1.25] tracking-[-0.015em] text-balance sm:text-[17px]">
                    <span className="sr-only">Guide {num}: </span>
                    {b.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-3 block h-0.5 w-7 bg-white/70 transition-[width,background-color] duration-400 group-hover:w-[52px] group-hover:bg-accent-on-dark"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-3 px-[11px] py-3.5 sm:gap-3.5 sm:px-4 sm:pb-4 sm:pt-4">
                  <p className="text-[14px] font-medium leading-[1.4] text-ink sm:text-base">{b.value}</p>
                  <p className="mt-auto border-t border-line pt-3 text-[11px] font-medium leading-tight text-ink-subtle sm:text-xs">
                    With <b className="font-semibold text-accent">eligible paid coaching</b>
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
