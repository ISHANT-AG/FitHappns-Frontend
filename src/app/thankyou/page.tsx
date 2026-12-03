import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { Check } from "@/components/icons";
import { workshop } from "@/content/workshop";
import { getSchedule } from "@/lib/get-schedule";
import { ThankYouActions } from "./ThankYouActions";

/**
 * Standalone stand-in for the live app's /thankyou page (keeps its message).
 * When merged into the main app, keep the existing /thankyou implementation.
 */
export const metadata: Metadata = {
  title: "You’re registered",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage() {
  const schedule = await getSchedule();
  return (
    <main className="on-dark flex min-h-dvh flex-col bg-surface-dark text-ink-inverse">
      <div className="container-page flex h-16 items-center">
        <Logo height={30} />
      </div>
      <div className="container-page flex flex-1 flex-col justify-center py-16">
        <span className="flex size-14 items-center justify-center rounded-full bg-accent-on-dark">
          <Check className="size-7" />
        </span>
        <p className="eyebrow mt-6 text-accent-on-dark">Registration confirmed</p>
        <h1 className="display mt-2 text-5xl text-balance sm:text-7xl">
          You&rsquo;re registered for the FitHappns workshop.
        </h1>
        <dl className="mt-8 grid max-w-2xl gap-x-8 gap-y-4 border-y border-line-dark py-5 sm:grid-cols-2">
          {[
            ["Workshop", `${workshop.name} with ${workshop.coachName}`],
            ["Date & time", schedule.state === "scheduled" ? `${schedule.longDate}, ${schedule.timeLabel}` : "To be announced"],
            ["Duration", `${workshop.durationMinutes} minutes`],
            ["Format", workshop.format],
          ].map(([t, v]) => (
            <div key={t}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-inverse-muted">{t}</dt>
              <dd className="mt-1 text-lg font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-inverse-muted">
          {schedule.state === "scheduled"
            ? "Your joining link and reminders will be shared with you before the session."
            : "The next session date is still to be confirmed. The date, joining link and reminders will be shared with you once it is."}
        </p>
        {schedule.state === "scheduled" ? (
          <a
            href={calendarUrl(schedule.isoStart)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center self-start font-semibold underline decoration-accent-on-dark decoration-2 underline-offset-4"
          >
            Add to Google Calendar<span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
        <ThankYouActions />
      </div>
    </main>
  );
}

function calendarUrl(isoStart: string) {
  const start = new Date(isoStart);
  const end = new Date(start.getTime() + workshop.durationMinutes * 60_000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${workshop.name} (FitHappns)`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: "Live online FitHappns workshop. Joining link is shared before the session.",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
