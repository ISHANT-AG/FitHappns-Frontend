import { workshop } from "@/content/workshop";
import type { Schedule } from "@/lib/schedule";

/**
 * FAQ set from the developer handover PDF (section 07). Event answers come from
 * the schedule record; nothing unconfirmed (platform name, recording, handout)
 * is promised.
 */
export function getFaqs(schedule: Schedule) {
  const when =
    schedule.state === "scheduled"
      ? `${schedule.longDate} at ${schedule.timeLabel}`
      : "The next date and time (IST) will be announced once confirmed";

  return [
    {
      q: "Who is this for?",
      a: "Adults interested in fat loss, weight maintenance, better health habits or strength and physique.",
    },
    {
      q: "Do I need fitness experience?",
      a: "No. The session is designed to explain the fundamentals in simple language.",
    },
    {
      q: "Do I need to stop eating Indian food?",
      a: "No. The workshop discusses practical nutrition using familiar foods.",
    },
    {
      q: "Can I attend if I have diabetes or high cholesterol?",
      a: "You can learn general lifestyle principles. The session does not diagnose, prescribe or replace medical advice.",
    },
    {
      q: "How long is it and where is it hosted?",
      a: `It is a ${workshop.durationMinutes}-minute live online workshop. ${when}. Joining details are shared after you register.`,
    },
    {
      q: "Is it free or paid?",
      a: "The workshop is free to attend.",
    },
    {
      q: "Will I get a recording or handout?",
      a: "No recording or handout is promised at this stage. If materials are confirmed for your session, the details will be shared with registered attendees.",
    },
    {
      q: "Will I be asked to buy coaching?",
      a: workshop.coachingDisclosure,
    },
  ];
}
