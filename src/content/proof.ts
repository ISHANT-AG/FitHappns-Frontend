/**
 * COACHING TRANSFORMATIONS (section 03, "Belief").
 *
 * Source: the owner's "transform" deck (slides 2–5) and the developer handover
 * PDF (Dec 2026), which names Animesh, Vishal and Ratnakar as candidates and
 * allows a separate HbA1c example (Manish) only if verified.
 * Figures, roles and context lines are copied exactly from the deck.
 *
 * STILL REQUIRED BEFORE LAUNCH (handover PDF p.3):
 *   - written consent from each client for name, role, employer, figures and photos;
 *   - original dated reports for every lab value (redact personal identifiers);
 *   - confirmation of concurrent medical treatment (Vishal, Manish);
 *   - Ratnakar: photos/training records that support the strength outcome;
 *   - a verified "weight maintenance" case with 6- or 12-month follow-up records.
 *     None was supplied, so that slot is intentionally left empty — do not invent one.
 * No quotes, obstacles or intervention lines are shown: none were supplied, and
 * the brief forbids invented testimonials. Add them per case once approved.
 */
export const resultsDisclaimer = "Individual results vary.";
export const resultsContext =
  "These results come from personalised FitHappns coaching, not from attending the workshop alone. Coaching complements, and does not replace, medical care.";

export type Photo = { src: string; width: number; height: number };

export type Transformation = {
  id: string;
  /** Case number shown on the card, matching the outcome card it proves. */
  num: string;
  name: string;
  role: string;
  /** Matching dream-outcome label (same wording as the outcome card). */
  outcome: string;
  /** Result in large type (brief p.3 case titles). */
  result: string;
  /** The deck's own one-line context for the case, verbatim. */
  headline: string;
  /** Every metric on the deck slide, in the deck's order. */
  metrics: { label: string; value: string }[];
  /** The deck's own caveat for this case, verbatim. */
  note: string;
  before: Photo;
  after: Photo;
  /** Further real photos from the client, shown in the same row after "After". */
  extra?: (Photo & { label: string })[];
};

const img = (file: string, width: number, height: number): Photo => ({
  src: `/images/transformations/${file}`,
  width,
  height,
});

/** Ratnakar leads at the owner's request; the rest follow the outcome-card order (01, 03, 03). */
export const transformations: Transformation[] = [
  {
    id: "ratnakar",
    num: "04",
    name: "Kumar Ratnakar",
    role: "Working actor, Mumbai",
    outcome: "Strength and aesthetics",
    result: "A stronger physique",
    headline: "Fitness sometimes means gaining weight.",
    metrics: [
      { label: "Weight", value: "68 → 72 kg" },
      { label: "Duration", value: "16 weeks" },
    ],
    note: "Weight gain alone does not establish how much muscle was gained.",
    before: img("ratnakar-full-before.jpg", 676, 1968),
    after: img("ratnakar-full-after.jpg", 746, 2000),
    extra: [{ ...img("ratnakar-progress.jpg", 960, 1280), label: "Progress" }],
  },
  {
    id: "animesh",
    num: "01",
    name: "Animesh Kumar",
    role: "Software engineer, HCL",
    outcome: "Busy professionals",
    result: "8 kg in 12 weeks",
    headline: "A plan built to survive an office schedule.",
    metrics: [
      { label: "Weight", value: "82 → 74 kg" },
      { label: "Duration", value: "12 weeks" },
    ],
    note: "Reported individual result.",
    before: img("animesh-before.jpg", 345, 230),
    after: img("animesh-after.jpg", 345, 220),
  },
  {
    id: "vishal",
    num: "03",
    name: "Vishal Sinha",
    role: "Senior software engineer",
    outcome: "Metabolic health",
    result: "A better blood report",
    headline: "Lab markers, in context.",
    metrics: [
      { label: "Total cholesterol", value: "255 → 175" },
      { label: "LDL", value: "165 → 88" },
      { label: "Triglycerides", value: "260 → 140" },
      { label: "HDL", value: "38 → 49" },
      { label: "Weight", value: "76 → 74 kg" },
      { label: "Duration", value: "12 weeks" },
    ],
    note: "Lipids in mg/dL. Reported values; treatment and clinical factors may also contribute.",
    before: img("vishal-before.jpg", 332, 391),
    after: img("vishal-after.jpg", 288, 391),
  },
  {
    id: "manish",
    num: "03",
    name: "Manish Kumar Tiwari",
    role: "HR head, Upstox",
    outcome: "Metabolic health",
    result: "HbA1c 9.0% → 5.1%",
    headline: "Beyond weight: medical markers need clinical context.",
    metrics: [
      { label: "HbA1c", value: "9.0% → 5.1%" },
      { label: "Weight", value: "81 → 75 kg" },
      { label: "Duration", value: "12 weeks" },
    ],
    note: "Client-reported values. HbA1c may be affected by medication and medical care.",
    before: img("manish-before.jpg", 313, 278),
    after: img("manish-after.jpg", 323, 280),
  },
];
