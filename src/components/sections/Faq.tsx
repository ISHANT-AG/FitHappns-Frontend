"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { Plus } from "@/components/icons";
import { EASE_OUT, Reveal } from "@/components/motion";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section id="faqs" aria-labelledby="faq-title" className="section-pad bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <p className="eyebrow text-accent">FAQs</p>
          <h2 id="faq-title" className="display mt-3 text-[2.6rem] sm:text-6xl">
            Still have questions?
            <br />
            <em className="serif-accent text-accent">Start here.</em>
          </h2>
        </Reveal>
        <div className="border-t-2 border-ink">
          {items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${uid}-faq-${i}`;
            const btnId = `${uid}-faq-btn-${i}`;
            return (
              <div key={item.q} className="border-b border-line-strong">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-snug text-ink sm:text-xl">{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-200 ${
                        isOpen ? "rotate-45 bg-accent text-ink-inverse" : "bg-surface-sunk text-ink"
                      }`}
                    >
                      <Plus className="size-5" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      key="a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pr-12 text-[1.0625rem] leading-relaxed text-ink-muted">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
