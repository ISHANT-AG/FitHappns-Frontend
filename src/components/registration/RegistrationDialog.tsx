"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { workshop } from "@/content/workshop";
import { Alert, ArrowRight, Check, Close, Spinner } from "@/components/icons";
import { EASE_OUT } from "@/components/motion";
import { trackFormStart, trackLeadSubmitted, trackRegistrationConfirmed } from "@/lib/analytics";
import {
  NEXT_SESSION,
  THANK_YOU_PATH,
  rememberRegistrationOrigin,
  submitRegistration,
  validate,
  type FieldErrors,
  type FieldName,
  type RegistrationValues,
} from "@/lib/registration";
import { useRegistration } from "./RegistrationProvider";

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY: RegistrationValues = { name: "", email: "", phone: "", session: "", consent: false };
const FIELD_ORDER: FieldName[] = ["name", "contact", "email", "phone", "session", "consent"];
type TextField = "name" | "email" | "phone" | "session";
/** Where each error's summary link should move focus. */
const FIELD_TARGET: Record<FieldName, string> = {
  name: "name",
  contact: "email",
  email: "email",
  phone: "phone",
  session: "session",
  consent: "consent",
};
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function RegistrationDialog() {
  const { isOpen, close, schedule, openerRef } = useRegistration();
  const router = useRouter();
  const goToThankYou = useCallback(() => {
    rememberRegistrationOrigin();
    router.push(THANK_YOU_PATH);
  }, [router]);
  const [mounted, setMounted] = useState(false);
  // With a single session on offer, it is preselected so the form stays short.
  const [values, setValues] = useState<RegistrationValues>(() => ({
    ...EMPTY,
    session: schedule.state === "scheduled" ? schedule.isoStart : NEXT_SESSION,
  }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [showSummary, setShowSummary] = useState(false);
  const submittingRef = useRef(false);
  const startedRef = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const serverErrorRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const descId = useId();
  const uid = useId();
  const fid = (k: string) => `${uid}-${k}`;

  // eslint-disable-next-line react-hooks/set-state-in-effect -- portal target only exists after hydration
  useEffect(() => setMounted(true), []);

  const requestClose = useCallback(() => {
    if (submittingRef.current) return; // never abandon an in-flight submission silently
    close();
  }, [close]);

  // Open/close side effects: inert background, scroll lock, focus in, focus return.
  useEffect(() => {
    if (!isOpen) return;
    const root = document.getElementById("page-root");
    const opener = openerRef.current;
    const prevOverflow = document.documentElement.style.overflow;
    root?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    });
    return () => {
      cancelAnimationFrame(raf);
      root?.removeAttribute("inert");
      document.documentElement.style.overflow = prevOverflow;
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [isOpen, openerRef]);

  // Escape + focus trap
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (n) => n.offsetParent !== null || n === document.activeElement,
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && (document.activeElement === first || !panelRef.current.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, requestClose]);

  // After success: confirm, then continue to the existing thank-you step.
  useEffect(() => {
    if (status !== "success") return;
    successRef.current?.focus();
    const t = window.setTimeout(goToThankYou, 1800);
    return () => window.clearTimeout(t);
  }, [status, goToThankYou]);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackFormStart(); // structural event only, no field values
  };
  /** Re-validate the given fields (plus the shared "contact" rule) after a change or blur. */
  const refresh = (next: RegistrationValues, keys: FieldName[]) => {
    const found = validate(next);
    setErrors((prev) => {
      const out = { ...prev };
      for (const k of keys) out[k] = found[k];
      if (prev.contact || showSummary) out.contact = found.contact;
      return out;
    });
  };
  const setField = (k: TextField, v: string) => {
    markStarted();
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k] || showSummary) refresh(next, [k]);
  };
  const onBlur = (k: TextField) => {
    setTouched((t) => ({ ...t, [k]: true }));
    refresh(values, [k]);
  };
  const sessionOptions =
    schedule.state === "scheduled"
      ? [{ value: schedule.isoStart, label: `${schedule.longDate}, ${schedule.timeLabel}` }]
      : [{ value: NEXT_SESSION, label: "Next available session (date to be announced)" }];

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || status === "success") return;
    const found = validate(values);
    setErrors(found);
    setTouched(Object.fromEntries(FIELD_ORDER.map((k) => [k, true])));
    if (Object.keys(found).length) {
      setShowSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setShowSummary(false);
    submittingRef.current = true;
    setStatus("submitting");
    setServerError("");
    const result = await submitRegistration(values);
    submittingRef.current = false;
    if (result.ok) {
      trackLeadSubmitted();
      trackRegistrationConfirmed();
      setStatus("success");
    } else {
      setServerError(result.message);
      setStatus("error");
      requestAnimationFrame(() => serverErrorRef.current?.focus());
    }
  };

  const errorList = FIELD_ORDER.filter((k) => errors[k]);
  const submitLabel = "Reserve My Workshop Seat";
  const scheduleLine =
    schedule.state === "scheduled"
      ? `${schedule.longDate} · ${schedule.timeLabel} · ${workshop.durationMinutes} minutes, live`
      : `${workshop.durationMinutes}-minute live workshop · Next date to be announced`;

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/65 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) requestClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="relative flex max-h-[100dvh] w-full flex-col overflow-hidden rounded-t-[var(--radius-lg)] bg-surface shadow-2xl sm:max-h-[min(90dvh,860px)] sm:max-w-[34rem] sm:rounded-[var(--radius-lg)]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <div className="h-1.5 w-full shrink-0 bg-accent" aria-hidden="true" />
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 pb-4 pt-5 sm:px-7">
              <div>
                <p className="eyebrow text-accent">{workshop.name}</p>
                <h2 id={titleId} className="display mt-1 text-[2rem] text-ink sm:text-[2.25rem]">
                  Reserve your workshop seat
                </h2>
                <p id={descId} className="mt-2 text-[0.95rem] leading-snug text-ink-muted">
                  With {workshop.coachName}. {scheduleLine}.
                </p>
              </div>
              <button
                type="button"
                onClick={requestClose}
                disabled={status === "submitting"}
                className="-mr-2 -mt-1 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-sunk disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Close registration form"
              >
                <Close className="size-6" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-7">
              {status === "success" ? (
                <div role="status" aria-live="polite" className="py-6 text-center">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-ink-inverse">
                    <Check className="size-7" />
                  </span>
                  <h3 ref={successRef} tabIndex={-1} className="display mt-5 text-4xl text-ink outline-none">
                    You&rsquo;re registered
                  </h3>
                  <p className="mx-auto mt-3 max-w-sm text-ink-muted">
                    You&rsquo;re registered for the FitHappns workshop. Next, we&rsquo;ll show you your session
                    details and how to get the {schedule.state === "scheduled" ? "joining link" : "date and joining link"}.
                  </p>
                  <button
                    type="button"
                    onClick={goToThankYou}
                    className="mt-6 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] bg-ink px-6 font-display font-bold uppercase tracking-[0.06em] text-ink-inverse hover:bg-surface-dark-raised"
                  >
                    Continue <ArrowRight className="size-5" />
                  </button>
                  <p className="mt-3 text-sm text-ink-subtle">Taking you there automatically…</p>
                  <p className="mt-2 text-xs text-ink-subtle">Preview only: no details were sent or stored.</p>
                </div>
              ) : (
                <form noValidate onSubmit={onSubmit} aria-busy={status === "submitting"}>
                  {showSummary && errorList.length > 0 ? (
                    <div
                      ref={summaryRef}
                      tabIndex={-1}
                      role="alert"
                      aria-labelledby={`${uid}-summary`}
                      className="mb-5 rounded-[var(--radius-md)] border border-danger/40 bg-surface-accent-tint p-4 outline-none"
                    >
                      <p id={`${uid}-summary`} className="flex items-center gap-2 font-semibold text-danger">
                        <Alert className="size-5" /> Please check {errorList.length === 1 ? "1 field" : `${errorList.length} fields`}
                      </p>
                      <ul className="mt-2 space-y-1 pl-7 text-[0.95rem]">
                        {errorList.map((k) => (
                          <li key={k}>
                            <a href={`#${fid(FIELD_TARGET[k])}`} className="text-danger underline underline-offset-2">
                              {errors[k]}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {status === "error" && serverError ? (
                    <div
                      ref={serverErrorRef}
                      tabIndex={-1}
                      role="alert"
                      className="mb-5 flex gap-3 rounded-[var(--radius-md)] border border-danger/40 bg-surface-accent-tint p-4 text-[0.95rem] text-danger outline-none"
                    >
                      <Alert className="mt-0.5 size-5 shrink-0" />
                      <p>
                        <strong className="font-semibold">You are not registered yet.</strong> {serverError} Your
                        answers are still here.
                      </p>
                    </div>
                  ) : null}

                  <fieldset disabled={status === "submitting"} className="grid gap-4">
                    <legend className="sr-only">Your details</legend>
                    <p className="-mt-1 text-sm text-ink-muted">
                      Fields marked <span className="text-accent">*</span> are required.
                    </p>
                    <Field id={fid("name")} label="Full name" required error={errors.name}>
                      <input
                        id={fid("name")}
                        data-autofocus
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setField("name", e.target.value)}
                        onBlur={() => onBlur("name")}
                        {...inputA11y(fid("name"), errors.name, true)}
                        className={inputCls(!!errors.name)}
                      />
                    </Field>
                    <div
                      role="group"
                      aria-labelledby={`${uid}-contact-label`}
                      aria-describedby={errors.contact ? `${uid}-contact-error` : `${uid}-contact-hint`}
                      className="grid gap-4"
                    >
                      <div>
                        <p id={`${uid}-contact-label`} className="text-[0.95rem] font-semibold text-ink">
                          Email or mobile
                          <span className="text-accent" aria-hidden="true">
                            {" "}
                            *
                          </span>
                        </p>
                        <p id={`${uid}-contact-hint`} className="mt-0.5 text-sm text-ink-muted">
                          Give us at least one so we can send your joining details.
                        </p>
                        {errors.contact ? (
                          <p id={`${uid}-contact-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
                            <Alert className="mt-0.5 size-4 shrink-0" />
                            {errors.contact}
                          </p>
                        ) : null}
                      </div>
                      <Field id={fid("email")} label="Email address" error={errors.email}>
                        <input
                          id={fid("email")}
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          value={values.email}
                          onChange={(e) => setField("email", e.target.value)}
                          onBlur={() => onBlur("email")}
                          {...inputA11y(fid("email"), errors.email || errors.contact, false)}
                          className={inputCls(!!(errors.email || errors.contact))}
                        />
                      </Field>
                      <Field
                        id={fid("phone")}
                        label="Mobile number"
                        error={errors.phone}
                        hint="Indian numbers can be entered without +91."
                      >
                        <input
                          id={fid("phone")}
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={values.phone}
                          onChange={(e) => setField("phone", e.target.value)}
                          onBlur={() => onBlur("phone")}
                          {...inputA11y(fid("phone"), errors.phone || errors.contact, false, true)}
                          className={inputCls(!!(errors.phone || errors.contact))}
                        />
                      </Field>
                    </div>

                    <Field id={fid("session")} label="Session" required error={errors.session}>
                      <select
                        id={fid("session")}
                        name="session"
                        value={values.session}
                        onChange={(e) => setField("session", e.target.value)}
                        onBlur={() => onBlur("session")}
                        {...inputA11y(fid("session"), errors.session, true)}
                        className={`${inputCls(!!errors.session)} select-native`}
                      >
                        <option value="">Choose a session</option>
                        {sessionOptions.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <div className="rounded-[var(--radius-md)] bg-surface-alt p-4 text-sm leading-relaxed text-ink-muted">
                      <label className="flex min-h-11 cursor-pointer items-start gap-3 text-ink">
                        <input
                          id={fid("consent")}
                          type="checkbox"
                          name="consent"
                          checked={values.consent}
                          aria-required="true"
                          aria-invalid={errors.consent ? true : undefined}
                          aria-describedby={errors.consent ? `${fid("consent")}-error` : undefined}
                          onChange={(e) => {
                            markStarted();
                            const next = { ...values, consent: e.target.checked };
                            setValues(next);
                            if (errors.consent || showSummary) refresh(next, ["consent"]);
                          }}
                          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[var(--color-accent)]"
                        />
                        <span>
                          I agree that FitHappns may use these details to confirm my registration and send the joining
                          link and reminders for this workshop.
                          <span className="text-accent" aria-hidden="true">
                            {" "}
                            *
                          </span>
                        </span>
                      </label>
                      {errors.consent ? (
                        <p id={`${fid("consent")}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
                          <Alert className="mt-0.5 size-4 shrink-0" />
                          {errors.consent}
                        </p>
                      ) : null}
                    </div>
                  </fieldset>

                  <motion.button
                    type="submit"
                    whileTap={status === "submitting" ? undefined : { scale: 0.98 }}
                    disabled={status === "submitting"}
                    className="mt-6 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-accent px-6 font-display text-lg font-bold uppercase tracking-[0.06em] text-ink-inverse transition-colors hover:bg-accent-strong disabled:cursor-wait disabled:opacity-80"
                  >
                    {status === "submitting" ? (
                      <>
                        <Spinner className="size-5" /> Registering…
                      </>
                    ) : (
                      <>
                        {status === "error" ? "Try again" : submitLabel} <ArrowRight className="size-5" />
                      </>
                    )}
                  </motion.button>
                  <p className="sr-only" aria-live="polite">
                    {status === "submitting" ? "Submitting your registration" : ""}
                  </p>
                  <p className="mt-4 text-center text-sm leading-snug text-ink-muted">{workshop.offerNote}</p>
                  {schedule.state === "tba" ? (
                    <p className="mt-1 text-center text-sm leading-snug text-ink-muted">
                      The next session date will be shared with you once it is confirmed.
                    </p>
                  ) : null}
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

function inputCls(invalid: boolean) {
  return `block w-full min-h-12 rounded-[var(--radius-sm)] border bg-surface px-3.5 text-base text-ink transition-colors placeholder:text-ink-subtle focus:outline-none focus-visible:outline-none focus:border-ink focus:ring-2 focus:ring-ink/15 disabled:bg-surface-sunk ${
    invalid ? "border-danger" : "border-line-strong hover:border-ink-subtle"
  }`;
}

function inputA11y(id: string, error: string | undefined, required: boolean, hasHint = false) {
  const describedBy = [hasHint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return {
    "aria-invalid": error ? (true as const) : undefined,
    "aria-required": required || undefined,
    "aria-describedby": describedBy || undefined,
  };
}

function Field({
  id,
  label,
  required,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem] font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-accent" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
        {optional ? <span className="font-normal text-ink-muted"> (optional)</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
          <Alert className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
