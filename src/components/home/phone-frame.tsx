import { BookOpen, Check, Home, MessageCircle, Dumbbell, TrendingUp } from "lucide-react";
import { Sparkline } from "@/components/charts/sparkline";
import { MoodBlob } from "@/components/mood-blob";
import { moodColor } from "@/lib/mood-color";
import { clients } from "@/lib/seed";
import { NextSession } from "@/components/next-session";

export function PhoneFrame({ className = "" }: { className?: string }) {
  const alex = clients[0];
  return (
    <div aria-hidden className={`flex aspect-[9/19.5] w-[20.5rem] shrink-0 flex-col rounded-[3rem] border-[10px] border-[#1c2129] bg-background p-4 shadow-xl ring-1 ring-black/10 ${className}`}>
      <div className="mx-auto mb-4 h-6 w-28 rounded-full bg-[#1c2129]" />
      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Thursday, Dec 3</p>
          <p className="font-display text-3xl leading-tight">Hi, Alex</p>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4">
          <MoodBlob mood={5} size={72} />
          <div>
            <p className="flex items-center gap-1 text-sm text-muted-foreground"><Check size={14} /> Checked in today</p>
            <p className="text-lg font-semibold">Slightly pleasant</p>
            <p className="text-sm text-muted-foreground">Calm, Settled</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-sm font-medium text-primary">Mood</p>
            <Sparkline values={alex.mood14} min={1} max={7} color={moodColor(5, 0.6, 0.14)} className="mt-3 h-8 w-full" />
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-sm font-medium text-primary">This week</p>
            <p className="mt-1 text-3xl font-semibold leading-none">5<span className="ml-1 text-sm font-normal text-muted-foreground">of 7 days</span></p>
          </div>
        </div>
        <div className="rounded-2xl bg-accent p-4">
          <p className="text-sm text-muted-foreground">From your therapist</p>
          <p className="font-medium">Thought record: team meeting</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="text-sm text-muted-foreground">Next session</p>
          <p className="font-medium"><NextSession client={alex} /></p>
        </div>
      </div>
      <div className="mt-auto flex justify-between border-t border-border px-3 pt-4 text-muted-foreground">
        <Home size={22} className="text-primary" /><Dumbbell size={22} /><BookOpen size={22} /><TrendingUp size={22} /><MessageCircle size={22} />
      </div>
    </div>
  );
}
