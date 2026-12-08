"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle2, MessageSquareText } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, Switch, Textarea } from "@/components/ui/field";
import { IconTile } from "@/components/ui/list";
import { useToast } from "@/components/toast";
import { useStore } from "@/lib/store";
import { shortDate } from "@/lib/utils";

/** A therapist-written assignment: read the instructions, write a response, choose whether to share it. */
export default function TaskPage() {
  const { id } = useParams<{ id: string }>();
  const { state, ready, respondToAssignment } = useStore();
  const { toast } = useToast();
  const task = state.assignments.find((a) => a.id === id);

  const [text, setText] = useState("");
  const [shared, setShared] = useState(true);
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    if (task?.response) {
      setText(task.response.text);
      setShared(task.response.shared);
    }
  }, [task?.response]);

  if (!ready) return null;
  if (!task) {
    return (
      <div className="max-w-2xl space-y-6">
        <PageHeader back={{ href: "/today", label: "Today" }} title="Assignment not found" description="It may have been removed, or the demo data was reset." />
      </div>
    );
  }

  const done = task.status === "completed" && task.response && !editing;

  return (
    <div className="max-w-2xl space-y-8">
      <PageHeader
        back={{ href: "/today", label: "Today" }}
        eyebrow={`From Dr. Demo Therapist · Due ${shortDate(task.due)}`}
        title={task.title}
      />

      {task.instructions && (
        <Card className="flex gap-3.5">
          <IconTile icon={MessageSquareText} tone="sky" />
          <p className="whitespace-pre-wrap pt-1.5 leading-relaxed">{task.instructions}</p>
        </Card>
      )}

      {done ? (
        <div className="space-y-4">
          <p role="status" className="flex items-center gap-2 font-medium">
            <CheckCircle2 aria-hidden size={18} className="text-primary" /> Done on {shortDate(task.response!.date)}
          </p>
          <Card>
            <p className="whitespace-pre-wrap">{task.response!.text}</p>
            <p className="mt-3 border-t border-border pt-3 text-sm text-muted-foreground">
              {task.response!.shared ? "Shared with your therapist." : "Only you can see this."}
            </p>
          </Card>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => setEditing(true)}>Edit my answer</Button>
            <Link href="/today" className={buttonVariants()}>Back to Today</Link>
          </div>
        </div>
      ) : (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            respondToAssignment(task.id, text.trim(), shared);
            setEditing(false);
            toast(shared ? "Saved and shared with Dr. Demo" : "Saved. Only you can see it");
          }}
        >
          <div>
            <Label htmlFor="answer">Your answer</Label>
            <Textarea id="answer" value={text} onChange={(e) => setText(e.target.value)} className="min-h-40" placeholder="Write as much or as little as you like." />
          </div>
          <div className="flex items-center justify-between gap-4 rounded-card border border-border bg-surface px-4 py-3">
            <div>
              <p className="font-medium">Share with my therapist</p>
              <p className="text-sm text-muted-foreground">They asked for this, but it is still your choice.</p>
            </div>
            <Switch checked={shared} onChange={setShared} label="Share this answer with my therapist" />
          </div>
          <div className="flex flex-wrap gap-3">
            {editing && <Button type="button" variant="outline" onClick={() => setEditing(false)}>Cancel</Button>}
            <Button type="submit" disabled={!text.trim()}>Mark as done</Button>
          </div>
        </form>
      )}
    </div>
  );
}
