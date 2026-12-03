import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { Check } from "@/components/icons";
import { site } from "@/content/site";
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
        <h1 className="display mt-2 text-5xl text-balance sm:text-7xl">You&rsquo;re registered.</h1>
        <p className="mt-4 max-w-xl text-xl leading-relaxed text-ink-inverse-muted">
          Your seat at the live FitHappns workshop with {workshop.coachName} is reserved.
        </p>
        <dl className="mt-8 grid max-w-2xl gap-x-8 gap-y-4 border-y border-line-dark py-5 sm:grid-cols-2">
          {[
            ["Workshop", `${workshop.name} with ${workshop.coachName}`],
            ["Date & time (IST)", schedule.state === "scheduled" ? `${schedule.longDate}, ${schedule.timeLabel}` : "To be announced"],
            ["Duration", `${workshop.durationMinutes} minutes`],
            ["Format", workshop.format],
          ].map(([t, v]) => (
            <div key={t}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-inverse-muted">{t}</dt>
              <dd className="mt-1 text-lg font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <section aria-labelledby="joining-title" className="mt-8 max-w-2xl">
          <h2 id="joining-title" className="font-display text-2xl font-bold tracking-[-0.02em]">How to join</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-lg leading-relaxed text-ink-inverse-muted marker:text-accent-on-dark">
            <li>
              {schedule.state === "scheduled"
                ? "We’ll send your joining link to the email or mobile number you gave us."
                : "Once the date is confirmed, we’ll send the date, time and joining link to the email or mobile number you gave us."}
            </li>
            <li>You&rsquo;ll get reminders 24 hours, 1 hour and 10 minutes before the session.</li>
            <li>Join from a phone or computer a few minutes early. No equipment is needed.</li>
          </ol>
          {schedule.state === "scheduled" ? (
            <a
              href={calendarUrl(schedule.isoStart)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center font-semibold underline decoration-accent-on-dark decoration-2 underline-offset-4"
            >
              Add to Google Calendar<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          {site.contact ? (
            <p className="mt-5 text-ink-inverse-muted">
              Need help? Contact us at{" "}
              {[site.contact.email, site.contact.phone].filter(Boolean).join(" or ")}.
            </p>
          ) : null}
        </section>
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
