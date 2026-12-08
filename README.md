# Steady: CBT companion (portfolio demo)

A product design case study: a patient-facing CBT exercise app and a clinician dashboard, built with Next.js.

> **Demo only.** All data is synthetic. Client entries live in your browser's `localStorage`; therapist data for everyone but Alex is static seed data (`src/lib/seed.ts`). There is no backend or real authentication, and nothing here is for clinical use. A production version would need a HIPAA-eligible host with a signed BAA, clinical review of all content (especially the self-harm response) and audit logging.

## Try it
```bash
npm install
npm run dev
```
Open http://localhost:3000 and pick a side. The client and therapist views share data in the same browser, so open `/today` in one tab and `/clients/c1` in another to see sharing work live. Requires Node 20 or newer (see `.nvmrc`).

## What's in it
**Client app (phone and desktop)**
- Onboarding with sharing choices and reminder settings
- Today: state-of-mind style check-in (slider, grouped feeling words, tags), pinned cards, forgiving weekly streak, Highlights and Trends
- Exercises: thought record (with thinking traps and history), paced breathing, 5-4-3-2-1 grounding, behavioral activation, worry time, fear ladder (exposure), sleep diary
- Multi-week programs shown on Today, treatment goals with steps, and a Learn section of short plain-language reads
- Journal with prompts, per-entry sharing, search, edit, delete and export
- Privacy and data: sharing history log, download my data, two-step erase
- PHQ-9 and GAD-7 check-ups, with a careful response to PHQ-9 item 9
- Safety plan (Stanley-Brown style), printable
- Messages with the therapist, and a session agenda the therapist sees first
- Sessions: next appointment, add to calendar, ask to reschedule, past sessions
- Custom assignments written by the therapist, answered in the app and shared by choice
- Progress: week in review, mood chart, mood calendar with past-day logging, patterns
- Profile with sharing, reminders, theme, text size and contrast

**Therapist app (desktop-first)**
- Caseload with search, filters, sorting, priority ordering and recovery-status badges (worsening, improving, responding, remission range), plus a live item-9 alert
- Client detail: mood, PHQ-9 and GAD-7 charts, assignments and answers, shared entries, messages, with jump links
- Session prep: client agenda with covered toggles, prompts to consider, and private notes
- Treatment goals shared with the client, program enrollment, quiet-client note, sleep summary
- Session notes with a timeline (structured: summary, observations, interventions, plan, risk reviewed), shown again in prep
- Printable progress summary, clinic settings for outcome thresholds, invite-a-client flow
- Assignments (from the library or written from scratch) and an exercise library
- This week's sessions on the dashboard, each with a shortcut to prep

**Simulated clients**: all four clients accept therapist actions (goals, assignments, programs, notes, messages) that persist. Only Alex also reflects the client app live.

**Home page**: a landing page with role cards that preview each app, a live sharing demo, and product mockups built from real components.

**Polish**: one shared app shell for clients and clinicians (fixed sidebar on desktop; top bar, animated full-screen menu and tab bar on phones), Apple Health style grouped lists, a shared step-by-step flow layout, illustrated empty states, save toasts, fade-only motion (off for reduced-motion users), full dark mode, and refreshed 404, error and social-preview pages.

**Design system**: `/design-system` shows tokens, layout parts, grouped lists, icon tiles and the flow layout. A usability test plan is in `docs/usability-test-plan.md` (not yet run).

See [ARCHITECTURE.md](ARCHITECTURE.md) for how data, sharing and the live demo persona work.

## Stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · hand-built SVG charts · lucide-react · Vitest · Playwright + axe

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Smoke and accessibility tests (Playwright). First run: `npx playwright install chromium` |

## Deploy
1. Push this repo to GitHub.
2. Import it at vercel.com/new. No environment variables are required.
3. Vercel sets `VERCEL_PROJECT_PRODUCTION_URL`, which the share image and metadata use.

## Structure
```
src/app/(client)      Client app routes
src/app/(therapist)   Clinician routes
src/app/welcome       Onboarding
src/app/case-study    Design case study page
src/lib               Seed data, store, insights, scoring, questionnaires
src/components        UI primitives, charts, shells
tests, e2e            Unit and end-to-end tests
```

## Credits
- Photos and background textures are from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license). They are loaded from Unsplash's CDN, not stored in this repo. Photographers are credited in the site footer and under each Learn article.
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Public Sans](https://fonts.google.com/specimen/Public+Sans), both under the SIL Open Font License.
- Icons: [Lucide](https://lucide.dev) (ISC License).
- Clinical content draws on public sources: the PHQ-9 and GAD-7 (developed by Drs. Spitzer, Williams, Kroenke and colleagues, free to use) and the Stanley-Brown Safety Planning Intervention.

## Roadmap
- [ ] Usability testing with clients and therapists
- [ ] Screen-reader pass with real assistive technology
- [ ] Real auth and a database behind the same data model
- [ ] Offline support (service worker)
- [ ] Spanish and other languages (all copy is in English today)

## License
The code is released under the [MIT License](LICENSE). Photos, fonts and icons keep their own licenses (see Credits). "Steady" is a fictional product made for this portfolio.

