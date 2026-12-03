/**
 * Section 02 "What would you like to change?" — four outcome cards, copy from the
 * developer handover PDF (Dec 2026). Each one sells the value of attending; none
 * promises that the workshop itself delivers a physical result.
 * `resultId` links to the matching transformation (same order); maintenance has
 * no verified case yet, so it has none.
 */
export type Outcome = {
  id: "busy-professionals" | "repeated-dieting" | "metabolic-health" | "strength";
  label: string;
  title: string;
  body: string;
  note?: string;
  resultId?: string;
};

export const outcomes: Outcome[] = [
  {
    id: "busy-professionals",
    label: "Busy professionals",
    title: "Discover how to pursue 8–10 kg of weight loss in 12 weeks.",
    body: "Learn how to make nutrition and exercise fit a demanding career, with realistic targets and without giving up familiar foods.",
    note: "For suitable starting points; the workshop teaches a strategy, not a guaranteed result.",
    resultId: "animesh",
  },
  {
    id: "repeated-dieting",
    label: "Repeated dieting",
    title: "Learn how to lose fat without starting over again.",
    body: "Understand why restrictive diets are hard to sustain and how to build a plan that supports lasting weight management.",
  },
  {
    id: "metabolic-health",
    label: "Metabolic health",
    title: "Understand how to work towards a better blood report.",
    body: "Learn how food, activity and weight management can support blood sugar and cholesterol, in partnership with medical care.",
    resultId: "vishal",
  },
  {
    id: "strength",
    label: "Strength & aesthetics",
    title: "Discover how to rebuild strength, energy and a better physique.",
    body: "Learn the fundamentals of progressive training, recovery and nutrition, and how to begin from your current fitness level.",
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
