"use client";

import { useState } from "react";
import { Info, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label, Textarea } from "@/components/ui/field";
import { useStore } from "@/lib/store";
import { cn, shortDate } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";

export function NotesThread({ viewer, otherName, clientId = "c1" }: { viewer: "client" | "therapist"; otherName: string; clientId?: string }) {
  const { state, ready, sendMessageFor } = useStore();
  const [body, setBody] = useState("");
  const messages = [...(clientId === "c1" ? state.messages : state.others[clientId]?.messages ?? [])].sort((a, b) => a.at.localeCompare(b.at));

  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
      {viewer === "client" && (
        <p className="flex items-start gap-2.5 border-b border-border bg-warm/50 px-5 py-3 text-sm">
          <Info aria-hidden size={16} className="mt-0.5 shrink-0" />
          <span>
            Messages are not monitored for emergencies and replies may take a day or two. If you need help now, call or text{" "}
            <a href="tel:988" className="font-medium text-primary hover:underline">988</a>.
          </span>
        </p>
      )}
      <ul className="space-y-3 p-5" aria-label={`Messages with ${otherName}`}>
        {ready && messages.length === 0 && <li><EmptyState art="notes" title="No notes yet">Short notes between sessions go here.</EmptyState></li>}
        {messages.map((m) => {
          const mine = m.from === viewer;
          return (
            <li key={m.id} className={cn("flex flex-col", mine ? "items-end" : "items-start")}>
              <div className={cn("max-w-[85%] rounded-2xl px-4 py-2.5", mine ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md bg-muted")}>
                <p className="whitespace-pre-wrap">{m.body}</p>
              </div>
              <p className="mt-1 px-1 text-xs text-muted-foreground">{mine ? "You" : otherName} · {shortDate(m.at.slice(0, 10))}</p>
            </li>
          );
        })}
      </ul>
      <form
        className="flex items-end gap-2 border-t border-border p-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!body.trim()) return;
          sendMessageFor(clientId, viewer, body.trim());
          setBody("");
        }}
      >
        <Label htmlFor={`note-${viewer}`} className="sr-only">Write a note to {otherName}</Label>
        <Textarea
          id={`note-${viewer}`}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={1}
          className="mt-0 min-h-11 flex-1 resize-none rounded-[1.375rem] bg-background py-2.5"
          placeholder={`Write a note to ${otherName}`}
        />
        <Button type="submit" disabled={!body.trim()}><Send aria-hidden size={16} /> Send</Button>
      </form>
    </div>
  );
}
