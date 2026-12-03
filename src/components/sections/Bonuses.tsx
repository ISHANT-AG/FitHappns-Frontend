import { libraryEligibility, libraryIntro, lifestyleLibrary } from "@/content/bonuses";
import { bonusIcons, extraIcons } from "@/components/BonusIcons";
import { Info } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

/** Red glow position per cover, cycling every 6 (keeps the live site's cover art language). */
const glowPositions = ["20% 0", "100% 0", "50% 0", "0 55%", "100% 45%", "50% 100%"];

function coverBackground(index: number) {
  const pos = glowPositions[index % glowPositions.length];
  return `radial-gradient(#ffffff12 1px, transparent 1.4px) 0 0/12px 12px, radial-gradient(120% 80% at ${pos}, #da382a80, transparent 62%), linear-gradient(170deg,#232323,#111 70%)`;
}

/**
 * "The FitHappns Lifestyle Library" (handover PDF, section 06): a consistent
 * branded cover system shown as 3D book mockups with readable titles.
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
          className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {lifestyleLibrary.map((b, i) => {
            const num = String(i + 1).padStart(2, "0");
            const icon = typeof b.icon === "number" ? bonusIcons[b.icon] : extraIcons[b.icon];
            return (
              <RevealItem
                as="li"
                key={b.title}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_24px_40px_-28px_#11111166]"
              >
                {/* Stage with the 3D book */}
                <div
                  className="relative flex items-center justify-center px-6 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-9"
                  style={{
                    background:
                      "radial-gradient(90% 70% at 50% 100%, #da382a14, transparent 70%), linear-gradient(#fafafa, #f2f2f2)",
                  }}
                >
                  <div className="[perspective:900px]">
                    <div className="relative w-[7.6rem] transition-transform duration-500 ease-out [transform:rotateY(-14deg)_rotateX(2deg)] group-hover:[transform:rotateY(-4deg)] motion-reduce:transition-none sm:w-[9.5rem] lg:w-[10.25rem]">
                      {/* Page block behind the cover */}
                      <div aria-hidden="true" className="absolute inset-y-[3px] -right-[7px] left-3 rounded-r-[6px] bg-[repeating-linear-gradient(90deg,#fff_0_2px,#e4e4e4_2px_3px)] shadow-[2px_2px_0_#d6d6d6]" />
                      {/* Cover */}
                      <div
                        className="relative flex aspect-[3/4] flex-col overflow-hidden rounded-[4px_8px_8px_4px] p-2.5 pl-4 text-white shadow-[0_18px_28px_-12px_#11111199,0_4px_8px_-4px_#11111155] sm:p-3.5 sm:pl-5"
                        style={{ background: coverBackground(i) }}
                      >
                        {/* Spine */}
                        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/60 via-white/10 to-transparent sm:w-3" />
                        <div aria-hidden="true" className="absolute inset-y-0 left-2.5 w-px bg-white/15 sm:left-3" />

                        <div aria-hidden="true" className="flex items-center justify-between text-[7px] font-semibold uppercase tracking-[0.16em] text-white/70 sm:text-[8.5px]">
                          <span>{b.category}</span>
                          <span className="text-accent-on-dark">{num}</span>
                        </div>

                        <div className="flex flex-1 items-center justify-center">
                          <span className="flex size-12 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/15 sm:size-16">
                            <svg viewBox="0 0 64 64" aria-hidden="true" className="bonus-icon size-8 sm:size-10">
                              {icon}
                            </svg>
                          </span>
                        </div>

                        <p aria-hidden="true" className="text-[10.5px] font-semibold leading-[1.2] tracking-[-0.01em] text-balance sm:text-[13px]">
                          {b.title}
                        </p>
                        <div aria-hidden="true" className="mt-2 flex items-center justify-between">
                          <span className="block h-0.5 w-5 bg-accent-on-dark" />
                          <span className="text-[6.5px] font-bold uppercase tracking-[0.18em] text-white/55 sm:text-[7.5px]">
                            FitHappns
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col border-t border-line px-3.5 pb-4 pt-3.5 sm:px-5 sm:pb-5 sm:pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-[11px]">
                    <span className="hidden sm:inline">Guide {num} · </span>
                    {b.category}
                  </p>
                  <h3 className="mt-1.5 text-[15px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[17px]">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-snug text-ink-muted sm:text-[15px]">{b.value}</p>
                  <p className="mt-auto pt-3 text-[11px] font-medium leading-tight text-ink-subtle sm:text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-alt px-2.5 py-1 ring-1 ring-line">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                      <span className="sm:hidden">Paid coaching only</span>
                      <span className="hidden sm:inline">With eligible paid coaching</span>
                    </span>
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
