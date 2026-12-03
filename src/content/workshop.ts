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

  /** Section 04 mechanism (brief p.4). This is the coaching approach, not workshop content. */
  mechanismTitle: "Your life doesn’t need to fit into a fitness plan.",
  mechanismBody:
    "Your fitness plan needs to fit into your life. Personalised nutrition, training and support that adapt to your work, family, food preferences and goals.",
  mechanismSteps: [
    "Assess your starting point",
    "Personalise familiar foods",
    "Train around your schedule",
    "Review progress weekly",
    "Adapt when life changes",
    "Build skills for lasting maintenance",
  ],

  /** Founder video script (brief pp.4–5). Opening line shown on the video thumbnail. */
  videoOpening:
    "Imagine being lighter, stronger and more confident a few months from now. Imagine your clothes fitting better, your energy returning and your health moving in the right direction.",

  /** Core offer (brief p.5, verbatim). */
  offerTitle: "Your next chapter begins here.",
  offerBody:
    "Join Kshitij Roy for a live FitHappns workshop focused on the four transformations you’ve seen. Bring your goals and questions. Leave with a clearer next step toward the body and health you want.",

  /** Coaching commitment (brief p.6). No guarantee is published until terms are approved. */
  commitment:
    "We personalise your strategy, review your progress and adapt when circumstances change.",

  /** What registration includes. Only items confirmed on the live site; no recording, certificate or consultation. */
  includes: [
    "Access to the confirmed live workshop session",
    "A clearer next step toward the body and health you want",
    "Live Q&A with Kshitij",
  ],

  /** Required disclosure (handover PDF, sections 06 and 07). */
  coachingDisclosure:
    "The session includes an introduction to optional personalised FitHappns coaching. There is no obligation to enrol.",
  offerNote:
    "Free educational workshop. Includes an introduction to optional paid coaching, with no obligation to enrol.",
  coachingNote:
    "For people who want individual guidance, FitHappns offers personalised coaching. It is separate from the workshop, it is paid, and joining is entirely optional.",
} as const;
