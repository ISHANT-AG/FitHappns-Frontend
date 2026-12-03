# FitHappns /ggl redesign: strategy and content migration

Audit date: 2 December 2026. Source: `https://www.fithappns.com/ggl` (HTML, CSS, JS chunks, `/api/workshop-community-link`), the homepage `/`, `/thankyou`, and the owner's local files (`Sunday Fitness PPT.pptx`, `Fit_Professional_Workshop_FINAL (2).pptx`, photos). The rendered source copy is saved in `docs/source-ggl-rendered-text.txt`.

## 1. Strategy in one paragraph

The old page opened on a vague headline ("Your Next Chapter Of Fitness Starts Here."), then the logistics, then the founder. The new page sells the **outcome first**: what busy professionals actually want (8–10 kg fat loss, better blood sugar and cholesterol habits, and strength and physique). It then builds **belief**: the visitor recognises their own week, sees how each obstacle maps to the approach, and meets the coach and his credentials. The **process** (register, then the live workshop, then a next step, with optional coaching) and the **offer** (The Fit Professional: live, 120 min, free) follow. The **12 bonuses** come after that, then FAQs, then one final **action**. Every outcome is written as a goal people work toward, never as a promised result. The 120 minutes is a learning session, not a transformation timeline.

## 2. Page order

| # | Section (anchor) | Job | Main source |
|---|---|---|---|
| 1 | Header | Brand, 5 anchors, one CTA | new |
| 2 | Hero | Audience, the three outcomes, why it fits, the offer, the CTA | brief + workshop facts |
| 3 | Outcomes (`#outcomes`) | Three goal paths with everyday meaning and focus areas | brief, deck (owner's own content) |
| 4 | Recognition | The 5 audience obstacles, each linked to its matching workshop lesson | ggl "If this sounds like you" + "Walk in with questions" |
| 5 | Approach (`#approach`) | Why it can work: 4 principles + how the journey works | deck principles, ggl lessons |
| 6 | Coach (`#coach`) | Kshitij Roy, 400+ clients, 4 years at FITTR | ggl "Meet the coach" |
| 7 | Workshop (`#workshop`) | The offer, the schedule state, what you learn, workshop vs optional coaching | ggl hero facts, FAQ, form note |
| 8 | Bonuses (`#bonuses`) | All 12 bonuses grouped by the problem they solve, details expandable | ggl bonuses |
| 9 | FAQs (`#faqs`) | The 6 original FAQs, date text driven by config | ggl FAQ |
| 10 | Final CTA | Recap + one action + what happens next | ggl final + thankyou |
| 11 | Footer | Brand line, health note, © | ggl footer |

## 3. Content inventory and mapping

| Source section | Original content / facts | Assets | Functionality | New location | Notes / questions |
|---|---|---|---|---|---|
| `<head>` | Title "The Fit Professional — FitHappns Workshop"; description names 29 Nov 2026; OG image heroImg.webp; GTM-5HTMS8H4 | favicon.ico, icon.png, apple-icon.png | GTM | `layout.tsx` / `ggl/page.tsx` metadata | Description rewritten without the past date. GTM loads only when `NEXT_PUBLIC_GTM_ID` is set |
| Header | Logo lockup, "Reserve My Free Seat ↗" | wordmark png (inline base64) | Opens modal, `gtm_cta_click` dataLayer event | Header | CTA label follows the schedule state |
| Hero | Eyebrow "The Fit Professional / A live workshop with Kshitij Roy"; H1 "Your Next Chapter Of Fitness Starts Here."; "A practical way to train, eat and make progress, even on your busiest days. Spend 120 minutes building an approach that fits your life."; Date 29 Nov 2026 Sunday, 11:00 AM IST, 120 min Live; "A little room for yourself."; "For busy professionals. Built around real life." | – | Count-up stats | Hero + Workshop section | Old H1 replaced by an outcome headline (brief). The supporting sentence is kept in the Workshop section. **Date is past and is shown as "to be announced"** |
| Stats | 400+ Clients Coached · 4 years Experience at FITTR · 120 min Live Workshop | – | count-up | Coach section credential row + hero meta | Wording kept, not inflated |
| Meet the coach | "Kshitij Roy helps busy professionals build a practical approach…"; "Drawing on four years at FITTR and experience coaching 400+ clients…"; "COACH & FOUNDER, FITHAPPNS" | coach-new.webp (gym collage, alt "Kshitij Roy training in the gym") | – | Coach section | Kept verbatim |
| If this sounds like you | 5 statements (Monday, food you enjoy, deadlines/travel, plan works differently, know basics) | – | – | Recognition section (verbatim, left column) | Each one is paired with the matching lesson (right column) |
| Walk in with questions | "Make training and everyday meals work within your week. Understand why consistency needs more than a strong start." + 5 lessons (20/40/60-min window; calories, portions, familiar food; enjoyment & accountability; starting point & context; next step + live Q&A) | – | – | Recognition (right column) + Workshop "What you'll learn" | Kept verbatim |
| Bonuses | "One Workshop. 12 Practical Bonuses." + 12 × (title, tagline, "Included for FREE", full title, 4 inside items) + closing line | CSS-generated covers | Expand "What's inside" | Bonuses section, grouped into 3 problem groups | All 12 titles, taglines, full titles and inside items kept in `src/content/bonuses.ts`. "Included for FREE" becomes "Included free with the workshop". **Delivery method unknown**, so no download or timing promise is made |
| FAQ | 6 Q&As | – | Accordion | FAQ section | "How long" answer now comes from the schedule config |
| Final | "Your Fitness Starts With A First Step." "Some Things Just Work Out." "Start with The Fit Professional, with Kshitij Roy." | – | CTA | Final CTA | Kept |
| Footer note | "A NOTE ON YOUR HEALTH — FitHappns workshops provide general fitness and nutrition education. Examples are illustrative and individual results vary. Coaching and lifestyle guidance do not replace medical diagnosis or treatment." © 2026 FitHappns. | wordmark | – | Footer | Verbatim |
| Sticky bar | "The Fit Professional 120 minutes · 29 Nov 2026 · 11 AM" + CTA | – | – | Mobile sticky CTA | Date driven by config |
| Modal form | Name (min 2), Email, Mobile (pattern `[0-9+() .-]{8,18}`), Age (18-23, 23-29, 30-36, 36-45, 45+; required), Profession (12 options; optional), Fitness goal (5 options; required); "Free educational workshop. Optional paid fitness program available separately." | – | POST `/api/signup`, JSON payload, redirect `/thankyou`, sessionStorage `fithappns:thankyou-from`, `gtm_cta_click`, Mixpanel `form_submit` | `RegistrationDialog` + `lib/registration.ts` | Payload kept field-for-field. **The live site never sends the fitness goal**, so that parity is kept and the gap is flagged |
| `/api/workshop-community-link` | Returns `{success, whatsappLink, workshopDate: "2026-11-29", workshopTime: "11:00"}` | – | Enriches the signup payload | `lib/registration.ts` | Date/time are dropped from the payload when they are in the past (see dependencies) |
| `/thankyou` | "Seat reserved. You're in. Your free workshop seat is reserved. Join the WhatsApp community for the link, reminders, and updates." | – | – | `src/app/thankyou/page.tsx` (local stand-in) | Copy adapts when no date is set |
| Sunday deck | Principles ("Then the plan must become smaller", "Not if we understand the amounts", "Losing weight is not always losing fat", "Knowing ≠ doing… survive your Wednesday"); coach "I was sitting in those meetings, too"; 5 client case studies; coaching price | slide photos | – | Approach principles (paraphrased lightly, same meaning). Case studies are in `src/content/proof.ts` **behind `PUBLISH_CASE_STUDIES = false`** | Case studies include named people's health data (HbA1c, lipids, TSH). Written consent and verification are needed before publishing. Coaching prices and coaching features from the deck are **not** published (the brief says no coaching price; the site doesn't list them) |
| Homepage `/` | Separate page with placeholders ("[configurable]", "Limited seats available") | – | – | Not migrated | Out of scope. "Limited seats" scarcity was deliberately not imported |
| Deck coach image | Before/after photo branded "FITTR COACH" | – | – | Not used | Carries another brand's identity |

## 4. Facts that were questionable or missing

1. **Workshop date**: the live page and API both say 29 Nov 2026, 11:00 IST, which is already past. The site shows "Next date to be announced" until `src/content/workshop.ts → nextSession` is set.
2. **Contact information**: none on the source page.
3. **Privacy / terms pages**: `/privacy`, `/privacy-policy` and `/terms` return 404. None are linked.
4. **Bonus delivery**: how and when the resources are delivered is not stated.
5. **Workshop format**: "Live" is stated, but the platform (online or in person) is not. The site does not claim either.
6. **Client proof**: none on the live page. The deck has 5 case studies (see above).
7. **Fitness goal** is collected but not transmitted by the live form.
8. **Photos**: the live site uses the white-background portrait as hero/OG image and the gym collage as "Kshitij Roy training in the gym". Both are treated as the coach, as the live site and deck do.

## 5. Palette mapping (verified in live CSS)

- `.ggl-lp { --red: #da382a; --black: #111 }` is the brand red on light surfaces.
- `.ggl-lp .dark { --red: #dd4a3d; background: #111 }` is the brighter red used on dark sections.
- Neutrals: `#fff`, `#fafafa`, `#eee`, `#e6e6e6`, `#ddd`, `#ccc`, `#999`, `#777`, `#666`, `#333`, `#222`.

Contrast: #DA382A on white is 4.58:1 (AA). White on #DA382A is 4.58:1 (AA). #DD4A3D on #111 is 4.6:1 (AA). #DA382A on #111 is 4.1:1, so it is never used for small text on dark (the existing site already switched to #DD4A3D there).
