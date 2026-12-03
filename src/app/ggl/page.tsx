import type { Metadata } from "next";
import { getFaqs } from "@/content/faqs";
import { coach, site } from "@/content/site";
import { workshop } from "@/content/workshop";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/motion";
import { RegistrationDialog } from "@/components/registration/RegistrationDialog";
import { RegistrationProvider } from "@/components/registration/RegistrationProvider";
import { Bonuses } from "@/components/sections/Bonuses";
import { Coach } from "@/components/sections/Coach";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Mechanism } from "@/components/sections/Mechanism";
import { Outcomes } from "@/components/sections/Outcomes";
import { Results } from "@/components/sections/Results";
import { Workshop } from "@/components/sections/Workshop";
import { StickyCta } from "@/components/StickyCta";
import { getSchedule } from "@/lib/get-schedule";
import type { Schedule } from "@/lib/schedule";

const title = `${workshop.name}: Free Live Online Fitness Workshop with Kshitij Roy`;

export const metadata: Metadata = {
  title,
  description: site.description,
  alternates: { canonical: site.canonicalPath },
  openGraph: {
    type: "website",
    url: site.canonicalPath,
    siteName: site.brand,
    title: `${site.brand}: The body you’ve always wanted. The health you’ve been missing.`,
    description: site.description,
    images: [{ url: site.ogImage, alt: `${coach.name}, coach and founder of FitHappns` }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand}: The body you’ve always wanted. The health you’ve been missing.`,
    description: site.description,
    images: [site.ogImage],
  },
};

/** Structured data only for facts on the page. No Event markup unless a future date is confirmed. */
function jsonLd(schedule: Schedule) {
  const org = {
    "@type": "Organization",
    name: site.brand,
    url: `${site.origin}${site.canonicalPath}`,
    slogan: site.brandLine,
    founder: { "@type": "Person", name: coach.name },
  };
  if (schedule.state !== "scheduled") return { "@context": "https://schema.org", ...org };
  const start = new Date(schedule.isoStart);
  const end = new Date(start.getTime() + workshop.durationMinutes * 60_000);
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "Event",
        name: workshop.name,
        description: workshop.promise,
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        eventStatus: "https://schema.org/EventScheduled",
        isAccessibleForFree: true,
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        organizer: { "@type": "Organization", name: site.brand, url: site.origin },
        performer: { "@type": "Person", name: coach.name },
      },
    ],
  };
}

export default async function GglPage() {
  const schedule = await getSchedule();
  const faqs = getFaqs(schedule);

  return (
    <MotionProvider>
      <RegistrationProvider schedule={schedule}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(schedule)).replace(/</g, "\\u003c") }}
        />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <div id="page-root">
          <a
            href="#main"
            className="sr-only z-[70] rounded-sm bg-surface px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {/* Order fixed by the Workshop Outcome-First brief (p.8): dream outcomes → matched evidence →
                process → founder/video → value → reassurance → action. Do not rearrange without approval. */}
            <Hero schedule={schedule} />
            <Outcomes />
            <Results />
            <Mechanism />
            <Coach />
            <Workshop schedule={schedule} />
            <Bonuses />
            <Faq items={faqs} />
            <FinalCta schedule={schedule} />
          </main>
          <Footer />
        </div>
        <StickyCta />
        <RegistrationDialog />
      </RegistrationProvider>
    </MotionProvider>
  );
}
