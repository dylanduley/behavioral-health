import Link from "next/link";
import { SiteShell } from "@/components/home/site-shell";
import { MoodBlob } from "@/components/mood-blob";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "Design case study",
  description: "How Steady was designed: research, principles, key decisions, the visual system and what is next.",
};

const principles = [
  ["Low friction first", "A daily check-in should take under a minute, or people stop doing it."],
  ["Privacy is a feature", "Everything starts private. Sharing is granular, visible and reversible."],
  ["Calm, not clinical", "Warm color, generous space and plain language, without pretending to be a toy."],
  ["Honest about limits", "It supports therapy; it does not replace it or monitor emergencies."],
  ["Respect the clinician's time", "Summaries that can be scanned in seconds, with the person in charge of decisions."],
];

const decisions = [
  {
    title: "A check-in that feels like looking at yourself, not filling a form",
    problem: "Rating scales feel like homework, and low-energy days are exactly when people stop logging.",
    decision: "A single slider from very unpleasant to very pleasant, with a shape and color that respond as you move. Then optional feeling words, grouped by feel, and context tags.",
    why: "Naming a feeling is useful in CBT, but only as an option. The slider alone is a complete check-in.",
  },
  {
    title: "Forgiving streaks",
    problem: "Streak counters reset to zero after a missed day, which can add shame when someone is already struggling.",
    decision: "The home card leads with “3 of 7 days this week” and a line saying a missed day is okay. A running streak appears only as secondary text.",
    why: "It keeps the encouragement of consistency without punishing the days that matter most.",
  },
  {
    title: "Sharing you can see and control",
    problem: "People hold back in a journal if they are unsure who will read it.",
    decision: "Four sharing switches in Profile and onboarding, plus a switch on every journal entry. On the clinician side, a paused category shows a clear note instead of an empty chart.",
    why: "The client is never surprised, and the therapist is never left guessing why data is missing.",
  },
  {
    title: "Handling a hard answer on the PHQ-9",
    problem: "Item 9 asks about thoughts of self-harm. A cold score screen is the wrong response to a vulnerable answer.",
    decision: "A warm acknowledgment before the score, direct 988 and safety-plan actions, and honest wording about whether the therapist will see it. The therapist sees a clear alert on the caseload and client page. Nothing contacts anyone automatically.",
    why: "The client gets support right away, and the clinician knows to follow up. A real product would need clinical review of this flow.",
  },
  {
    title: "Session prep that respects clinical judgment",
    problem: "Clinicians have minutes before a session, not time to dig through tabs.",
    decision: "One page showing what changed since last time, newly shared entries and open work, plus a short list of prompts labeled as prompts, not recommendations.",
    why: "It speeds up scanning while keeping interpretation with the clinician.",
  },
  {
    title: "Naming thinking traps without the jargon",
    problem: "Cognitive distortion lists read like a textbook, and labeling a thought as “distorted” can feel like being told you are wrong.",
    decision: "Eleven traps in plain language, optional and skippable, framed as patterns everyone falls into. Picking one adds a matching question to the evidence step, and a history page shows which traps you reach for most.",
    why: "It teaches the skill at the moment it is useful, and the history turns single exercises into self-knowledge.",
  },
  {
    title: "Outcome labels that support, not replace, judgment",
    problem: "Raw PHQ-9 and GAD-7 numbers make a clinician do arithmetic across sessions to see whether someone is getting better.",
    decision: "Status badges (worsening, improving, responding, remission range) with baseline and change shown beside them, a caseload that sorts by priority, and a footnote that thresholds are demo defaults.",
    why: "It makes the caseload scannable while keeping the numbers visible and the decision with the clinician.",
  },
  {
    title: "One product, two shapes",
    problem: "Clients mostly use a phone; therapists mostly use a desktop.",
    decision: "Both apps share one shell: a fixed sidebar on desktop, and a top bar, full-screen menu and bottom tab bar on phones. Only the navigation items differ. The clinician side adds a phone-friendly caseload list and jump links on long client records.",
    why: "Each person gets a layout that fits how they work, and moving between the two never feels like switching products.",
  },
  {
    title: "Building the week around sessions",
    problem: "Between-session tools feel disconnected if they never point back to the next appointment.",
    decision: "Clients get a Sessions page (next session, add to calendar, ask to reschedule, things to discuss) and the clinician dashboard lists this week's sessions with a one-tap route into prep. Therapist notes stay private to the therapist.",
    why: "Everything the client does between sessions has a clear destination, and prep starts from the calendar, not a search.",
  },
  {
    title: "Crisis help where it is needed",
    problem: "A permanent crisis button in the navigation becomes noise, and it can feel alarming on an ordinary day.",
    decision: "988 sits where someone looks in a hard moment: the Feeling overwhelmed list on Today, the safety plan, Profile, the message thread and the PHQ-9 response.",
    why: "It stays one tap away when it matters without coloring every screen with emergency.",
  },
];

const swatches = [
  ["Background", "var(--background)"],
  ["Surface", "var(--surface)"],
  ["Accent", "var(--accent)"],
  ["Primary", "var(--primary)"],
  ["Warm", "var(--warm)"],
  ["Danger", "var(--danger)"],
];

export default function CaseStudy() {
  return (
    <SiteShell current="case-study">
      <main className="mx-auto max-w-3xl px-6 py-12">

        <header>
          <p className="text-sm font-medium text-primary">Case study</p>
          <h1 className="mt-2 font-display text-5xl leading-tight">Steady: making between-session therapy work feel doable</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A patient-facing CBT companion and a clinician dashboard, designed and built as a portfolio project. Everything in the demo uses synthetic data.
          </p>
        </header>

        <section className="mt-12 space-y-3" aria-labelledby="problem">
          <h2 id="problem" className="font-display text-3xl">The problem</h2>
          <p>
            CBT works best when clients practice between sessions: noticing moods, challenging unhelpful thoughts, scheduling activities. In practice that homework is easy to forget,
            hard to start on a bad day, and invisible to the therapist until the next appointment.
          </p>
          <p>The goal: make practice small and welcoming for the client, and make the right information easy to see for the therapist, without taking control away from either of them.</p>
        </section>

        <section className="mt-12 space-y-3" aria-labelledby="research">
          <h2 id="research" className="font-display text-3xl">What I looked at</h2>
          <p>This was desk research of existing products, not user interviews. I studied how they handle the same moments I was designing for.</p>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Apple Health.</strong> A summary-first home with pinned favorites, plain-language highlights and trends that comment on direction. Its mood logging moves from a slider to feeling words to context in a short flow, with the visual changing as you move.</li>
            <li><strong>BetterHelp.</strong> Therapist-assigned worksheets and a journal with prompt suggestions, where sharing with the therapist is optional.</li>
            <li><strong>CBT and mood apps</strong> such as MindShift, Daylio and How We Feel. Quick one-tap logging, activity and context tags, thought diaries and quick-relief tools.</li>
          </ul>
          <p>I borrowed the ideas, not the visuals: the palette, shapes and wording here are my own.</p>
        </section>

        <section className="mt-12" aria-labelledby="principles">
          <h2 id="principles" className="font-display text-3xl">Design principles</h2>
          <ol className="mt-4 space-y-3">
            {principles.map(([t, d], i) => (
              <li key={t}><Card className="flex gap-4 p-4"><span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold">{i + 1}</span><p><strong>{t}.</strong> {d}</p></Card></li>
            ))}
          </ol>
        </section>

        <section className="mt-12" aria-labelledby="decisions">
          <h2 id="decisions" className="font-display text-3xl">Key decisions</h2>
          <div className="mt-4 space-y-5">
            {decisions.map((d) => (
              <Card key={d.title} className="space-y-2">
                <h3 className="text-xl font-semibold">{d.title}</h3>
                <p><span className="font-medium">Problem.</span> {d.problem}</p>
                <p><span className="font-medium">Decision.</span> {d.decision}</p>
                <p><span className="font-medium">Why.</span> {d.why}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="system">
          <h2 id="system" className="font-display text-3xl">Visual system</h2>
          <p className="mt-2">Soft beige, grey and green neutrals with one muted teal. The check-in shape moves along an indigo, teal and amber ramp so mood is never shown with a single alarming color.</p>
          <Card className="mt-5 space-y-6">
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {swatches.map(([name, v]) => (
                <li key={name}>
                  <div className="h-14 rounded-2xl border border-border" style={{ background: v }} />
                  <p className="mt-1 text-xs text-muted-foreground">{name}</p>
                </li>
              ))}
            </ul>
            <div role="img" className="flex flex-wrap items-end justify-between gap-2" aria-label="The check-in shape from very unpleasant to very pleasant, seven steps">
              {[1, 2, 3, 4, 5, 6, 7].map((m) => <MoodBlob key={m} mood={m} size={72} />)}
            </div>
            <p className="text-sm text-muted-foreground">Type: Fraunces for headings, Public Sans for interface text. Layouts are built from a shared page header, section and Apple Health style grouped list, and every multi-step task uses the same step frame. Rounded surfaces, large touch targets, and color is never the only signal. See the <Link href="/design-system" className="font-medium text-primary hover:underline">design system</Link>.</p>
          </Card>
        </section>

        <section className="mt-12 space-y-3" aria-labelledby="a11y">
          <h2 id="a11y" className="font-display text-3xl">Accessibility</h2>
          <ul className="list-disc space-y-1.5 pl-6">
            <li>Semantic landmarks, labeled controls and a real progress bar in multi-step flows.</li>
            <li>Visible focus rings, keyboard operation, and thumb-sized touch targets (primary actions are 44px or taller).</li>
            <li>Reduced-motion support, including the breathing exercise, which always shows its instruction as text.</li>
            <li>Light, dark and system themes, three text sizes and a higher-contrast option.</li>
            <li>Status and trends always include words or icons, never color alone.</li>
          </ul>
          <p>The repo includes automated Playwright and axe checks. They are a floor, not a substitute for testing with people who use assistive technology, which is still to do.</p>
        </section>

        <section className="mt-12 space-y-3" aria-labelledby="limits">
          <h2 id="limits">
            <span className="font-display text-3xl">Limits and what is next</span>
          </h2>
          <ul className="list-disc space-y-1.5 pl-6">
            <li>Only English is supported today, and there is no offline mode.</li>
            <li>This is a demo with synthetic data and no backend. A real product would need a HIPAA-eligible host with a signed BAA, real authentication and audit logging.</li>
            <li>Clinical content, especially the self-harm response, would need review by licensed clinicians.</li>
            <li>No usability testing has been done yet. A full plan is written in docs/usability-test-plan.md: five clients and three therapists, with tasks for check-in, sharing and session prep.</li>
          </ul>
        </section>

        <section className="mt-12 space-y-3" aria-labelledby="stack">
          <h2 id="stack" className="font-display text-3xl">Built with</h2>
          <p>Next.js (App Router), TypeScript, Tailwind CSS, hand-built SVG charts, browser storage for the demo, Vitest and Playwright for tests, deployed on Vercel.</p>
        </section>

        <div className="mt-14 flex flex-wrap gap-3">
          <Link href="/welcome" className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-medium text-primary-foreground">Try the client app</Link>
          <Link href="/dashboard" className="inline-flex h-12 items-center rounded-full border border-border bg-surface px-6 font-medium">Open the therapist view</Link>
        </div>
      </main>
    </SiteShell>
  );
}
