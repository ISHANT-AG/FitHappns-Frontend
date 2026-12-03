"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Schedule } from "@/lib/schedule";
import { trackCtaClick, trackTrafficSource } from "@/lib/analytics";

type Ctx = {
  schedule: Schedule;
  isOpen: boolean;
  open: (opts: { label: string; location: string; opener?: HTMLElement | null }) => void;
  close: () => void;
  openerRef: React.RefObject<HTMLElement | null>;
};

const RegistrationContext = createContext<Ctx | null>(null);

export function RegistrationProvider({ schedule, children }: { schedule: Schedule; children: ReactNode }) {
  useEffect(() => trackTrafficSource(), []);
  const [isOpen, setIsOpen] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = useCallback<Ctx["open"]>(({ label, location, opener }) => {
    openerRef.current = opener ?? (document.activeElement as HTMLElement | null);
    trackCtaClick(label, location);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ schedule, isOpen, open, close, openerRef }), [schedule, isOpen, open, close]);
  return <RegistrationContext.Provider value={value}>{children}</RegistrationContext.Provider>;
}

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx) throw new Error("useRegistration must be used inside RegistrationProvider");
  return ctx;
}
