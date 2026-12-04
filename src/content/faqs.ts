import { workshop } from "@/content/workshop";
import type { Schedule } from "@/lib/schedule";

/**
 * FAQ set required by the Workshop Outcome-First brief (p.7): who, format,
 * length, fee, equipment, personalised coaching, medical conditions.
 * Event answers come from the schedule record; nothing unconfirmed (platform
 * name, recording, handout) is promised.
 */
export function getFaqs(schedule: Schedule) {
  const when =
    schedule.state === "scheduled"
      ? `The next session is on ${schedule.longDate} at ${schedule.timeLabel}.`
      : "The next date and time (IST) will be announced once confirmed.";

  return [
    {
      q: "Who is this for?",
      a: "Adults who want to lose weight, stop regaining it, improve health markers such as blood sugar and cholesterol, or get stronger and fitter, especially if work and family leave little spare time.",
    },
    {
      q: "What is the format?",
      a: `A live online workshop with Kshitij Roy, followed by live Q&A. Bring your goals and questions. ${when} Joining details are shared after you register.`,
    },
    {
      q: "How long is it?",
      a: `About ${workshop.durationMinutes} minutes, including Q&A.`,
    },
    {
      q: "What is the fee?",
      a: "The workshop is free to attend.",
    },
    {
      q: "Do I need equipment?",
      a: "No. You only need a phone or computer with an internet connection to join the live session.",
    },
    {
      q: "Is personalised coaching included?",
      a: "The workshop gives you a clear next step. If you want a plan built around you, you can sign up for personalised FitHappns coaching, with your own nutrition and training strategy and regular reviews.",
    },
    {
      q: "Can I attend with a medical condition?",
      a: "Yes. FitHappns clients have included people working on high blood sugar, high cholesterol, thyroid and PCOS. Keep your doctor in the loop as you make changes.",
    },
  ];
}
