import { workshop, type WorkshopSession } from "@/content/workshop";

export type Schedule =
  | {
      state: "scheduled";
      isoStart: string;
      /** e.g. "Sunday, 10 January 2027" */
      longDate: string;
      /** e.g. "10 Jan 2027" */
      shortDate: string;
      /** e.g. "11:00 AM IST" */
      timeLabel: string;
    }
  | { state: "tba" };

const IST_OFFSET = "+05:30";

export function sessionStart(session: WorkshopSession): Date {
  return new Date(`${session.date}T${session.time}:00${IST_OFFSET}`);
}

/**
 * Pure: resolves what the page may truthfully say about the next workshop.
 * A missing, malformed or past session always resolves to "tba".
 */
export function resolveSchedule(
  now: Date,
  session: WorkshopSession | null = workshop.nextSession,
): Schedule {
  if (!session) return { state: "tba" };
  const start = sessionStart(session);
  if (Number.isNaN(start.getTime()) || start.getTime() <= now.getTime()) {
    return { state: "tba" };
  }
  const tz = workshop.timeZone;
  const longDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: tz,
  }).format(start);
  const shortDate = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: tz,
  }).format(start);
  const time = new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: tz,
  })
    .format(start)
    .toUpperCase();
  return {
    state: "scheduled",
    isoStart: start.toISOString(),
    longDate,
    shortDate,
    timeLabel: `${time} ${workshop.timezoneLabel}`,
  };
}

/** One primary label and destination throughout (handover PDF). Same in both states. */
export function ctaLabels(_schedule: Schedule) {
  void _schedule;
  return { primary: "Reserve My Workshop Seat", short: "Reserve My Workshop Seat" };
}
