# Architecture

Steady is a front-end-only demo built to be moved onto a real backend without redesigning the product. This document explains how data flows, how sharing is enforced, and what would change in production.

## Shape of the app

```
src/app/(client)        Client app.
src/app/(therapist)     Clinician app.
                        Both use src/components/app-shell.tsx: fixed sidebar on desktop,
                        top bar + menu + tab bar on phones. Only the nav items differ.
src/app/welcome         Onboarding (outside both shells)
src/lib                 Domain logic and data. No UI.
src/components          UI primitives, charts, shells, shared feature components
```

Pure, unit-tested logic lives in `src/lib` and is kept free of React where possible:

| Module | Responsibility |
|---|---|
| `insights.ts` | Trend detection, supportive wording, clinician prompts |
| `outcomes.ts` | Measurement-based care: baseline, response, remission, worsening |
| `review.ts` | Weekly review (this week vs the prior week) |
| `calendar.ts` | Month grids and date labels |
| `assessments.ts`, `scores.ts` | PHQ-9 and GAD-7 content, scoring, bands, item-9 flag |
| `distortions.ts` | Thinking traps and the questions that help challenge them |
| `domain.ts` | Shared types (goals, program enrollment, session notes) |
| `programs.ts`, `goals.ts`, `sleep.ts` | Week-by-week program status, goal progress, sleep hours |
| `learn.ts`, `sessions.ts` | Plain-language articles; session intervention options |
| `export.ts` | Client data export, journal text export and search |
| `store.tsx` | Client state: one reducer-like store with typed actions, persisted to `localStorage` |
| `use-live-client.ts` | What a clinician is allowed to see about a client (see below) |

## Data flow in the demo

```
Client actions ──► store (state + localStorage) ──► deriveLiveClient() ──► therapist screens
Therapist actions (assign, mark covered, notes) ───► store ───────────────► client screens
```

- Both apps wrap their tree in the same `StoreProvider`, which reads and writes one `localStorage` key. A `storage` event keeps two open tabs in sync.
- Alex (`c1`) is the live persona. Every other client is static seed data (`src/lib/seed.ts`).
- The key is versioned (`steady-demo-v8`). Changing the shape of state means bumping the version; missing top-level fields fall back to empty defaults so older saved data still loads.

## Sharing and privacy model

The sharing rules are the heart of the product, and they are enforced in one place: `deriveLiveClient()`.

- Four client-level switches: mood, thought records, questionnaire results, journal. Journal entries and thought records also carry a per-item `shared` flag.
- A clinician only ever receives what `deriveLiveClient()` returns. Anything the client has not shared is simply absent, and the UI shows an explicit "paused sharing" message instead of an empty chart.
- Turning a switch off removes the data from the clinician's view immediately, including past items.
- PHQ-9 item 9 is the one deliberate exception to "quiet by default": if the client shares questionnaire results, the answer raises an alert. The client is told this before and after answering. Nothing contacts anyone automatically.

## Moving to a real backend

1. **Auth and roles.** Client and clinician accounts, with a care-team relationship between them.
2. **Tables.** Map the store's types directly: `check_ins`, `journal_entries`, `thought_records` (with a `distortions` array), `activities`, `completions`, `assessments`, `assignments`, `messages`, `agenda_items`, `safety_plans`, `sharing_settings`.
3. **Enforce sharing in the database.** Express the rules in `deriveLiveClient()` as row-level security (or an equivalent policy layer), so a clinician query cannot return unshared rows even if the UI has a bug.
4. **Replace the store actions** with API calls and optimistic updates. The action names already match the operations.
5. **Compliance.** A HIPAA-eligible host with a signed BAA, audit logging of clinician reads, data export and deletion, and clinical review of all content, especially the self-harm response and outcome thresholds.

## Design decisions with trade-offs

- **No chart library.** Charts are small SVG components with text alternatives. Fewer dependencies and full control of accessibility, at the cost of fewer features.
- **`localStorage` as the demo backend.** Zero setup for a portfolio reviewer, but data is per-browser, and the two roles only sync within one browser.
- **Rule-based prompts, not AI.** Session prep prompts and outcome labels are transparent rules a clinician can audit. They are labeled as prompts and never as recommendations.
- **Outcome thresholds are demo defaults.** They are defined in one constant (`THRESHOLDS` in `outcomes.ts`) so a clinic could configure them.

## Testing

- `npm test`: Vitest unit tests for the logic modules in `src/lib`.
- `npm run test:e2e`: Playwright flows on desktop and mobile viewports (including the client-to-therapist sync and the item-9 path) plus axe scans of every route.

## Two-sided data in one store (demo only)

The store also holds therapist-owned data (session notes keyed by client id, invites, clinic thresholds). In production these would be separate resources with separate access rules: a client could never read session notes. `export.ts` excludes them from the client download to model that boundary. Consent changes are appended to `consentLog` so the client can see their own sharing history.
