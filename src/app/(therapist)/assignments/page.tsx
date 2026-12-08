"use client";

import { sectionLabel, PageHeader } from "@/components/page-header";
import { useEffect, useState } from "react";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, Segmented, Select, TextInput, Textarea } from "@/components/ui/field";
import { exercises, type ExerciseKind } from "@/lib/exercises";
import { clients, type Assignment } from "@/lib/seed";
import { programById, programs } from "@/lib/programs";
import { useStore } from "@/lib/store";
import { addDays, shortDate, todayISO } from "@/lib/utils";

interface Row extends Assignment { clientId: string; clientName: string }

const statusIcon = { completed: CheckCircle2, "in-progress": Clock, assigned: Circle } as const;
const statusLabel = { completed: "Completed", "in-progress": "In progress", assigned: "Not started" } as const;

export default function AssignmentsPage() {
  const { state, assignExerciseFor, assignCustomFor, enrollProgramFor, leaveProgramFor } = useStore();
  const [mode, setMode] = useState<"library" | "custom">("library");
  const [customTitle, setCustomTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [programId, setProgramId] = useState(programs[0].id);
  const [progClient, setProgClient] = useState(clients[0].id);
  const assignmentsOf = (id: string): Assignment[] => (id === "c1" ? state.assignments : state.others[id]?.assignments ?? clients.find((c) => c.id === id)!.assignments);
  const programOf = (id: string) => (id === "c1" ? state.program : state.others[id]?.program ?? null);
  const rows: Row[] = clients.flatMap((c) => assignmentsOf(c.id).map((a) => ({ ...a, clientId: c.id, clientName: c.name })));
  const [clientId, setClientId] = useState(clients[0].id);
  const [kind, setKind] = useState<ExerciseKind>("thought-record");
  const [due, setDue] = useState("");
  useEffect(() => setDue(addDays(todayISO(), 7)), []);
  const [sent, setSent] = useState<string | null>(null);

  const assign = () => {
    const c = clients.find((x) => x.id === clientId)!;
    if (mode === "custom") {
      const title = customTitle.trim();
      assignCustomFor(c.id, title, instructions.trim(), due);
      setSent(`Assigned “${title}” to ${c.name}.${c.id === "c1" ? " It now shows on their Today screen." : ""}`);
      setCustomTitle("");
      setInstructions("");
      return;
    }
    const ex = exercises.find((e) => e.kind === kind)!;
    assignExerciseFor(c.id, kind, ex.title, due);
    setSent(`Assigned “${ex.title}” to ${c.name}.${c.id === "c1" ? " It now shows on their Today screen." : ""}`);
  };

  const enrolled = programOf(progClient) ? programById(programOf(progClient)!.programId) : null;
  const progName = clients.find((c) => c.id === progClient)!.name;

  return (
    <div className="space-y-8">
      <PageHeader title="Assignments" description="Between-session work. Assigned items appear on the client's Today screen." />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">New assignment</h2>
          <Segmented
            label="Assignment type"
            value={mode}
            options={[["library", "From the library"], ["custom", "Write your own"]] as const}
            onChange={setMode}
          />
        </div>
        <div className="mt-4 space-y-4">
          <div>
            <Label htmlFor="client">Client</Label>
            <Select id="client" wrapperClassName="mt-2" value={clientId} onChange={(e) => setClientId(e.target.value)}>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </div>
          {mode === "library" ? (
            <div>
              <Label htmlFor="kind">Exercise</Label>
              <Select id="kind" wrapperClassName="mt-2" value={kind} onChange={(e) => setKind(e.target.value as ExerciseKind)}>
                {exercises.map((e) => <option key={e.kind} value={e.kind}>{e.title}</option>)}
              </Select>
            </div>
          ) : (
            <>
              <div>
                <Label htmlFor="ctitle">Title</Label>
                <TextInput id="ctitle" value={customTitle} onChange={(e) => setCustomTitle(e.target.value)} placeholder="For example: Notice one moment of calm" />
              </div>
              <div>
                <Label htmlFor="cinstr">Instructions or prompt</Label>
                <Textarea
                  id="cinstr"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="What should they do or write about? The client answers in their own words and chooses whether to share it."
                />
              </div>
            </>
          )}
          <div>
            <Label htmlFor="due">Due</Label>
            <input id="due" type="date" className="mt-2 h-12 w-full rounded-2xl border border-border bg-surface px-4 text-base" value={due} onChange={(e) => setDue(e.target.value)} />
          </div>
          <Button onClick={assign} disabled={!due || (mode === "custom" && (!customTitle.trim() || !instructions.trim()))}>Assign</Button>
          <p role="status" aria-live="polite" className="text-sm text-muted-foreground">{sent}</p>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Multi-week program</h2>
        <p className="mt-1 text-sm text-muted-foreground">Guided weekly plans appear on the client&apos;s Today screen.</p>
        <div className="mt-3">
          <Label htmlFor="pclient">Client</Label>
          <Select id="pclient" wrapperClassName="mt-2" value={progClient} onChange={(e) => setProgClient(e.target.value)}>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
        </div>
        {enrolled ? (
          <div className="mt-3">
            <p>{progName} is enrolled in <strong>{enrolled.name}</strong>.</p>
            <Button className="mt-3" variant="outline" onClick={() => leaveProgramFor(progClient)}>Remove from program</Button>
          </div>
        ) : (
          <div className="mt-3">
            <Label htmlFor="prog">Program</Label>
            <Select id="prog" wrapperClassName="mt-2" value={programId} onChange={(e) => setProgramId(e.target.value)}>
              {programs.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.weeks.length} weeks)</option>)}
            </Select>
            <p className="mt-2 text-sm text-muted-foreground">{programById(programId)?.blurb}</p>
            <Button className="mt-3" onClick={() => enrollProgramFor(progClient, programId)}>Enroll {progName.split(" ")[0]}</Button>
          </div>
        )}
      </Card>

      <section aria-labelledby="all">
        <h2 id="all" className={sectionLabel}>All assignments</h2>
        <Card className="mt-3 overflow-x-auto p-0" tabIndex={0} role="region" aria-label="All assignments table">
          <table className="w-full text-left">
            <thead className="border-b border-border text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="px-6 py-3 font-medium">Client</th>
                <th scope="col" className="px-6 py-3 font-medium">Assignment</th>
                <th scope="col" className="px-6 py-3 font-medium">Due</th>
                <th scope="col" className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const Icon = statusIcon[r.status];
                return (
                  <tr key={r.id} className="border-b border-border last:border-0">
                    <th scope="row" className="px-6 py-4 font-medium">{r.clientName}</th>
                    <td className="px-6 py-4">
                      {r.title}
                      {r.kind === "custom" && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs font-medium">Custom</span>}
                      {r.response && <span className="block text-sm text-muted-foreground">{r.response.shared ? "Answer shared" : "Answered privately"}</span>}
                    </td>
                    <td className="px-6 py-4">{shortDate(r.due)}</td>
                    <td className="px-6 py-4"><span className="flex items-center gap-1.5 text-sm"><Icon aria-hidden size={16} /> {statusLabel[r.status]}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      </section>
    </div>
  );
}
