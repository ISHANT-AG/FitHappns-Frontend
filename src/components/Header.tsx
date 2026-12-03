"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/content/site";
import { Close, Menu } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { EASE_OUT } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu with Escape or when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="on-dark sticky top-0 z-50 bg-surface-dark text-ink-inverse">
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
        <a href="#top" className="flex items-center rounded-sm py-2" aria-label="FitHappns, back to top">
          <Logo height={30} priority />
        </a>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-sm px-3 text-[0.95rem] font-medium text-ink-inverse-muted transition-colors hover:text-ink-inverse"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <RegisterButton location="header" variant="primary-on-dark" size="sm" />
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm text-ink-inverse xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            className="absolute inset-x-0 top-full border-t border-line-dark bg-surface-dark shadow-2xl xl:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <nav aria-label="Mobile" className="container-page pb-6 pt-2">
              <ul>
                {navItems.map((item) => (
                  <li key={item.href} className="border-b border-line-dark">
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-center font-display text-2xl font-bold uppercase tracking-wide text-ink-inverse"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-5" onClick={() => setOpen(false)}>
                <RegisterButton location="mobile-menu" variant="primary-on-dark" size="lg" fullWidth />
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
