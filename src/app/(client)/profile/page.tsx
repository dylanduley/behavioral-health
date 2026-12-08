"use client";

import { BookOpen, CalendarDays, ClipboardCheck, FileLock2, GraduationCap, LifeBuoy, Phone, PlayCircle, RotateCcw, Target } from "lucide-react";
import { AppearanceSettings } from "@/components/appearance-settings";
import { pageTitle, Section } from "@/components/page-header";
import { Switch } from "@/components/ui/field";
import { List, ListRow } from "@/components/ui/list";
import { clients } from "@/lib/seed";
import { useStore, type Sharing } from "@/lib/store";

const rows: { key: keyof Sharing; title: string; help: string }[] = [
  { key: "mood", title: "Mood check-ins", help: "Your ratings, feeling words and tags." },
  { key: "thoughtRecords", title: "Thought records", help: "Completed records, including your balanced thought." },
  { key: "assessments", title: "Questionnaire results", help: "PHQ-9 and GAD-7 scores and answers." },
  { key: "journal", title: "Journal entries", help: "Off by default. You can also share entry by entry." },
];

export default function ProfilePage() {
  const { state, setSharing, setPrefs, reset } = useStore();
  const me = clients[0];

  return (
    <div className="space-y-10">
      <header className="flex items-center gap-5">
        <span aria-hidden className="flex size-20 shrink-0 items-center justify-center rounded-full bg-accent text-2xl font-semibold text-primary ring-1 ring-border">{me.initials}</span>
        <div className="min-w-0">
          <h1 className={pageTitle}>{me.name}</h1>
          <p className="mt-1 text-[1.0625rem] text-muted-foreground">Working with Dr. Demo Therapist</p>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-x-8">
        <div className="space-y-10">
          <Section id="sharing" title="Sharing with your therapist" description="You are in control. Turning something off hides it from your therapist's dashboard.">
            <List>
              {rows.map((r) => (
                <ListRow
                  key={r.key}
                  title={r.title}
                  description={r.help}
                  trailing={<Switch checked={state.sharing[r.key]} onChange={(v) => setSharing(r.key, v)} label={`Share ${r.title.toLowerCase()}`} />}
                />
              ))}
            </List>
          </Section>

          <Section id="reminders" title="Reminders" description="Demo only. No notifications are sent.">
            <List>
              <ListRow
                title="Daily check-in reminder"
                trailing={<Switch checked={state.prefs.reminders} onChange={(v) => setPrefs({ reminders: v })} label="Daily check-in reminder" />}
              />
              {state.prefs.reminders && (
                <ListRow
                  title={<label htmlFor="rtime">Time</label>}
                  trailing={<input id="rtime" type="time" value={state.prefs.reminderTime} onChange={(e) => setPrefs({ reminderTime: e.target.value })} className="h-10 rounded-xl border border-border bg-background px-3" />}
                />
              )}
            </List>
          </Section>

          <Section id="appearance" title="Appearance">
            <AppearanceSettings />
          </Section>
        </div>

        <div className="space-y-10">
          <Section id="help" title="If you need support now">
            <List>
              <ListRow href="tel:988" icon={Phone} tone="rose" title="Call or text 988" description="The Suicide and Crisis Lifeline, any time." />
              <ListRow icon={Phone} tone="neutral" title="Text HOME to 741741" description="Crisis Text Line. If you are in immediate danger, call 911." />
              <ListRow href="/safety-plan" icon={LifeBuoy} tone="rose" title="Open my safety plan" />
            </List>
          </Section>

          <Section id="more" title="More">
            <List>
              <ListRow href="/sessions" icon={CalendarDays} tone="teal" title="Sessions" description="Upcoming and past appointments." />
              <ListRow href="/goals" icon={Target} tone="green" title="My goals" />
              <ListRow href="/learn" icon={GraduationCap} tone="sky" title="Learn" />
              <ListRow href="/assessments" icon={ClipboardCheck} tone="amber" title="Check-ups" description="PHQ-9 and GAD-7" />
              <ListRow href="/privacy" icon={FileLock2} tone="violet" title="Privacy and my data" />
            </List>
          </Section>

          <Section id="demo" title="Demo" description="Entries are stored only in this browser.">
            <List>
              <ListRow href="/welcome" icon={PlayCircle} tone="neutral" title="Replay onboarding" />
              <ListRow href="/case-study" icon={BookOpen} tone="neutral" title="Read the design case study" />
              <ListRow onClick={reset} icon={RotateCcw} tone="neutral" title="Reset demo data" description="Start over with the sample data." />
            </List>
          </Section>
        </div>
      </div>
    </div>
  );
}
