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
 * No quotes are shown because no approved client quotes were supplied.
 */
export const resultsDisclaimer = "Individual results vary. Examples are not a promise of identical outcomes.";

export type Transformation = {
  id: string;
  name: string;
  role: string;
  /** Which outcome card this example belongs to (same order as the outcome cards). */
  outcome: string;
  headline: string;
  weight: string;
  duration: string;
  markers?: { label: string; value: string }[];
  /** The deck's own caveat for this case, verbatim. */
  note: string;
  before: { src: string; position?: string };
  after: { src: string; position?: string };
};

const img = (file: string) => `/images/transformations/${file}`;

export const transformations: Transformation[] = [
  {
    id: "animesh",
    name: "Animesh Kumar",
    role: "Software engineer, HCL",
    outcome: "Busy professional",
    headline: "A plan built to survive an office schedule.",
    weight: "82 → 74 kg",
    duration: "12 weeks",
    note: "Reported individual result.",
    before: { src: img("animesh-before.jpg"), position: "50% 30%" },
    after: { src: img("animesh-after.jpg"), position: "50% 30%" },
  },
  {
    id: "vishal",
    name: "Vishal Sinha",
    role: "Senior software engineer",
    outcome: "Metabolic health",
    headline: "Lab markers, in context.",
    weight: "76 → 74 kg",
    duration: "12 weeks",
    markers: [
      { label: "Total cholesterol", value: "255 → 175" },
      { label: "LDL", value: "165 → 88" },
      { label: "Triglycerides", value: "260 → 140" },
      { label: "HDL", value: "38 → 49" },
    ],
    note: "Lipids in mg/dL. Reported values; treatment and clinical factors may also contribute.",
    before: { src: img("vishal-before.jpg"), position: "50% 0%" },
    after: { src: img("vishal-after.jpg"), position: "50% 0%" },
  },
  {
    id: "manish",
    name: "Manish Kumar Tiwari",
    role: "HR head, Upstox",
    outcome: "Metabolic health",
    headline: "Beyond weight: medical markers need clinical context.",
    weight: "81 → 75 kg",
    duration: "12 weeks",
    markers: [{ label: "HbA1c", value: "9.0% → 5.1%" }],
    note: "Client-reported values. HbA1c may be affected by medication and medical care.",
    before: { src: img("manish-before.jpg"), position: "50% 40%" },
    after: { src: img("manish-after.jpg"), position: "50% 40%" },
  },
  {
    id: "ratnakar",
    name: "Kumar Ratnakar",
    role: "Working actor, Mumbai",
    outcome: "Strength & aesthetics",
    headline: "Fitness sometimes means gaining weight.",
    weight: "68 → 72 kg",
    duration: "16 weeks",
    note: "Weight gain alone does not establish how much muscle was gained.",
    before: { src: img("ratnakar-before.jpg"), position: "50% 0%" },
    after: { src: img("ratnakar-after.jpg"), position: "50% 0%" },
  },
];
