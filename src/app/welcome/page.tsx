"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bell, Brain, HeartPulse, Lock, PartyPopper, Sprout } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { FlowActions, FlowFrame, FlowIntro } from "@/components/flow";
import { List, ListRow } from "@/components/ui/list";
import { Switch } from "@/components/ui/field";
import { StoreProvider, useStore, type Sharing } from "@/lib/store";
import { Wordmark } from "@/components/wordmark";

const shareRows: { key: keyof Sharing; title: string; help: string }[] = [
  { key: "mood", title: "Mood check-ins", help: "Helps your therapist see how your weeks are going." },
  { key: "thoughtRecords", title: "Thought records", help: "Lets you work through them together." },
  { key: "assessments", title: "Questionnaire results", help: "PHQ-9 and GAD-7 scores over time." },
  { key: "journal", title: "Journal entries", help: "Off by default. You can still share single entries." },
];

function Onboarding() {
  const { state, setSharing, setPrefs } = useStore();
  const [step, setStep] = useState(0);
  const total = 4;

  return (
    <div className="grid h-dvh overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <aside aria-hidden className="relative hidden overflow-hidden lg:block">
        <Image
          src="https://images.unsplash.com/photo-1758876023053-3aa541a0935b?fm=jpg&q=75&w=1400&auto=format&fit=crop"
          alt=""
          fill
          unoptimized
          priority
          sizes="45vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1f3328]/85 via-[#1f3328]/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <p className="font-display text-4xl leading-tight">A few minutes a day is enough.</p>
          <p className="mt-3 max-w-md text-white/85">Check in, try a short exercise, or write a few lines. You decide what your therapist sees.</p>
        </div>
      </aside>

      <main id="main" className="flex h-dvh min-h-0 flex-col px-6 md:px-12">
        <div className="mx-auto flex w-full max-w-xl shrink-0 items-center justify-between py-6 lg:py-8">
          <Link href="/" className="text-2xl" aria-label="Steady home"><Wordmark /></Link>
          {step < total - 1 && <Link href="/today" className="text-sm font-medium text-primary hover:underline">Skip for now</Link>}
        </div>

        <FlowFrame
          step={step}
          total={total}
          fill
          className="min-h-0 flex-1"
          footer={
            step < total - 1 ? (
              <FlowActions>
                {step > 0 && <Button variant="outline" size="lg" onClick={() => setStep(step - 1)}>Back</Button>}
                <Button size="lg" onClick={() => setStep(step + 1)}>{step === 0 ? "Get started" : "Continue"}</Button>
              </FlowActions>
            ) : (
              <Link href="/today" onClick={() => setPrefs({ onboarded: true })} className={`${buttonVariants({ size: "lg" })} w-full`}>
                Go to Today
              </Link>
            )
          }
        >
          {step === 0 && (
            <div className="space-y-8">
              <FlowIntro
                icon={Sprout}
                title="Small steps between sessions"
                description="Steady helps you practice what you are working on in therapy: noticing how you feel, working through hard thoughts, and doing things that help."
              />
              <List>
                <ListRow icon={HeartPulse} tone="rose" title="Check in" description="Name how you feel in under a minute." />
                <ListRow icon={Brain} tone="violet" title="Practice" description="Short CBT exercises, picked with your therapist." />
                <ListRow icon={Lock} tone="teal" title="Stay in control" description="Nothing is shared unless you turn it on." />
              </List>
              <p className="text-sm text-muted-foreground">Steady does not replace your therapist, and it is not for emergencies. If you need help right now, call or text 988.</p>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-8">
              <FlowIntro
                icon={Lock}
                tone="teal"
                title="You decide what is shared"
                description="Everything starts private to you. Turn on what you want your therapist to see. You can change this any time in your profile."
              />
              <List>
                {shareRows.map((r) => (
                  <ListRow
                    key={r.key}
                    title={r.title}
                    description={r.help}
                    trailing={<Switch checked={state.sharing[r.key]} onChange={(v) => setSharing(r.key, v)} label={`Share ${r.title.toLowerCase()}`} />}
                  />
                ))}
              </List>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-8">
              <FlowIntro
                icon={Bell}
                tone="amber"
                title="Want a daily reminder?"
                description="A once-a-day reminder to check in. You can turn it off any time. In this demo no notifications are actually sent."
              />
              <List>
                <ListRow
                  title="Daily reminder"
                  trailing={<Switch checked={state.prefs.reminders} onChange={(v) => setPrefs({ reminders: v })} label="Daily reminder" />}
                />
                {state.prefs.reminders && (
                  <ListRow
                    title={<label htmlFor="rt">Time</label>}
                    trailing={
                      <input id="rt" type="time" value={state.prefs.reminderTime} onChange={(e) => setPrefs({ reminderTime: e.target.value })} className="h-10 rounded-xl border border-border bg-background px-3" />
                    }
                  />
                )}
              </List>
            </div>
          )}
          {step === 3 && (
            <FlowIntro icon={PartyPopper} title="You are all set" description="Start with a check-in. It takes under a minute." />
          )}
        </FlowFrame>
      </main>
    </div>
  );
}

export default function WelcomePage() {
  return (
    <>
      <StoreProvider>
        <Onboarding />
      </StoreProvider>
    </>
  );
}
