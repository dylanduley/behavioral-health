"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarClock, CalendarPlus, History, ListChecks, MessageCircle, MapPin, ShieldCheck, Video } from "lucide-react";
import { PageHeader, Section } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { List, ListRow } from "@/components/ui/list";
import { useToast } from "@/components/toast";
import { downloadText } from "@/lib/download";
import { clients, nextSessionDate, nextSessionLabel } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { shortDate } from "@/lib/utils";

const me = clients[0];

function icsStamp(d: Date) {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export default function SessionsPage() {
  const { state, ready, sendMessage } = useStore();
  const { toast } = useToast();
  const [when, setWhen] = useState<{ label: string; date: Date } | null>(null);
  const [asked, setAsked] = useState(false);
  useEffect(() => setWhen({ label: nextSessionLabel(me), date: nextSessionDate(me) }), []);

  const past = [...(state.sessionNotes.c1 ?? [])].sort((a, b) => b.date.localeCompare(a.date));
  const video = me.nextSession.format === "Video";
  const agenda = state.agenda.filter((a) => !a.covered).length;

  const addToCalendar = () => {
    if (!when) return;
    const end = new Date(when.date.getTime() + 50 * 60 * 1000);
    downloadText(
      "steady-session.ics",
      [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Steady demo//EN", "BEGIN:VEVENT",
        `UID:steady-${when.date.getTime()}@demo`, `DTSTAMP:${icsStamp(new Date())}`,
        `DTSTART:${icsStamp(when.date)}`, `DTEND:${icsStamp(end)}`,
        "SUMMARY:Therapy session with Dr. Demo Therapist", `LOCATION:${video ? "Video" : "Office"}`,
        "END:VEVENT", "END:VCALENDAR",
      ].join("\r\n"),
      "text/calendar",
    );
    toast("Calendar file downloaded");
  };

  const reschedule = () => {
    sendMessage("client", "Could we find a different time for our next session?");
    setAsked(true);
    toast("Request sent to Dr. Demo");
  };

  return (
    <div className="space-y-10">
      <PageHeader title="Sessions" description="Your appointments with Dr. Demo Therapist. Each session is 50 minutes." />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start lg:gap-x-8">
        <Section id="upcoming" title="Up next">
          <Card className="overflow-hidden p-0">
            <div className="texture px-6 py-7 text-white">
              <p className="text-sm font-medium text-white/80">Next session</p>
              <p className="mt-1 font-display text-3xl leading-tight" suppressHydrationWarning>{when?.label ?? " "}</p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm">
                {video ? <Video aria-hidden size={15} /> : <MapPin aria-hidden size={15} />} {me.nextSession.format} · 50 min
              </p>
            </div>
            <div className="space-y-4 p-6">
              <div className="flex flex-wrap gap-3">
                {video && (
                  <Button disabled aria-describedby="join-help"><Video aria-hidden size={16} /> Join video session</Button>
                )}
                <Button variant="outline" onClick={addToCalendar}><CalendarPlus aria-hidden size={16} /> Add to calendar</Button>
              </div>
              {video && <p id="join-help" className="text-sm text-muted-foreground">The video link opens 10 minutes before the session. In this demo no call is made.</p>}
              <div className="border-t border-border pt-4">
                {asked ? (
                  <p role="status" className="text-sm">You asked for a different time. Dr. Demo will reply in <Link href="/messages" className="font-medium text-primary hover:underline">Messages</Link>.</p>
                ) : (
                  <button type="button" onClick={reschedule} className="text-sm font-medium text-primary hover:underline">Ask to reschedule</button>
                )}
              </div>
            </div>
          </Card>
        </Section>

        <div className="space-y-10">
          <Section id="prepare" title="Before you go">
            <List>
              <ListRow href="/today" icon={ListChecks} tone="green" title="Things to discuss" meta={ready ? `${agenda} added` : undefined} description="Your therapist sees these before the session." />
              <ListRow href="/messages" icon={MessageCircle} tone="sky" title="Messages" description="Short notes between sessions." />
              <ListRow href="/profile#sharing" icon={ShieldCheck} tone="teal" title="What I share" description="Check what your therapist can see before you meet." />
            </List>
          </Section>

          <Section id="past" title="Past sessions">
            {past.length === 0 ? (
              <List><ListRow icon={History} tone="neutral" title="No past sessions yet" /></List>
            ) : (
              <List>
                {past.map((n) => (
                  <ListRow
                    key={n.id}
                    icon={n.format === "Video" ? Video : CalendarClock}
                    tone="teal"
                    title={`${n.format} session`}
                    description="50 min with Dr. Demo Therapist"
                    meta={shortDate(n.date)}
                  />
                ))}
              </List>
            )}
            <p className="mt-3 text-sm text-muted-foreground">Your therapist&apos;s clinical notes are kept private to them.</p>
          </Section>
        </div>
      </div>
    </div>
  );
}
