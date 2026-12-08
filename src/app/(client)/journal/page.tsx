"use client";

import { sectionLabel, pageTitle } from "@/components/page-header";
import { useState } from "react";
import { Download, Lock, Pencil, Search, Share2, Shuffle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, Switch, Textarea, TextInput } from "@/components/ui/field";
import { downloadText } from "@/lib/download";
import { journalToText, searchJournal } from "@/lib/export";
import { journalPrompts } from "@/lib/exercises";
import { useStore } from "@/lib/store";
import { shortDate } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/components/toast";

export default function JournalPage() {
  const { state, addJournal, updateJournal, deleteJournal } = useStore();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const entries = searchJournal(state.journal, query);
  const [promptIdx, setPromptIdx] = useState(0);
  const [body, setBody] = useState("");
  const [share, setShare] = useState<boolean | null>(null);
  const shareNow = share ?? state.sharing.journal;
  const prompt = journalPrompts[promptIdx];

  return (
    <div className="space-y-8">
      <div>
        <h1 className={pageTitle}>Journal</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">Private by default. You decide what your therapist sees.</p>
      </div>

      <div className="space-y-8 lg:grid lg:grid-cols-5 lg:items-start lg:gap-10 lg:space-y-0">
      <Card className="lg:col-span-3">
        <div className="flex items-start justify-between gap-3">
          <Label htmlFor="entry" className="text-base">{prompt}</Label>
          <Button variant="ghost" size="sm" aria-label="Try a different prompt" onClick={() => setPromptIdx((promptIdx + 1) % journalPrompts.length)}>
            <Shuffle aria-hidden size={16} />
          </Button>
        </div>
        <Textarea id="entry" value={body} onChange={(e) => setBody(e.target.value)} className="min-h-36" placeholder="Write as much or as little as you like." />
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm">
            {shareNow ? <Share2 aria-hidden size={16} /> : <Lock aria-hidden size={16} />}
            {shareNow ? "Shared with your therapist" : "Only you can see this"}
          </p>
          <Switch checked={shareNow} onChange={setShare} label="Share this entry with my therapist" />
        </div>
        <Button
          className="mt-4 w-full"
          disabled={!body.trim()}
          onClick={() => { addJournal({ prompt, body: body.trim(), shared: shareNow }); setBody(""); setShare(null); toast(shareNow ? "Entry saved and shared" : "Entry saved. Only you can see it"); }}
        >
          Save entry
        </Button>
      </Card>

      <section aria-labelledby="past" className="lg:col-span-2">
        <div className="flex items-center justify-between gap-2">
          <h2 id="past" className={sectionLabel}>Past entries</h2>
          <Button variant="ghost" size="sm" disabled={state.journal.length === 0} onClick={() => downloadText("steady-journal.txt", journalToText(state.journal))}>
            <Download aria-hidden size={16} /> Export
          </Button>
        </div>
        {state.journal.length > 0 && (
          <div className="relative">
            <Search aria-hidden size={16} className="pointer-events-none absolute left-4 top-1/2 mt-1 -translate-y-1/2 text-muted-foreground" />
            <TextInput aria-label="Search journal" type="search" className="pl-10" placeholder="Search entries" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        )}
        {state.journal.length === 0 && <EmptyState className="mt-3" art="journal" title="Your first entry starts here">Write a line or two whenever you like. It stays private unless you choose to share it.</EmptyState>}
        {state.journal.length > 0 && entries.length === 0 && <p className="mt-3 text-muted-foreground" role="status">No entries match &ldquo;{query}&rdquo;.</p>}
        <ul className="mt-3 space-y-3">
          {entries.map((j) => (
            <li key={j.id}>
              <Card className="p-4">
                <p className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{shortDate(j.date)}</span>
                  <span className="flex items-center gap-1">{j.shared ? <><Share2 aria-hidden size={12} /> Shared</> : <><Lock aria-hidden size={12} /> Private</>}</span>
                </p>
                <p className="mt-1 text-sm italic text-muted-foreground">{j.prompt}</p>
                {editing === j.id ? (
                  <div>
                    <Textarea aria-label="Edit entry" value={draft} onChange={(e) => setDraft(e.target.value)} className="min-h-28" />
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" disabled={!draft.trim()} onClick={() => { updateJournal(j.id, { body: draft.trim() }); setEditing(null); toast("Entry updated"); }}>Save</Button>
                      <Button size="sm" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 whitespace-pre-wrap">{j.body}</p>
                )}
                {editing !== j.id && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
                    <Button size="sm" variant="ghost" onClick={() => { setEditing(j.id); setDraft(j.body); }}><Pencil aria-hidden size={14} /> Edit</Button>
                    <Button size="sm" variant="ghost" onClick={() => updateJournal(j.id, { shared: !j.shared })}>{j.shared ? "Stop sharing" : "Share"}</Button>
                    {confirmDelete === j.id ? (
                      <span className="flex items-center gap-2 text-sm">
                        Delete this entry?
                        <Button size="sm" onClick={() => { deleteJournal(j.id); setConfirmDelete(null); toast("Entry deleted"); }}>Yes, delete</Button>
                        <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(null)}>Keep</Button>
                      </span>
                    ) : (
                      <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(j.id)}><Trash2 aria-hidden size={14} /> Delete</Button>
                    )}
                  </div>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </section>
      </div>
    </div>
  );
}
