"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin, Video } from "lucide-react";
import { Section } from "@/components/page-header";
import { clients, nextSessionDate } from "@/lib/seed";

/** This week's appointments, soonest first, each with a shortcut to session prep. */
export function UpcomingSessions() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const list = [...clients].sort((a, b) => a.nextSession.inDays - b.nextSession.inDays);

  return (
    <Section id="upcoming" title="This week's sessions" description="Open prep to see what each client wants to talk about.">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((c) => {
          const d = now ? nextSessionDate(c, now) : null;
          const nameId = `up-${c.id}`;
          return (
            <li key={c.id} className="flex flex-col rounded-card border border-border bg-surface p-4">
              <p className="text-sm font-medium text-primary" suppressHydrationWarning>
                {d ? (c.nextSession.inDays === 1 ? "Tomorrow" : d.toLocaleDateString("en-US", { weekday: "long" })) : " "}
              </p>
              <p className="mt-0.5 text-2xl font-semibold tabular-nums">{c.nextSession.time}</p>
              <p id={nameId} className="mt-3 font-medium">{c.name}</p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                {c.nextSession.format === "Video" ? <Video aria-hidden size={14} /> : <MapPin aria-hidden size={14} />} {c.nextSession.format}
              </p>
              <Link href={`/clients/${c.id}/prep`} aria-describedby={nameId} className="mt-4 inline-flex h-9 items-center justify-center rounded-full border border-border text-sm font-medium hover:bg-muted">
                Prepare
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
