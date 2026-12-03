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

  /** Hero supporting line (developer handover PDF, section 01). */
  promise:
    "In this live workshop, discover how to pursue sustainable fat loss, better health markers and a stronger, more confident body — even when life is busy.",

  /** Section 04 "Leave with a clearer way forward." (handover PDF, verbatim). */
  learnIntro:
    "Understand the principles that drive meaningful fitness progress, why familiar approaches can be hard to sustain, and how to create a strategy that works with your life.",
  lessons: [
    { title: "Time", body: "Learn how to fit food and movement into a demanding day without making fitness a second job." },
    { title: "Food", body: "Understand energy balance, food portions and how familiar Indian meals can fit into your goals." },
    { title: "Consistency", body: "Discover practical ways to respond to setbacks, travel, social commitments and changing routines." },
    { title: "Individual needs", body: "Understand why starting point, age, health and preferences matter when setting goals." },
    { title: "Knowing vs doing", body: "Learn why information alone is not enough, and how planning and feedback can help you act consistently." },
    { title: "Health markers", body: "Understand the role of nutrition and activity in metabolic health, alongside appropriate medical care." },
    { title: "Next steps", body: "See how a personalised coaching system works and decide what support is appropriate for you." },
  ],

  /** What registration includes. Only items confirmed on the live site; no recording, certificate or consultation. */
  includes: [
    "Access to the confirmed live workshop session",
    "The educational content described on this page",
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
