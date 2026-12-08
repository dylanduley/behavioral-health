"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AlertTriangle, ArrowDownRight, ArrowUpRight, ChevronRight, Search, Users } from "lucide-react";
import { IconTile } from "@/components/ui/list";
import { Card } from "@/components/ui/card";
import { Chip, Label, Select } from "@/components/ui/field";
import { Sparkline } from "@/components/charts/sparkline";
import { OutcomeBadge } from "@/components/outcome-badge";
import { sectionLabel } from "@/components/page-header";
import { outcomeWeight } from "@/lib/outcomes";
import { clients } from "@/lib/seed";
import { useLiveClients } from "@/lib/use-live-client";
import { Item9Alert, NewSharedBadge } from "./live-extras";
import { NextSession } from "@/components/next-session";

type Filter = "all" | "attention" | "worsening" | "improving" | "engagement";
type Sort = "priority" | "name" | "checkins" | "phq";

const flagText = {
  "low-mood-streak": "Low mood most days this week",
  "missed-checkins": "Few check-ins recently",
} as const;

const trendWord = { up: "Brighter", down: "Lower", steady: "Steady" } as const;
const positive = new Set(["response", "remission", "improving", "minimal"]);

export function Caseload({ upcoming }: { upcoming?: React.ReactNode }) {
  const live = useLiveClients(clients);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("priority");

  const rows = useMemo(
    () =>
      live.map(({ client, data }) => {
        const worsening = data.phqOutcome.status === "worsening" || data.gadOutcome.status === "worsening";
        const reasons = [
          ...(data.item9 ? ["PHQ-9 item 9 endorsed"] : []),
          ...(client.flag ? [flagText[client.flag]] : []),
          ...(worsening ? ["Questionnaire scores rising"] : []),
        ];
        const lowEngagement = data.checkedInDays <= 3;
        const priority =
          (data.item9 ? 100 : 0) + (client.flag ? 25 : 0) + Math.max(outcomeWeight(data.phqOutcome.status), outcomeWeight(data.gadOutcome.status)) + (lowEngagement ? 15 : 0);
        return {
          client,
          data,
          worsening,
          reasons,
          lowEngagement,
          needsAttention: reasons.length > 0,
          improving: positive.has(data.phqOutcome.status) || positive.has(data.gadOutcome.status),
          priority,
        };
      }),
    [live],
  );

  const counts = {
    all: rows.length,
    attention: rows.filter((r) => r.needsAttention).length,
    worsening: rows.filter((r) => r.worsening).length,
    improving: rows.filter((r) => r.improving).length,
    engagement: rows.filter((r) => r.lowEngagement).length,
  };

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "attention", label: "Needs attention" },
    { id: "worsening", label: "Worsening" },
    { id: "improving", label: "Improving" },
    { id: "engagement", label: "Low engagement" },
  ];

  const shown = rows
    .filter((r) => r.client.name.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((r) => {
      switch (filter) {
        case "attention": return r.needsAttention;
        case "worsening": return r.worsening;
        case "improving": return r.improving;
        case "engagement": return r.lowEngagement;
        default: return true;
      }
    })
    .sort((a, b) => {
      const byName = a.client.name.localeCompare(b.client.name);
      switch (sort) {
        case "name": return byName;
        case "checkins": return a.data.checkedInDays - b.data.checkedInDays || byName;
        case "phq": return b.data.phq - a.data.phq || byName;
        default: return b.priority - a.priority || byName;
      }
    });

  return (
    <div className="space-y-10">
      <Item9Alert />

      <section aria-labelledby="highlights">
        <h2 id="highlights" className="sr-only">Highlights</h2>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border lg:grid-cols-4">
          {[
            { label: "Active clients", value: counts.all, Icon: Users, tone: "teal" as const },
            { label: "Need attention", value: counts.attention, Icon: AlertTriangle, tone: "rose" as const },
            { label: "Scores worsening", value: counts.worsening, Icon: ArrowUpRight, tone: "amber" as const },
            { label: "Improving", value: counts.improving, Icon: ArrowDownRight, tone: "green" as const },
          ].map(({ label, value, Icon, tone }) => (
            <li key={label} className="flex items-center gap-4 bg-surface p-5">
              <IconTile icon={Icon} tone={tone} />
              <div>
                <p className="text-3xl font-semibold leading-none">{value}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{label}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {upcoming}

      <section aria-labelledby="all">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 id="all" className={sectionLabel}>All clients</h2>
          <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
            Showing {shown.length} of {rows.length}{sort === "priority" ? ", highest priority first" : ""}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Label htmlFor="q" className="sr-only">Search clients by name</Label>
            <Search aria-hidden size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              id="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name"
              className="h-11 w-full rounded-full border border-border bg-surface pl-10 pr-4 transition-colors placeholder:text-muted-foreground hover:border-foreground/30 focus:border-primary"
            />
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="sort" className="shrink-0 text-sm text-muted-foreground">Sort by</Label>
            <Select id="sort" wrapperClassName="flex-1 sm:flex-none" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-11 rounded-full">
              <option value="priority">Priority</option>
              <option value="name">Name</option>
              <option value="checkins">Fewest check-ins</option>
              <option value="phq">Highest PHQ-9</option>
            </Select>
          </div>
        </div>

        <div role="group" aria-label="Filter clients" className="mt-3 flex flex-wrap gap-2">
          {filters.map((f) => (
            <Chip key={f.id} selected={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} <span className="ml-1 font-normal">{counts[f.id]}</span>
            </Chip>
          ))}
        </div>

        <ul className="mt-4 divide-y divide-border overflow-hidden rounded-card border border-border bg-surface md:hidden">
          {shown.length === 0 && <li className="px-4 py-8 text-center text-muted-foreground">No clients match. Try clearing the search or filter.</li>}
          {shown.map(({ client: c, data: d, reasons }) => (
            <li key={c.id}>
              <Link href={`/clients/${c.id}`} className="flex items-center gap-3.5 px-4 py-3.5 hover:bg-muted/60">
                <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary">{c.initials}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{c.name}{c.id === "c1" && <NewSharedBadge />}</span>
                  <span className={`block truncate text-sm ${reasons.length ? "text-danger" : "text-muted-foreground"}`}>
                    {reasons.length ? reasons.join(" · ") : `PHQ-9 ${d.phq} · ${d.checkedInDays} of 7 check-ins`}
                  </span>
                </span>
                <ChevronRight aria-hidden size={18} className="shrink-0 text-muted-foreground/70" />
              </Link>
            </li>
          ))}
        </ul>

        <Card className="mt-4 hidden overflow-x-auto p-0 md:block" tabIndex={0} role="region" aria-label="Client table">
          <table className="w-full min-w-[44rem] text-left">
            <thead className="border-b border-border bg-muted/40 text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="whitespace-nowrap px-5 py-3.5 font-medium">Client</th>
                <th scope="col" className="whitespace-nowrap px-5 py-3.5 font-medium">Outcomes</th>
                <th scope="col" className="whitespace-nowrap px-5 py-3.5 font-medium">Mood</th>
                <th scope="col" className="whitespace-nowrap px-5 py-3.5 font-medium">Check-ins <span className="font-normal">(7 days)</span></th>
                <th scope="col" className="whitespace-nowrap px-5 py-3.5 font-medium">Next session</th>
              </tr>
            </thead>
            <tbody>
              {shown.length === 0 && (
                <tr><td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">No clients match. Try clearing the search or filter.</td></tr>
              )}
              {shown.map(({ client: c, data: d, reasons }) => (
                <tr key={c.id} className="border-b border-border align-middle transition-colors last:border-0 hover:bg-muted/40">
                  <th scope="row" className="px-5 py-4 font-medium">
                    <Link href={`/clients/${c.id}`} className="flex items-start gap-3 hover:underline">
                      <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary">{c.initials}</span>
                      <span>
                        <span>{c.name}{c.id === "c1" && <NewSharedBadge />}</span>
                        {reasons.length > 0 && <span className="mt-0.5 block text-sm font-normal text-danger">{reasons.join(" · ")}</span>}
                      </span>
                    </Link>
                  </th>
                  <td className="space-y-1.5 px-5 py-4">
                    <OutcomeBadge outcome={d.phqOutcome} measure={`PHQ-9 (${d.phq})`} className="flex" />
                    <OutcomeBadge outcome={d.gadOutcome} measure={`GAD-7 (${d.gad})`} className="flex" />
                  </td>
                  <td className="px-5 py-4">
                    {d.moodShared ? (
                      <div className="flex items-center gap-3">
                        <Sparkline values={d.moodData.map((p) => p.value)} min={1} max={7} color="var(--primary)" className="h-6 w-20" />
                        <span className="text-sm text-muted-foreground">{d.trend ? trendWord[d.trend.direction] : "Too few"}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">Not shared</span>
                    )}
                  </td>
                  <td className="px-5 py-4">{d.checkedInDays} of 7</td>
                  <td className="whitespace-nowrap px-5 py-4 text-sm"><NextSession client={c} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <p className="mt-4 text-sm text-muted-foreground">
          Outcome labels use demo thresholds (for example, a 50% drop from baseline is shown as &quot;Responding&quot;). They support, and never replace, clinical judgment.
        </p>
      </section>
    </div>
  );
}
