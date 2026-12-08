# Usability review

This is an expert walkthrough of the demo, not a test with participants. It was done by reading the code and following each task step by step, because the app could not be run or rendered in the environment it was built in. The moderated test plan in `usability-test-plan.md` is still the way to get real evidence.

## Tasks walked through

| Task | Steps | Result |
| --- | --- | --- |
| Client: log today's mood | Today, slider, Next, Save | Clear. One screen, optional steps, Back and Next now the same size. |
| Client: change what the therapist sees | Profile, Sharing switches | Findable from the avatar only on mobile. See finding 3. |
| Client: do an assigned exercise | Today, From your therapist, exercise | Clear. |
| Client: find a calming exercise fast | Today, Feeling overwhelmed | Clear, three large targets. |
| Therapist: who needs attention first | Caseload, priority sort, reasons under name | Clear. Reasons are in words, not color only. |
| Therapist: find a client by name | Caseload search | Clear. Controls now sit in one toolbar. |
| Therapist: prepare for a session | Client, Session prep | Clear. Button is the single primary action in the client header. |
| Therapist: assign homework | Assignments, New assignment | Clear. |
| Therapist: change outcome thresholds | Settings | Clear, but the effect on the caseload is not shown. See finding 5. |

## Findings

1. **Inconsistent page titles.** Client titles were `text-3xl md:text-4xl` and therapist titles `text-3xl`. Fixed: all use the larger size at desktop width.
2. **Caseload controls and table were cramped.** The search, sort and filters used different heights, and the "Check-ins (7 days)" header wrapped onto three lines. Fixed: one toolbar with 44px controls, headers that do not wrap, and roomier cell padding.
3. **Sharing is reachable only through Profile.** On mobile it is the avatar in the top corner, which is not labelled as a place to manage privacy. Fixed: "What I share" is now in the client navigation and on the Sessions page.
4. **"Notes" is ambiguous.** In the client app it is the thread with the therapist, and on the therapist side "session notes" mean something else. Fixed: the client tab and page are now "Messages".
5. **Settings give no preview.** Changing a threshold does not show how many clients change status. Fixed: Settings now shows a live "With these settings" panel.
6. **Mobile tab bar omits Goals and Learn.** They exist on desktop but are only reachable from Profile on a phone. Fixed: a menu button in the phone top bar now lists every page, plus Profile, the theme switch and Exit demo.
7. **Section headings were all the same weight.** Fixed on Today, Caseload and the sidebars: small uppercase group labels, with titles reserved for pages.

## Not covered

Real comprehension and timing, anything that depends on rendering (crop, contrast in practice, touch target spacing), screen reader behavior beyond what the axe spec checks, and how clinicians read the outcome labels.

## Consistency pass (December 2026)

- Client and therapist views now share one layout component (`src/components/app-shell.tsx`): same sidebar, same widths and spacing, same phone pattern (top bar with a menu, bottom tab bar). Only the nav items differ.
- The logo in each view goes to that view's home (Today or Caseload). It no longer leaves the demo by accident; "Exit demo" does that.
- Every page title uses the same size and spacing, and form pages line up with the left edge of the content instead of floating in the middle.
- Questionnaire screens now have a page heading (they had none, which screen readers report).
- Page transitions fade only. Nothing slides or bounces.

## Layout system (December 2026)

Every screen is built from the same few parts, so spacing and type stay the same everywhere:

- `PageHeader` and `Section` (`src/components/page-header.tsx`): one title size, one description style, one section heading style, optional back link and actions.
- `List` and `ListRow` (`src/components/ui/list.tsx`): inset grouped lists with an icon tile, title, description and chevron or control, used for settings, exercises, check-ups and quick actions.
- `FlowFrame` (`src/components/flow.tsx`): every step-by-step flow (onboarding, thought record, grounding, questionnaires) has a close button, segmented progress, one idea per screen and actions pinned at the bottom.
- Each exercise has one icon and colour (`src/components/exercise-icon.tsx`) wherever it appears.

New features in this pass: a client Sessions page (next session, add to calendar, ask to reschedule, past sessions), this week's sessions on the clinician dashboard with a shortcut to prep, a phone-friendly caseload list, jump links on the client record, and next-session dates that are always in the future.

