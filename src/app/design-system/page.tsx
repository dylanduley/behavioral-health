import Link from "next/link";
import { SiteShell } from "@/components/home/site-shell";
import { docSectionTitle, PageIntro } from "@/components/home/page-intro";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MoodBlob } from "@/components/mood-blob";
import { OutcomeBadge } from "@/components/outcome-badge";
import { outcomeFor } from "@/lib/outcomes";
import { Check, X } from "lucide-react";
import { IconTile, List, ListRow, type Tone } from "@/components/ui/list";
import { exerciseIcon } from "@/components/exercise-icon";
import { exercises } from "@/lib/exercises";
import { Wordmark } from "@/components/wordmark";
import { ListDemo } from "./demos";

export const metadata = { title: "Design system" };

const colors = [
  ["background", "bg-background", "Page background. A warm off-white."],
  ["surface", "bg-surface", "Cards and inputs."],
  ["muted", "bg-muted", "Quiet fills and hover."],
  ["accent", "bg-accent", "Selected and calm highlights."],
  ["primary", "bg-primary", "Teal. Actions and progress."],
  ["warm", "bg-warm", "Soft highlight, for example the quiet-client note."],
  ["danger", "bg-danger", "Safety and worsening only. Always paired with an icon and words."],
] as const;

const outcomes = [
  outcomeFor("phq9", [18, 12, 8]),
  outcomeFor("phq9", [10, 10]),
  outcomeFor("phq9", [10, 15]),
  outcomeFor("phq9", [12, 3]),
  outcomeFor("phq9", [12]),
];

export default function DesignSystemPage() {
  return (
    <SiteShell current="design-system">
    <main id="main" className="mx-auto max-w-4xl space-y-16 px-6 py-12 md:py-16">
      <PageIntro
        eyebrow="Design system"
        title="The building blocks behind Steady"
        facts={[
          ["Colors", "7 tokens"],
          ["Type", "Fraunces and Public Sans"],
          ["Themes", "Light, dark, high contrast"],
          ["Motion", "Short fades only"],
        ]}
      >
        <p>
          A small set of colors and components used across both apps. The grouped lists take after Apple Health, and the plain, reassuring tone after BetterHelp. Every color works in
          light, dark and high-contrast modes, status is never shown by color alone, and primary buttons are at least 44px tall.
        </p>
      </PageIntro>

      <section aria-labelledby="color">
        <h2 id="color" className={docSectionTitle}>Color</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {colors.map(([name, cls, use]) => (
            <li key={name}>
              <Card className="flex items-center gap-4 p-4">
                <span className={`size-12 shrink-0 rounded-xl border border-border ${cls}`} aria-hidden />
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-sm text-muted-foreground">{use}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type">
        <h2 id="type" className={docSectionTitle}>Type</h2>
        <Card className="mt-4 space-y-3">
          <p className="text-3xl"><Wordmark /></p>
          <p className="font-display text-4xl">Fraunces for headings</p>
          <p className="text-lg">Public Sans for everything you read and tap. Body text is 16px or larger and scales with the text-size setting.</p>
          <p className="text-sm text-muted-foreground">Secondary text is 14px at minimum and keeps at least 4.5:1 contrast.</p>
        </Card>
      </section>

      <section aria-labelledby="buttons">
        <h2 id="buttons" className={docSectionTitle}>Buttons</h2>
        <Card className="mt-4 flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
          <Link href="/design-system" className={buttonVariants({ variant: "primary" })}>Link styled as button</Link>
        </Card>
      </section>

      <section aria-labelledby="layout">
        <h2 id="layout" className={docSectionTitle}>Page layout</h2>
        <p className="mt-1 text-muted-foreground">Every screen uses the same three parts, so titles, sections and spacing stay consistent.</p>
        <Card className="mt-4 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">PageHeader</p>
            <p className="mt-1.5 font-display text-[2rem] leading-tight tracking-tight">Page title</p>
            <p className="mt-2 text-muted-foreground">One description line in a slightly larger, muted style. An optional back link sits above and actions sit on the right.</p>
          </div>
          <div className="border-t border-border pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Section</p>
            <div className="mt-1.5 flex items-end justify-between"><p className="text-lg font-semibold tracking-tight">Section heading</p><span className="text-sm font-medium text-primary">Action</span></div>
            <p className="mt-0.5 text-sm text-muted-foreground">Sentence case, bold, no capitals or dividers. Content starts 12px below.</p>
          </div>
          <div className="border-t border-border pt-6 text-sm text-muted-foreground">
            Pages use one column on phones and up to two on desktop. Sections are 40px apart. The app has a fixed sidebar on desktop and a top bar, menu and tab bar on phones, identical for clients and clinicians.
          </div>
        </Card>
      </section>

      <section aria-labelledby="lists">
        <h2 id="lists" className={docSectionTitle}>Grouped lists</h2>
        <p className="mt-1 text-muted-foreground">Settings, exercises, check-ups and quick actions are rows in one rounded card, separated by hairlines. Try the controls.</p>
        <div className="mt-4"><ListDemo /></div>
      </section>

      <section aria-labelledby="tiles">
        <h2 id="tiles" className={docSectionTitle}>Icon tiles</h2>
        <p className="mt-1 text-muted-foreground">Soft tinted squares. Each exercise keeps one icon and color everywhere it appears.</p>
        <Card className="mt-4 space-y-5">
          <div className="flex flex-wrap gap-3">
            {(["green", "teal", "sky", "violet", "amber", "rose", "neutral"] as Tone[]).map((t) => (
              <span key={t} className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground"><IconTile icon={Check} tone={t} />{t}</span>
            ))}
          </div>
          <List>
            {exercises.slice(0, 4).map((e) => (
              <ListRow key={e.kind} icon={exerciseIcon[e.kind].icon} tone={exerciseIcon[e.kind].tone} title={e.title} meta={`${e.minutes} min`} />
            ))}
          </List>
        </Card>
      </section>

      <section aria-labelledby="flows">
        <h2 id="flows" className={docSectionTitle}>Step-by-step flows</h2>
        <p className="mt-1 text-muted-foreground">Onboarding, thought records, grounding and questionnaires share one frame: close on the left, segmented progress, one idea per screen, and Back and Continue at equal height.</p>
        <Card className="mt-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground"><X aria-hidden size={20} /></span>
            <div aria-hidden className="flex flex-1 gap-1.5">{[0, 1, 2, 3].map((i) => <span key={i} className={`h-1 flex-1 rounded-full ${i < 2 ? "bg-primary" : "bg-border"}`} />)}</div>
            <span className="text-sm text-muted-foreground">2 of 4</span>
          </div>
          <p className="mt-6 font-display text-3xl tracking-tight">One question per screen</p>
          <p className="mt-2 text-muted-foreground">If a step is long, only this middle part scrolls.</p>
          <div className="mt-6 flex gap-3"><Button variant="outline" size="lg">Back</Button><Button size="lg" className="flex-1">Continue</Button></div>
        </Card>
      </section>

      <section aria-labelledby="mood">
        <h2 id="mood" className={docSectionTitle}>Mood blob</h2>
        <p className="mt-1 text-muted-foreground">Shape and color respond to the rating. The words always appear next to it.</p>
        <Card className="mt-4 grid grid-cols-4 items-end justify-items-center gap-3 sm:grid-cols-7">
          {[1, 2, 3, 4, 5, 6, 7].map((m) => <MoodBlob key={m} mood={m} size={72} />)}
        </Card>
      </section>

      <section aria-labelledby="status">
        <h2 id="status" className={docSectionTitle}>Outcome status</h2>
        <p className="mt-1 text-muted-foreground">Plain labels with an icon. For these questionnaires a lower score is better, so improvement shows a down arrow.</p>
        <Card className="mt-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {outcomes.map((o) => <li key={o.status}><OutcomeBadge outcome={o} /></li>)}
          </ul>
        </Card>
      </section>

      <section aria-labelledby="principles">
        <h2 id="principles" className={docSectionTitle}>Principles in practice</h2>
        <Card className="mt-4"><ul className="list-disc space-y-1.5 pl-6">
          <li>Warm in tone. Alerts are plain sentences with an icon, without loud red banners.</li>
          <li>Streaks read &ldquo;3 of 7 days&rdquo; and say that missing a day is okay.</li>
          <li>Anything shared says who can see it, and every sharing change is logged.</li>
          <li>One main action per screen on a phone. Desktop adds a second column but keeps the same order.</li>
          <li>Motion is limited to short fades, and it turns off for people who prefer reduced motion.</li>
          <li>Crisis help sits where people look in a hard moment: Today, the safety plan and Profile.</li>
        </ul></Card>
      </section>
    </main>
    </SiteShell>
  );
}
