/**
 * Section 02 "Dream outcomes" — the four cards from the Workshop Outcome-First
 * developer brief (Dec 2026, p.2), verbatim and in this order. Outcome headlines
 * must dominate; never replace them with "learn / discover / understand".
 * `resultId` links each card to its matching client evidence in Results.
 * "Repeated weight regain" has no verified maintenance case yet, so no link.
 */
export type Outcome = {
  id: "busy-professionals" | "weight-regain" | "metabolic-health" | "strength";
  label: string;
  title: string;
  body: string;
  /** Marks the headline with the footnote asterisk. */
  footnote?: boolean;
  resultId?: string;
};

export const outcomesFootnote =
  "An aspirational 12-week target for suitable clients, not a universal promise. Health improvements vary; coaching complements medical care. The workshop is a starting point, not a 12-week treatment or coaching programme.";

export const outcomes: Outcome[] = [
  {
    id: "busy-professionals",
    label: "Busy professionals",
    title: "8–10 kilos lighter in 12 weeks.",
    footnote: true,
    body: "Fit into your old clothes again. Look fitter, feel more confident and keep the career and lifestyle you’ve worked hard to build.",
    resultId: "animesh",
  },
  {
    id: "weight-regain",
    label: "Repeated weight regain",
    title: "Lose the weight. Keep it off.",
    body: "End the cycle of starting over. Enjoy your favourite foods without returning to restrictive crash diets.",
  },
  {
    id: "metabolic-health",
    label: "Metabolic health",
    title: "Better blood sugar. Healthier cholesterol.",
    body: "A healthier future with more energy, greater peace of mind and measurable improvements you can see in your blood reports.",
    resultId: "vishal",
  },
  {
    id: "strength",
    label: "Strength and aesthetics",
    title: "Feel younger. Look stronger.",
    body: "Build a leaner, more athletic physique. Reclaim your strength, energy and physical confidence.",
    resultId: "ratnakar",
  },
];

/* Not shown on the page since the Dec 2026 handover (not in its section order). Kept for reference. */
/** Original "If this sounds like you" statements, verbatim, paired with the matching workshop lesson. */
export const recognition = [
  {
    obstacle: "Your workday is full, and fitness keeps getting pushed to Monday.",
    response: "Find a training approach for a 20-minute, 40-minute or one-hour window.",
  },
  {
    obstacle: "You want to get fitter while keeping the food you already enjoy.",
    response: "Understand calories, portions and the food you already eat.",
  },
  {
    obstacle: "You start strong, then deadlines or travel interrupt your routine.",
    response: "Make exercise easier to return to with enjoyment and accountability.",
  },
  {
    obstacle: "You wonder why the same plan seems to work differently for you.",
    response: "Understand why your starting point and personal context matter.",
  },
  {
    obstacle: "You know the basics, but need a clearer way to follow through.",
    response: "Choose a practical next step and bring your questions to the live Q&A.",
  },
] as const;

/** Principles from the coach's own Fit Professional workshop decks. */
export const principles = [
  {
    title: "Start with the time you have",
    body: "“I have no time” means the plan becomes smaller, not that it disappears. A 20-minute window is a real window.",
  },
  {
    title: "Keep your kitchen. Change the amounts.",
    body: "Rice, roti, dal, curd and sabzi can stay. Understanding calories and portions changes the outcome.",
  },
  {
    title: "Losing weight is not always losing fat",
    body: "Protein, strength training and recovery help you keep muscle while you lose fat. Health is bigger than one number on a scale.",
  },
  {
    title: "A plan has to survive your Wednesday",
    body: "Knowing is not the same as doing. A good plan must work on a chaotic weekday, not just look impressive on Sunday.",
  },
] as const;
