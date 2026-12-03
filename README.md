# FitHappns: The Fit Professional (/ggl redesign)

Redesigned workshop landing page for busy professionals. **Front end only for now:** there are no API routes, and the registration form shows its states without sending data. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4 and Framer Motion.

## Run locally

```bash
npm install
npm run dev           # http://localhost:3000/ggl
```

Production build:

```bash
npm run build && npm run start
```

Checks: `npm run typecheck`, `npm run lint`, `npm run build`.

## Where things live

| What | File |
|---|---|
| **Workshop schedule & offer (single source of truth)** | `src/content/workshop.ts` (set `nextSession` to announce a date) |
| Brand facts, coach, nav, health note, contact/legal slots | `src/content/site.ts` |
| Outcomes, recognition rows, principles | `src/content/outcomes.ts` |
| All 12 bonuses + grouping | `src/content/bonuses.ts` |
| FAQs | `src/content/faqs.ts` |
| Client case studies (**off** until consent is confirmed) | `src/content/proof.ts` |
| Colour, type and spacing tokens | `src/app/globals.css` |
| Registration form logic (validation; front-end only, nothing is sent) | `src/lib/registration.ts` |
| Analytics events (no form data ever) | `src/lib/analytics.ts` |
| Strategy + content migration map | `docs/STRATEGY_AND_CONTENT_MAP.md` |
| Delivery report & launch checklist | `docs/DELIVERY.md` |

## Announcing the next workshop

Edit `src/content/workshop.ts`:

```ts
nextSession: { date: "2027-01-10", time: "11:00" }, // IST
```

The page fills in the date across the hero, workshop card, FAQ, sticky bar, final CTA and dialog. It also adds Event structured data. Once that start time passes, the page falls back to "to be announced" automatically (re-checked hourly).

## Merging into the main FitHappns app

- Copy `src/app/ggl`, `src/components`, `src/content`, `src/lib`, `public/images` and the tokens in `globals.css`.
- **Do not** copy `src/app/thankyou` or the `/` redirect in `next.config.ts`. The main app already has its own `/thankyou` and homepage.
- Replace `submitRegistration` in `src/lib/registration.ts` with the app's real signup call and attribution util, and keep the Mixpanel `cta_click` / `form_submit` calls next to `trackCtaClick` / `trackLeadSubmitted`.
# FitHappns-Frontend
