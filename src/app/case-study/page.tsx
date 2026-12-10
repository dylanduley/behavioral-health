import Link from "next/link";
import { ArrowRight, ClipboardList, HeartHandshake, MessageSquareText, ShieldCheck, Smile, Users } from "lucide-react";
import { SiteShell } from "@/components/home/site-shell";
import { DashboardFrame } from "@/components/home/dashboard-frame";
import { SharingDemo } from "@/components/home/sharing-demo";
import { MoodBlob } from "@/components/mood-blob";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/ui/list";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Design case study",
  description: "How I designed Steady, a concept app that helps therapy clients practice between sessions and helps their therapists prepare.",
};

const h2 = "font-display text-3xl tracking-tight";

const facts = [
  ["What it is", "A concept app, not a real product"],
  ["My role", "Product design and front-end build, solo"],
  ["Platforms", "Phone and desktop web"],
  ["Data", "Made-up sample clients"],
] as const;

const steps = [
  { icon: Smile, tone: "green", title: "The client checks in", body: "A quick mood check-in, a journal, and short exercises their therapist suggested." },
  { icon: ShieldCheck, tone: "teal", title: "They choose what to share", body: "Everything starts private. Sharing is switched on one kind of entry at a time." },
  { icon: Users, tone: "sky", title: "The therapist sees who needs attention", body: "A list of clients sorted by who may be struggling, with plain labels." },
  { icon: MessageSquareText, tone: "amber", title: "Both arrive ready to talk", body: "The client's own list of topics shows up in the therapist's session prep." },
] as const;

const decisions = [
  {
    title: "A check-in that takes under a minute",
    did: "One slider from very unpleasant to very pleasant. A shape changes color as you move it. Feeling words and tags come after, and they're optional.",
    why: "On a bad day, a long form is the first thing people skip. The slider on its own counts as a complete check-in.",
    href: "/today",
  },
  {
    title: "Sharing is off until the client turns it on",
    did: "Separate switches for mood, thought records, questionnaires and journal entries, plus a switch on each journal entry. If something isn't shared, the therapist sees a note saying so instead of an empty chart.",
    why: "People write less honestly when they aren't sure who will read it. The note on the therapist side means a missing chart is never a mystery.",
    href: "/profile#sharing",
  },
  {
    title: "A caseload sorted by who needs attention",
    did: "Each client gets a plain label like Improving or Worsening, with the actual score next to it. The list puts the people who may need attention first.",
    why: "Raw scores make a therapist do the math across weeks. A label is faster to scan, and keeping the number visible leaves the judgment with them.",
    href: "/dashboard",
    visual: true,
  },
  {
    title: "Session prep in one place",
    did: "Before a session, one page shows what changed since last time, anything newly shared, open homework, and the topics the client wants to cover.",
    why: "Therapists often have a few minutes between appointments. One page beats clicking through five tabs.",
    href: "/clients/c1/prep",
  },
  {
    title: "A careful response to a hard answer",
    did: "One question on the PHQ-9 depression questionnaire asks about thoughts of self-harm. If someone answers yes, they see a caring message, a button to call or text 988, and their safety plan before their score. The therapist gets an alert. Nothing contacts anyone automatically.",
    why: "A bare score is the wrong reply to that answer. This would need review by licensed clinicians before any real use.",
    href: "/assessments/phq9",
  },
] as const;

const details = [
  "Streaks show “5 of 7 days” and say that missing a day is okay, instead of resetting to zero.",
  "Thinking traps like “mind reading” are explained in everyday words, and choosing one is optional.",
  "Therapists can write their own assignment, and the client decides whether to share their answer.",
  "Crisis help sits where people look in a hard moment (Today, the safety plan, Profile), not in the main menu.",
  "Both apps use the same layout, so switching between the client and therapist views feels familiar.",
];

const glossary = [
  ["CBT", "Cognitive behavioral therapy. A common, well-studied type of talk therapy built around practicing skills, often with homework between sessions."],
  ["PHQ-9 and GAD-7", "Short standard questionnaires for depression and anxiety. Therapists use them to track progress over time."],
  ["988", "The US Suicide and Crisis Lifeline. Anyone can call or text it."],
  ["Safety plan", "A short plan, written when someone feels okay, listing what helps and who to contact in a hard moment."],
] as const;

export default function CaseStudy() {
  return (
    <SiteShell current="case-study">
      <main id="main" className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <header>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Case study</p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl">Steady: a therapy companion for clients and their therapists</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Steady helps people practice what they learn in therapy during the week, and helps their therapist see how that week went before the next session. I designed and built
            both sides: an app for clients and a dashboard for therapists.
          </p>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-surface px-5 py-4">
                <dt className="text-sm text-muted-foreground">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/welcome" className={buttonVariants()}>Try the client app <ArrowRight aria-hidden size={16} /></Link>
            <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>Open the therapist view</Link>
          </div>
        </header>

        <section className="mt-16" aria-labelledby="problem">
          <h2 id="problem" className={h2}>The problem</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            <p>
              In cognitive behavioral therapy (CBT), a lot of the progress happens between sessions. Clients are asked to track their mood, write down stressful thoughts and try small
              exercises during the week.
            </p>
            <p>Two things get in the way:</p>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Card className="flex gap-4">
              <IconTile icon={Smile} tone="green" />
              <div>
                <p className="font-semibold">For clients</p>
                <p className="mt-1 text-muted-foreground">The homework is easy to forget and hard to start on a bad day. Many tools feel like filling in forms.</p>
              </div>
            </Card>
            <Card className="flex gap-4">
              <IconTile icon={ClipboardList} tone="sky" />
              <div>
                <p className="font-semibold">For therapists</p>
                <p className="mt-1 text-muted-foreground">They don&apos;t see any of it until the next appointment, so the start of each session goes to catching up.</p>
              </div>
            </Card>
          </div>
          <p className="mt-5 text-lg leading-relaxed">
            My goal was to make the practice small and welcoming for clients, and give therapists a quick, honest picture of the week, while the client stays in charge of their own information.
          </p>
        </section>

        <section className="mt-16" aria-labelledby="how">
          <h2 id="how" className={h2}>How it works</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Card className="flex h-full gap-4">
                  <IconTile icon={s.icon} tone={s.tone} />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Step {i + 1}</p>
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-1 text-muted-foreground">{s.body}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-lg leading-relaxed">
            Sharing is the part that connects the two apps, so here it is working. Flip a switch on the left and watch what the therapist sees on the right.
          </p>
          <div className="mt-5"><SharingDemo /></div>
        </section>

        <section className="mt-16" aria-labelledby="research">
          <h2 id="research" className={h2}>What I looked at first</h2>
          <p className="mt-4 text-lg leading-relaxed">
            I didn&apos;t interview users for this project. Instead I studied apps that already handle these moments well, and borrowed ideas rather than visuals:
          </p>
          <ul className="mt-4 space-y-3 text-lg leading-relaxed">
            <li><strong>Apple Health</strong> for a calm summary screen and a mood log that starts with a single slider.</li>
            <li><strong>BetterHelp</strong> for worksheets a therapist assigns and a journal the client can choose to share.</li>
            <li><strong>Mood and CBT apps</strong> like Daylio, How We Feel and MindShift for one-tap logging, tags and thought diaries.</li>
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="decisions">
          <h2 id="decisions" className={h2}>Five decisions that shaped it</h2>
          <div className="mt-6 space-y-4">
            {decisions.map((d, i) => (
              <Card key={d.title} className="p-6 md:p-7">
                <p className="text-sm font-medium text-primary">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-xl font-semibold">{d.title}</h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-6">
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground">What I did</p>
                    <p className="mt-1 leading-relaxed">{d.did}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground">Why</p>
                    <p className="mt-1 leading-relaxed">{d.why}</p>
                  </div>
                </div>
                {"visual" in d && <div className="mt-6"><DashboardFrame /></div>}
                <Link href={d.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                  See it in the app <ArrowRight aria-hidden size={15} />
                </Link>
              </Card>
            ))}
          </div>

          <h3 className="mt-10 text-xl font-semibold">Smaller details</h3>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
            {details.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="look">
          <h2 id="look" className={h2}>How it looks and feels</h2>
          <p className="mt-4 text-lg leading-relaxed">
            I wanted it to feel calm and trustworthy, closer to a good clinic waiting room than a fitness app. That meant soft greens and beiges, one serif for headings, plenty of space,
            and no alarming red for low moods. The check-in shape moves from deep blue to teal to warm amber instead.
          </p>
          <Card className="mt-5">
            <div role="img" aria-label="The check-in shape at each of the seven mood levels, from very unpleasant to very pleasant" className="flex flex-wrap items-end justify-between gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((m) => <MoodBlob key={m} mood={m} size={64} />)}
            </div>
            <div className="mt-3 flex justify-between text-sm text-muted-foreground">
              <span>Very unpleasant</span><span>Very pleasant</span>
            </div>
          </Card>
          <p className="mt-5 text-lg leading-relaxed">
            It also has to work for everyone: it supports keyboards and screen readers, three text sizes, a higher-contrast mode, dark mode, and reduced motion. Status is always written
            out, never shown by color alone. Automated accessibility checks run on every main page. The full set of colors and components is on the{" "}
            <Link href="/design-system" className="font-medium text-primary hover:underline">design system</Link> page.
          </p>
        </section>

        <section className="mt-16" aria-labelledby="next">
          <h2 id="next" className={h2}>What I&apos;d do next</h2>
          <ul className="mt-4 space-y-3 text-lg leading-relaxed">
            <li><strong>Test it with real people.</strong> I haven&apos;t done usability testing yet. I&apos;ve written a plan for five clients and three therapists, covering check-ins, sharing and session prep.</li>
            <li><strong>Get clinical review.</strong> Licensed clinicians would need to check the wording, especially the self-harm response.</li>
            <li><strong>Make it real.</strong> Today everything lives in your browser. A real version needs secure accounts and a server that meets US health privacy law (HIPAA).</li>
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="glossary">
          <h2 id="glossary" className={h2}>A few terms</h2>
          <dl className="mt-5 divide-y divide-border overflow-hidden rounded-card border border-border bg-surface">
            {glossary.map(([k, v]) => (
              <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16" aria-labelledby="stack">
          <h2 id="stack" className={h2}>Built with</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Next.js, TypeScript and Tailwind CSS, with hand-drawn SVG charts. Data is saved in the browser for the demo. Tests use Vitest and Playwright, and the site is hosted on Vercel.
          </p>
        </section>

        <Card className="mt-16 flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <IconTile icon={HeartHandshake} tone="green" size="lg" />
            <div>
              <p className="text-lg font-semibold">The best way to understand it is to try it.</p>
              <p className="text-muted-foreground">Open both views in two tabs and they update each other.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/welcome" className={buttonVariants()}>Client app</Link>
            <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>Therapist view</Link>
          </div>
        </Card>
      </main>
    </SiteShell>
  );
}
