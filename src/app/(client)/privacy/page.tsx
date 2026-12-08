"use client";

import { sectionLabel, pageTitle, BackLink } from "@/components/page-header";
import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { downloadText } from "@/lib/download";
import { clientExport, sharingLabels } from "@/lib/export";
import { useStore } from "@/lib/store";

export default function PrivacyPage() {
  const { state, deleteAll } = useStore();
  const [confirming, setConfirming] = useState(false);
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <BackLink href="/profile" label="Profile" className="mb-3" />
        <h1 className={pageTitle}>Privacy and your data</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">Your data belongs to you. See what you have shared, take a copy, or erase it.</p>
      </div>

      <section aria-labelledby="hist">
        <h2 id="hist" className={sectionLabel}>Sharing history</h2>
        <p className="mt-1 text-sm text-muted-foreground">Every time you change what your therapist can see, it is recorded here.</p>
        <Card className="mt-3 p-0">
          {state.consentLog.length === 0 ? (
            <p className="p-5 text-sm text-muted-foreground">No changes yet. Your defaults are in place.</p>
          ) : (
            <ul className="divide-y divide-border">
              {state.consentLog.slice(0, 20).map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 p-4 text-sm">
                  <span>{e.value ? "Started sharing" : "Stopped sharing"} {sharingLabels[e.key].toLowerCase()}</span>
                  <time className="text-muted-foreground" dateTime={e.at}>{new Date(e.at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</time>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>

      <section aria-labelledby="exp">
        <h2 id="exp" className={sectionLabel}>Download your data</h2>
        <p className="mt-1 text-sm text-muted-foreground">A single file with your check-ins, journal, exercises, questionnaires, goals and sharing choices.</p>
        <Button className="mt-3" variant="outline" onClick={() => downloadText("steady-my-data.json", JSON.stringify(clientExport(state), null, 2), "application/json")}>
          <Download aria-hidden size={16} /> Download my data
        </Button>
      </section>

      <section aria-labelledby="del">
        <h2 id="del" className={sectionLabel}>Erase my data</h2>
        <p className="mt-1 text-sm text-muted-foreground">Removes everything in this demo from this browser. This cannot be undone.</p>
        {!confirming && !deleted && <Button className="mt-3" variant="outline" onClick={() => setConfirming(true)}>Erase everything</Button>}
        {confirming && (
          <Card className="mt-3" role="alertdialog" aria-labelledby="del-q">
            <p id="del-q" className="font-medium">Erase all of your data?</p>
            <p className="mt-1 text-sm text-muted-foreground">Check-ins, journal entries, exercises, goals and messages will be removed.</p>
            <div className="mt-4 flex gap-2">
              <Button onClick={() => { deleteAll(); setConfirming(false); setDeleted(true); }}>Yes, erase it</Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>Keep my data</Button>
            </div>
          </Card>
        )}
        {deleted && <p role="status" className="mt-3 text-sm">Your data has been erased from this browser.</p>}
      </section>
    </div>
  );
}
