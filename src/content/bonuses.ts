/**
 * NOTE (Dec 2026 handover): the page now shows `lifestyleLibrary` below instead.
 * The handover says these resources belong to paid coaching, not workshop
 * registration. The original 12 bonuses are kept here for reference only.
 *
 * All 12 workshop bonuses, migrated verbatim from fithappns.com/ggl
 * (title, tagline, full resource title, "What's inside" items).
 * Source label on every card: "Included for FREE".
 * Delivery method/timing is NOT stated on the source, so none is promised here.
 */
export type Bonus = {
  number: number;
  title: string;
  tagline: string;
  fullTitle: string;
  inside: string[];
};

export const bonuses: Bonus[] = [
  {
    number: 1,
    title: "15-Minute Workout Blueprint",
    tagline: "Make a short workout fit your busiest day.",
    fullTitle: "The 15-Minute Busy Professional Workout Blueprint",
    inside: [
      "15-minute daily routines",
      "Beginner to advanced variations",
      "No-equipment home exercises",
      "Weekly workout schedule",
    ],
  },
  {
    number: 2,
    title: "Indian Fat-Loss Meal Planner",
    tagline: "Plan familiar meals with clearer portions.",
    fullTitle: "The Indian Fat-Loss Meal Planner",
    inside: [
      "7-day Indian meal plan",
      "Vegetarian and non-vegetarian options",
      "Meals and snacks",
      "Portion guide and practical alternatives",
    ],
  },
  {
    number: 3,
    title: "50 Smart Food Swaps",
    tagline: "Make healthier choices without losing favourites.",
    fullTitle: "The 50 Smart Food Swaps Cheat Sheet",
    inside: [
      "Smarter drink and snack choices",
      "Alternatives to fried foods",
      "Restaurant ordering tips",
      "Swaps that keep favourite foods in your life",
    ],
  },
  {
    number: 4,
    title: "Desk Job Fitness Rescue Kit",
    tagline: "Move better through long working hours.",
    fullTitle: "The Desk Job Fitness Rescue Kit",
    inside: [
      "5-minute desk mobility routine",
      "Neck, shoulder and back mobility",
      "Movement breaks for working hours",
      "Sitting-time interruption tracker",
    ],
  },
  {
    number: 5,
    title: "Travel-Proof Fitness Blueprint",
    tagline: "Keep your routine going wherever work takes you.",
    fullTitle: "The Travel-Proof Fitness Blueprint",
    inside: [
      "Hotel-room workout routine",
      "Airport food choices",
      "Restaurant eating guide",
      "Routines for business trips",
    ],
  },
  {
    number: 6,
    title: "30-Day Consistency Tracker",
    tagline: "Build a routine you can keep returning to.",
    fullTitle: "The 30-Day Fitness Consistency Tracker",
    inside: [
      "Daily workout and movement tracker",
      "Water intake tracking",
      "Sleep tracking",
      "Weekly progress review",
    ],
  },
  {
    number: 7,
    title: "Eating Out Without Guilt",
    tagline: "Enjoy restaurants and social meals with confidence.",
    fullTitle: "The Eating Out Without Guilt Guide",
    inside: [
      "Smarter restaurant orders",
      "Practical food choices",
      "Managing buffet meals",
      "Online food-ordering guide",
    ],
  },
  {
    number: 8,
    title: "Better Sleep & Recovery",
    tagline: "Give your body room to rest and recover.",
    fullTitle: "The Better Sleep & Recovery Blueprint",
    inside: [
      "Sleep hygiene checklist",
      "Evening routine",
      "Caffeine timing guide",
      "Everyday recovery habits",
    ],
  },
  {
    number: 9,
    title: "Smart Grocery Checklist",
    tagline: "Bring home the building blocks of better meals.",
    fullTitle: "The Smart Grocery Shopping Checklist",
    inside: [
      "Weekly grocery list",
      "Protein-rich foods and snacks",
      "Pantry stocking guide",
      "How to read nutrition labels",
    ],
  },
  {
    number: 10,
    title: "Body Transformation Tracker",
    tagline: "See progress beyond the weighing scale.",
    fullTitle: "The Body Transformation Progress Tracker",
    inside: [
      "Waist and weight tracking",
      "Progress photo schedule",
      "Energy and fitness assessment",
      "Monthly progress review",
    ],
  },
  {
    number: 11,
    title: "25 High-Protein Indian Snacks",
    tagline: "Make everyday snacking work for your goals.",
    fullTitle: "The 25 High-Protein Indian Snacks Guide",
    inside: [
      "Vegetarian and non-vegetarian options",
      "Office-friendly snacks",
      "Quick recipes",
      "Approximate protein per serving",
    ],
  },
  {
    number: 12,
    title: "Zero-Gym Home Fitness Guide",
    tagline: "Start at home with what you already have.",
    fullTitle: "The Zero-Gym Home Fitness Guide",
    inside: [
      "Home workout setup",
      "Bodyweight exercises",
      "Resistance band exercises",
      "Beginner-friendly workout combinations",
    ],
  },
];

/** Presentation grouping by the problem each resource helps solve. */
export const bonusGroups = [
  {
    id: "train",
    title: "Train in the time you have",
    description: "Short, equipment-light sessions for desks, hotel rooms and home.",
    numbers: [1, 4, 5, 12],
  },
  {
    id: "eat",
    title: "Eat familiar food, smarter",
    description: "Indian meals, snacks, swaps and restaurant choices with clearer portions.",
    numbers: [2, 3, 7, 9, 11],
  },
  {
    id: "consistency",
    title: "Stay consistent and recover",
    description: "Track habits and progress beyond the scale, and recover well.",
    numbers: [6, 8, 10],
  },
] as const;

export const bonusIntro =
  "Make your next step easier with practical guides, ready-to-use planners and trackers built around a busy life.";
export const bonusOutro =
  "From a quick home workout to your next restaurant meal, keep a practical resource close at hand.";

/**
 * "The FitHappns Lifestyle Library": 12 proposed coaching resources from the
 * developer handover PDF (section 06). These are coaching-programme resources,
 * NOT workshop-registration gifts, and must be labelled that way.
 * `icon` keys map to cover art in src/components/BonusIcons.tsx.
 */
/** Section 06 (Workshop Outcome-First brief, p.6). */
export const libraryTitle = "Fitness that goes wherever life takes you.";
export const libraryIntro =
  "Your fitness shouldn’t disappear when you travel, eat out or have a demanding week. The FitHappns Lifestyle Library supports your transformation wherever life takes you.";
/**
 * The brief allows "₹12,000 combined value" only once the value is supportable
 * and all resources exist. Until then it must read "12 resources included with coaching."
 */
export const libraryValueLine = "12 resources included with coaching.";
export const libraryEligibility =
  "Included only with eligible paid FitHappns coaching. Not part of workshop registration.";

export const lifestyleLibrary = [
  { title: "Indian Nutrition Handbook", category: "Nutrition", value: "Build meals around familiar foods.", icon: 1 },
  { title: "Home Workout Blueprint", category: "Training", value: "Train with minimal equipment.", icon: 11 },
  { title: "Travel Workout Guide", category: "Training", value: "Exercise on the move.", icon: 4 },
  { title: "Travel Nutrition Guide", category: "Nutrition", value: "Eat well away from home.", icon: "travelFood" },
  { title: "Dining Out Handbook", category: "Eating out", value: "Manage restaurant and social meals.", icon: 6 },
  { title: "Indian Protein Handbook", category: "Nutrition", value: "Find practical protein sources.", icon: 10 },
  { title: "Smart Grocery Guide", category: "Nutrition", value: "Shop with purpose.", icon: 8 },
  { title: "Busy Professional’s Meal Prep Guide", category: "Nutrition", value: "Simplify food preparation.", icon: "mealPrep" },
  { title: "Food Substitution Guide", category: "Nutrition", value: "Swap foods without losing direction.", icon: 2 },
  { title: "Consistency Handbook", category: "Habits", value: "Navigate setbacks and habits.", icon: 5 },
  { title: "Festival & Social Eating Guide", category: "Eating out", value: "Enjoy celebrations with flexibility.", icon: "festive" },
  { title: "Weight Maintenance Blueprint", category: "Habits", value: "Build skills for life after fat loss.", icon: 9 },
] as const;
