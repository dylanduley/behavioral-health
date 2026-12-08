"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarClock, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/page-header";
import { IconTile } from "@/components/ui/list";
import { Label } from "@/components/ui/field";
import { clients } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { NextSession } from "@/components/next-session";

export function AgendaCard() {
  const { state, ready, addAgendaItem, removeAgendaItem } = useStore();
  const [text, setText] = useState("");
  const me = clients[0];

  return (
    <Section id="next-session" title="Next session" action={<Link href="/sessions" className="hover:underline">Details</Link>}>
    <Card>
      <div className="flex items-center gap-3.5">
        <IconTile icon={CalendarClock} tone="teal" />
        <div className="min-w-0">
          <p className="font-semibold"><NextSession client={me} /></p>
          <p className="text-sm text-muted-foreground">With Dr. Demo Therapist · {me.nextSession.format}</p>
        </div>
      </div>
      <p className="mt-4 border-t border-border pt-4 text-sm">Anything you want to make sure you talk about? Your therapist sees this before the session.</p>

      <ul className="mt-3 space-y-2" aria-label="Things to discuss">
        {ready && state.agenda.length === 0 && <li className="text-sm text-muted-foreground">Nothing added yet.</li>}
        {state.agenda.map((a) => (
          <li key={a.id} className="flex items-center justify-between gap-3 rounded-xl bg-muted px-4 py-2">
            <span>
              {a.text}
              {a.covered && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs font-medium">Discussed</span>}
            </span>
            <button type="button" aria-label={`Remove: ${a.text}`} onClick={() => removeAgendaItem(a.id)} className="inline-flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-border">
              <X aria-hidden size={16} />
            </button>
          </li>
        ))}
      </ul>

      <form
        className="mt-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          addAgendaItem(text.trim());
          setText("");
        }}
      >
        <Label htmlFor="agenda-new" className="sr-only">Add something to discuss</Label>
        <div className="flex gap-2">
          <input
            id="agenda-new"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add something to discuss"
            className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 transition-colors placeholder:text-muted-foreground hover:border-foreground/30 focus:border-primary"
          />
          <Button type="submit" disabled={!text.trim()}><Plus aria-hidden size={16} /> Add</Button>
        </div>
      </form>
    </Card>
    </Section>
  );
}
