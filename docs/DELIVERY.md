# Delivery report: FitHappns /ggl redesign

## Design direction

**Athletic editorial, in FitHappns red, black and white.** Bricolage Grotesque throughout, the same typeface the live fithappns.com/ggl page uses (headings 700 weight with tight -0.035em tracking, small uppercase eyebrows). Instrument Serif italic (also from the live page) is used for one emphasised phrase per key headline and for the numbered lists. Switched from Barlow at the client's request. The page alternates white, pale grey, near-black and one full red band, so each step of the story has its own surface. Red is used for action and emphasis only, not as wallpaper. Geometry is crisp (4–14px radii, hairline dividers, numbered lists) rather than a wall of rounded cards. Each section has a different structure: tabs, two-column obstacle→lesson rows, a 2×2 principle grid, a timeline, a photo + stats split, an offer "ticket", a bonus card grid and a sticky-heading FAQ.

The only imagery is real: the coach portrait used as the live site's hero/OG image, the gym photo the live site labels "Kshitij Roy training in the gym", and the real wordmark.

## How the narrative flows

1. **Outcome first (hero)**: "Leaner. Healthier. Stronger. Without your life revolving around fitness." It names the three goals (8–10 kg fat loss, blood-sugar and cholesterol habits, strength and muscle) and positions the free 120-minute workshop as the starting point, with one CTA.
2. **Outcome clarity (dark tabs)**: each goal shows what it looks like day to day, what the approach focuses on, and an honest note (goal ≠ guarantee, medical care stays with your doctor, muscle takes months).
3. **Recognition**: the five original "sounds like you" statements, each matched to the workshop lesson that addresses it.
4. **Belief**: four principles from the coach's own workshop decks, then a four-step "how it works" timeline that separates the free workshop from optional coaching.
5. **Coach**: Kshitij Roy, his original bio, 400+ clients, 4 years at FITTR, and a line in his own words.
6. **Offer**: The Fit Professional (live, 120 min, free, date state, live Q&A, what you'll learn). A clear statement that 120 minutes is the session length, not a transformation timeline. Side-by-side workshop vs optional 12-week coaching.
7. **Bonuses**: all 12 as cover-style cards modelled on the live page (dark dotted cover with red glow, vertical "BONUS 01" tag, line icon, "Included for FREE"), each expandable to its full "What's inside". Grid is 6 / 4 / 3 / 2 columns by width.
8. **FAQs**, then a **final red CTA** that recaps who it's for and what happens after clicking.

## Palette tokens (verified in live CSS)

| Token | Value | Use |
|---|---|---|
| `--fh-red` → `accent`, `surface-accent` | `#DA382A` | Brand red on light surfaces, primary buttons, final band (live `.ggl-lp --red`) |
| `--fh-red-dark-surface` → `accent-on-dark` | `#DD4A3D` | Red on dark sections (live `.ggl-lp .dark --red`) |
| `--fh-red-deep` → `accent-strong`, `danger` | `#B42E22` | Hover on light, error text (6.3:1 on white) |
| `--fh-red-bright` → `accent-on-dark-hover` | `#E8604F` | Hover on dark |
| `--fh-red-tint` → `surface-accent-tint` | `#FBECEA` | Error / badge backgrounds |
| `--fh-black` → `ink`, `surface-dark` | `#111111` | Text, dark sections |
| `--fh-white` → `surface`, `ink-inverse` | `#FFFFFF` | |
| greys | `#FAFAFA` `#F2F2F2` `#E6E6E6` `#DDDDDD` `#777777` `#5F5F5F` `#222222` `#1A1A1A` `#B8B8B8` | Surfaces, lines, muted text |

Contrast: `#DA382A`/white 4.58:1, `#DD4A3D`/`#111` 4.6:1, `#5F5F5F`/white 6.4:1, `#B8B8B8`/`#111` 9.4:1. `#DA382A` is never used for small text on dark.

## Content migration checklist

- [x] Brand name, "Some Things Just Work Out.", wordmark, favicon, icon, apple-icon
- [x] Workshop name, live format, 120 minutes, free registration, live Q&A
- [x] Original supporting line ("A practical way to train, eat…")
- [x] Coach name, role, both bio paragraphs, 400+ clients, 4 years at FITTR (not inflated)
- [x] 5 "If this sounds like you" statements (verbatim)
- [x] "Walk in with questions…" intro + 5 lessons (verbatim)
- [x] 12 bonuses: titles, taglines, full titles, all 48 "What's inside" items; "Included for FREE" kept as "included free with the workshop"
- [x] Bonus intro and closing lines
- [x] 6 FAQs with original answers (date sentence now driven by config)
- [x] Final section copy ("Your fitness starts with a first step." / brand line / "Start with The Fit Professional, with Kshitij Roy.")
- [x] Health note (verbatim) and © 2026 FitHappns
- [x] Form fields, option values, required rules, phone parsing, payload, attribution, `/thankyou` redirect + `fithappns:thankyou-from`
- [x] Form footnote "Free educational workshop. Optional paid fitness program available separately."
- [x] `gtm_cta_click` dataLayer event shape
- [x] Past date (29 Nov 2026, 11:00 IST) recorded in `workshop.ts → previousSession`, never shown as upcoming
- [ ] Client case studies from the Sunday deck: in `proof.ts`, **not published** (consent needed)
- [ ] Contact details and privacy/terms pages: none exist on the source site

New copy that is positioning, not source fact (please review): hero headline and subline, outcome tab text (goals, day-to-day lists, notes), the recognition and approach intros, the principle wording (from the coach's decks), step text in "How it works", the workshop-vs-coaching panel, and the final recap.

## Verification results

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass (0 problems) |
| `npm run build` | Pass. `/ggl` and `/thankyou` are static with hourly revalidation, `/api/*` are dynamic |
| Viewports 360, 390, 768, 1024, 1440 | Inspected. No horizontal overflow at any width (scrollWidth = viewport) |
| Dialog: open, focus moves in, Tab/Shift+Tab trapped, Escape closes, focus returns to opener, background `inert`, scroll locked | Pass |
| Validation: blur + submit, focusable error summary with field links, `aria-invalid`/`aria-describedby` | Pass |
| Loading state, duplicate prevention (3 rapid clicks → 1 request) | Pass |
| Error state (simulated 500): "You are not registered yet", answers kept, retry works | Pass |
| Success (local mock only) → confirmation → `/thankyou` with origin stored | Pass |
| Payload shape matches live contract (`name, email, phone, countryCode, timezone, route, platform, userAgent, profession, age, utm_*, isUTM`) | Pass |
| dataLayer contains no form values | Pass (`gtm_cta_click`, `form_submit{form_name}` only) |
| Production `/api/signup` with no upstream configured | Honest 503, no fake success; mock disabled in production |
| Scheduled state (temporary future date) | CTA labels, IST date formatting, Event JSON-LD correct; reverted to `null` |
| One H1, logical H2/H3 order, canonical, OG/Twitter, icons, no broken images | Pass |
| Console errors (production) | None, apart from the 503 I triggered on purpose |

**Not verified:**
- `prefers-reduced-motion` could not be emulated in the preview browser. It is handled in code (`MotionConfig reducedMotion="user"` plus a CSS reduced-motion override) but was not observed.
- No Lighthouse or performance score was measured.
- No real submission was sent to the live FitHappns backend (no authorisation to create live leads).
- Not tested on physical iOS/Android devices or with the on-screen keyboard. The sheet uses `100dvh` with internal scroll for this.
- Mixpanel events from the live app's shared module are not reproduced (token and module not available).

## Launch dependencies

1. **Next workshop date**: set `nextSession` in `src/content/workshop.ts`. Also update the backend `/api/workshop-community-link`, which still returns 29 Nov 2026. Until then the page truthfully says "to be announced", and the payload omits the stale date.
2. **Registration endpoint**: merge into the main app (uses its `/api/signup`), or set `SIGNUP_UPSTREAM_URL` / `WORKSHOP_INFO_UPSTREAM_URL` for a standalone deploy. Confirm the backend accepts registrations while no date is set.
3. **GTM**: set `NEXT_PUBLIC_GTM_ID=GTM-5HTMS8H4` in production.
4. **Fitness goal field**: collected but (as on the live site) not sent. Decide whether the backend should receive it.
5. **Client proof**: obtain written consent and verify figures before setting `PUBLISH_CASE_STUDIES = true`.
6. **Privacy policy / terms / contact**: none exist. The form collects personal data, so a privacy policy is strongly recommended. Add links in `site.legalLinks`.
7. **Bonus delivery**: how and when attendees receive the 12 resources is not stated anywhere. Confirm before adding any delivery promise.
8. **Workshop format/platform** (online or in person): not stated on the source, so not claimed. Needed for complete Event structured data.
9. **Photos**: confirm both photos are approved for use as Kshitij Roy's portrait (the live site already uses both).

---

## Update: December 2026 developer handover applied

Source: `FitHappns_Workshop_Landing_Page_Instructions.pdf` (content and structure) and `transform.pptx` (client transformations). The design system (colours, Bricolage Grotesque / Instrument Serif, components) was kept as-is at the owner's request, so the PDF's section 09 theme and font suggestions were not applied.

**Page order now (do not rearrange without approval):** 01 Hero → 02 Four outcomes → 03 Transformations → 04 Learning journey → 05 Founder + invitation video → 06 Workshop value vs coaching + Lifestyle Library → 07 FAQs, final CTA, registration form → 08 confirmation page.

| Area | What changed |
|---|---|
| Hero | PDF H1, sub copy, "Live online with Kshitij Roy · 8 years · 600+ clients" chips, event strip (format, duration, fee, date) |
| CTA | One label everywhere: "Reserve my workshop seat" (sticky mobile bar uses "Reserve my seat" for width) |
| Outcomes | Four 2-column cards with PDF copy; "See a real example" links to the matching case and fires `outcome_click` |
| Transformations | Animesh, Vishal, Manish (HbA1c), Ratnakar with deck photos, figures, roles and the deck's own caveats; required disclaimer; `proof_view` per case |
| Learning | Seven PDF learning blocks grouped into three parts, live Q&A note, CTA |
| Founder | 8 years, 600+, Founder & Head Coach, optional credentials list, **video is a design mockup** (`VideoMockup.tsx`) |
| Workshop | "What registration includes" (session, content, live Q&A only); coaching disclosure; workshop vs paid coaching |
| Bonuses | Replaced by "The FitHappns Lifestyle Library" (12 PDF titles), labelled "Included only with eligible paid FitHappns coaching. Not part of workshop registration." |
| FAQs | The eight PDF questions; event answers come from the schedule record |
| Final CTA | PDF headline, sub, "Make this your last first day.", event facts beside the button |
| Form | Name, email, mobile, optional primary goal (4 PDF options), service-contact notice, optional marketing opt-in. Age and profession removed |
| Confirmation | "You're registered for the FitHappns workshop." with session details; Google Calendar link when a date is set |
| Analytics | Added `outcome_click`, `proof_view`, `form_start`, `registration_confirmed` (no form values or health data) |

Removed from the page (not in the PDF's order; files kept): "If this sounds like your week" (`Recognition.tsx`) and "Built for the week you actually have" (`Approach.tsx`).

### Still needed from the owner before launch
1. **Client consent and evidence** for all four transformations: written consent for name, employer, figures and photos; dated lab reports (Vishal, Manish) and concurrent treatment; Ratnakar training records. See `src/content/proof.ts`.
2. **A verified weight-maintenance case** (6–12 month follow-up). None was supplied, so that outcome has no example.
3. **Next session**: date, time and platform name. Until then the page truthfully shows "to be announced".
4. **Invitation video**: record per the PDF script, then replace the mockup with a 16:9 click-to-play video with captions and fire `video_start` / `video_complete`.
5. **Credentials**: confirm INFS certification, FITTR 2017–2021 and FITMAG editor before launch.
6. **Backend**: accept registrations without `age`; accept `marketingOptIn`; decide whether to store the primary goal (currently collected, not sent).
7. **Privacy notice, terms and contact details**: still missing. The form's consent text should link to the privacy notice.
8. **Lifestyle Library**: the 12 guides are "proposed". Confirm they exist and which coaching plans are "eligible".
9. **Reminders** (24 h, 1 h, 10 min) and post-workshop follow-up are backend/CRM work, not part of this page.

---

## Update: front end only, video moved to hero

- **No backend for now** (owner instruction). `src/app/api/*` and `src/lib/attribution.ts` were removed. The registration form validates, shows loading and success, then opens `/thankyou`, but sends nothing and stores nothing. Both the success state and `/thankyou` say "Preview only". Backend items in the lists above stay open for later.
- **Hero** now shows the invitation **video mockup** with a coach card under it.
- **Coach section** now shows Kshitij's portrait.

---

## Update: Workshop Outcome-First developer brief (Dec 2026)

Source: `Workshop_Outcome_First_Developer_Brief.pdf` (8 pages) and the owner's `transform.pptx`.

**Implemented**
- Page order per brief p.8: header + hero → four dream outcomes → matched client cases → six-step mechanism → founder video + coach → workshop details + optional coaching preview → Lifestyle Library → commitment / FAQ → final CTA → footer. The "What you'll learn" curriculum section was removed (brief forbids curriculum above the evidence).
- Brand palette per brief: red `#BF2034`, charcoal `#17191C`, white, warm grey `#F5F3F2` (tokens in `globals.css`; derived shades keep WCAG AA contrast).
- Hero: brief headline/sub/supporting line/credibility strip verbatim; the founder video mockup stays in the hero at the owner's request (deviation from brief p.1, which asks for a client transformation image there); CTA above the fold and before the video on mobile. Simple brand header with no navigation.
- One CTA everywhere: "Reserve My Workshop Seat" (sticky mobile bar included).
- Outcome cards: brief copy verbatim, 2 × 2 grid, footnote, each linked to its case.
- Cases: every figure from the deck, photos shown whole (no cropping), "Individual results vary" beside the proof, repeat CTA.
- Mechanism: six steps, labelled as the coaching approach, registration does not include coaching.
- Coach: "Meet the coach behind your transformation" with the founder portrait and the three training photos from the deck (uncropped, two equal-height rows) beside the bio. Video uses the new script opening.
- Offer: "Your next chapter begins here." with date, time (IST), duration, format, fee and Q&A beside the CTA; paid coaching disclosed.
- Library: brief title/wording, 12 titles in brief order, compact grid, "12 resources included with coaching." (no ₹12,000 value until supportable).
- Commitment + required FAQs + separate medical-care note. Final CTA copy verbatim.
- Form: name, email **or** mobile, session choice, required consent. Goal/marketing fields removed. Confirmation page: "You're registered.", date/time (IST), joining instructions, calendar link when scheduled, support contact when `site.contact` is set.
- Analytics: added `traffic_source` (UTM + referrer host only). Existing CTA, case-view, form-start/submit, registration events kept.

**Still needed from the owner (not invented)**
- Repeated-weight-regain case with 6/12-month maintenance evidence (outcome card 02 shows "Verified maintenance case coming soon").
- Client consent, dated redacted lab reports, short authentic quotes, obstacle and intervention lines per case.
- Animesh's work/time constraints confirmed before calling him a busy professional.
- Real founder video (60–90 s, captions); then wire video start/complete events.
- Confirmed session date/time, joining link, reminder settings; support contact, privacy and terms.
- Attendance and downstream qualified-call tracking need a backend.
- Note: the deck's coach slide says 400+ clients; the brief says 600+. The page uses 600+ per the brief. Confirm.

**Ratnakar update:** Kumar Ratnakar now leads the transformations section (owner request). His before/after photos were replaced with sharper versions split from the owner's new side-by-side image, and a third owner-supplied gym photo is shown labelled "Progress". Its date is unknown; confirm it before launch.

## Update: client change list "Fit Happns WORKSHOP LP CHANGES" (Dec 2026)

Applied line by line:

1. **No cursive font anywhere.** Instrument Serif is gone. Accent words now use the headline typeface and weight, in red (`.accent-text`, `.accent-num` in `globals.css`). This covers hero line 3 and every section heading.
2. **Outcomes heading** now reads "A better ‘You’ awaits – live at your Best!"
3. **Disclaimers and warnings removed:**
   - outcomes footnote and asterisk
   - "Verified maintenance case coming soon"
   - results "Individual results vary" (top and bottom)
   - the coaching-approach note
   - "The workshop does not include…"
   - "Optional & paid" coaching block
   - offer notes under the CTAs and in the registration dialog
   - library eligibility notice
   - FAQ no-promise line and "Medical care" box
   - footer health note
   - the coaching and medical-condition FAQ answers, rewritten positively
4. **Coaching block** reframed as "Begin your transformation with us. Sign up for personalised coaching for your transformation."
5. **Transformation taglines and caveats removed** (the serif headline and the note on each case).
6. **Order:** Ratnakar, Animesh, Manish, Vishal, then the anonymous thyroid + PCOS client last.
   - Vishal shows one photo with no label, plus a lipid-profile panel (total cholesterol, LDL, triglycerides, HDL).
   - The anonymous client's figures come from the workshop decks: TSH 8.2 → 3.1 mIU/L, 76 → 71 kg, 12 weeks.
7. **One-line carousel** for all transformations, with arrows, counter, dots, swipe and arrow keys. "See the real result" links move the carousel to the matching case.
8. **Section 04** is now "The Last First Day", with the client's subtitle, four points and closing line (verbatim).
9. **Final CTA title** is now "This is you, weeks from today!"
10. **HD photos:**
    - Every case uses the highest-resolution copy found across the decks. The Sunday Fitness deck had about 2× the pixels; its baked-in BEFORE/AFTER badges are cropped off.
    - Photos are upscaled to about 1600 px on the long edge and served at quality 90 (`images.qualities` in `next.config.ts`).
    - True HD needs the clients' original phone photos.
11. **Animations** (all off under reduced motion):
    - hero headline line reveal
    - blur-up section reveals
    - CTA light sweep
    - count-up stats
    - lipid bars growing in
    - carousel focus scaling
    - card hover lift
    - photo hover zoom
    - floating glows
    - live-dot pulse

**Owner's note:** removing the health and results disclaimers is the client's decision. Get legal or compliance sign-off before running paid ads on health claims. Written consent from each client, including the anonymous one, is still required.
