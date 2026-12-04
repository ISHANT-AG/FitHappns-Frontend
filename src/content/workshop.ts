/**
 * SINGLE SOURCE OF TRUTH for the workshop offer and schedule.
 *
 * To announce the next workshop, set `nextSession` (IST, 24h time), e.g.
 *   nextSession: { date: "2027-01-10", time: "11:00" }
 * The page switches from "date to be announced" to the scheduled state
 * automatically, and back again once that start time has passed.
 */
export type WorkshopSession = {
  /** YYYY-MM-DD in India Standard Time */
  date: string;
  /** HH:mm, 24-hour, India Standard Time */
  time: string;
};

export const workshop = {
  name: "The Fit Professional",
  coachName: "Kshitij Roy",
  format: "Live online",
  durationMinutes: 120,
  isFree: true,
  includesLiveQA: true,
  timezoneLabel: "IST",
  timeZone: "Asia/Kolkata",

  /** Confirmed upcoming session. `null` = not yet confirmed → "to be announced". */
  nextSession: null as WorkshopSession | null,

  /**
   * Last session advertised on the live site (audit record only).
   * Never rendered as upcoming. Source: fithappns.com/ggl + /api/workshop-community-link.
   */
  previousSession: { date: "2026-11-29", time: "11:00" } satisfies WorkshopSession,

  /** Hero copy (Workshop Outcome-First brief, p.1, verbatim). */
  heroLines: [
    "The body you’ve always wanted.",
    "The health you’ve been missing.",
    "The confidence you’ve been waiting for.",
  ],
  heroSub: "Without giving up your favourite foods, your career or the life you’ve worked so hard to build.",
  supportingLine: "Your transformation starts here. Join the live FitHappns workshop with Kshitij Roy.",
  /** Used for metadata / structured data. */
  promise:
    "Your transformation starts here. Join the live FitHappns workshop with Kshitij Roy: the body, health and confidence you want, without giving up your favourite foods, your career or your life.",

  /** Section 04 "The Last First Day" (client change list, Dec 2026, verbatim). */
  lastFirstDay: {
    title: "The Last First Day",
    subtitle: "Make this the last time you have to start over.",
    points: [
      { lead: "We understand", text: "the psychological, emotional and lifestyle barriers that have held you back." },
      { lead: "We address", text: "the underlying reasons behind your struggles with diet, exercise and consistency." },
      { lead: "We design", text: "a personalised nutrition and workout strategy around your preferences, lifestyle and goals." },
      { lead: "We guide", text: "you through consistent execution, making necessary adjustments to achieve sustainable results." },
    ],
    closing:
      "Because lasting transformation isn’t about trying harder. It’s about addressing what has stopped you from succeeding before.",
  },

  /** Founder video script (brief pp.4–5). Opening line shown on the video thumbnail. */
  videoOpening:
    "Imagine being lighter, stronger and more confident a few months from now. Imagine your clothes fitting better, your energy returning and your health moving in the right direction.",

  /** Core offer (brief p.5, verbatim). */
  offerTitle: "Your next chapter begins here.",
  offerBody:
    "Join Kshitij Roy for a live FitHappns workshop focused on the four transformations you’ve seen. Bring your goals and questions. Leave with a clearer next step toward the body and health you want.",

  /** Coaching commitment (brief p.6). */
  commitment:
    "We personalise your strategy, review your progress and adapt when circumstances change.",

  /** What registration includes. Only items confirmed on the live site; no recording, certificate or consultation. */
  includes: [
    "Access to the confirmed live workshop session",
    "A clearer next step toward the body and health you want",
    "Live Q&A with Kshitij",
  ],

  /** Coaching invitation (client change list, Dec 2026, verbatim). */
  coachingTitle: "Begin your transformation with us.",
  coachingBody: "Sign up for personalised coaching for your transformation.",
} as const;
