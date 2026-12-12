"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label, Slider, Textarea } from "@/components/ui/field";
import { Card } from "@/components/ui/card";
import { longDate, monthGrid, monthLabel } from "@/lib/calendar";
import { moodColor } from "@/lib/mood-color";
import { moodLabels, type Mood } from "@/lib/seed";
import { useStore, type CheckIn } from "@/lib/store";
import { cn, todayISO } from "@/lib/utils";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function DayDetail({ date, checkIn }: { date: string; checkIn?: CheckIn }) {
  const { addCheckIn } = useStore();
  const [editing, setEditing] = useState(!checkIn);
  const [mood, setMood] = useState(checkIn?.mood ?? 4);
  const [note, setNote] = useState(checkIn?.note ?? "");

  if (checkIn && !editing) {
    return (
      <div className="space-y-2">
        <p className="font-semibold">{longDate(date)}</p>
        <p>{moodLabels[checkIn.mood as Mood]}</p>
        {checkIn.feelings.length > 0 && <p className="text-sm text-muted-foreground">Feeling: {checkIn.feelings.join(", ")}</p>}
        {checkIn.tags.length > 0 && <p className="text-sm text-muted-foreground">Context: {checkIn.tags.join(", ")}</p>}
        {checkIn.note && <p className="text-sm">“{checkIn.note}”</p>}
        <Button variant="outline" size="sm" onClick={() => setEditing(true)}>Edit this day</Button>
      </div>
    );
  }

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        addCheckIn({ date, mood, feelings: checkIn?.feelings ?? [], tags: checkIn?.tags ?? [], note: note.trim() || undefined });
        setEditing(false);
      }}
    >
      <p className="font-semibold">{checkIn ? "Edit" : "Add a check-in for"} {longDate(date)}</p>
      <div>
        <Label htmlFor="cal-mood">How did you feel? {moodLabels[mood as Mood]}</Label>
        <Slider id="cal-mood" min={1} max={7} step={1} value={mood} aria-valuetext={moodLabels[mood as Mood]} onChange={(e) => setMood(Number(e.target.value))} />
      </div>
      <div>
        <Label htmlFor="cal-note">Note (optional)</Label>
        <Textarea id="cal-note" value={note} onChange={(e) => setNote(e.target.value)} className="min-h-16" />
      </div>
      <Button type="submit" size="sm">Save</Button>
    </form>
  );
}

export function MoodCalendar() {
  const { state, ready } = useStore();
  const today = todayISO();
  const now = new Date();
  const [cursor, setCursor] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [selected, setSelected] = useState(today);

  if (!ready) return <Card className="h-80" aria-busy="true" />;

  const byDate = new Map(state.checkIns.map((c) => [c.date, c]));
  const weeks = monthGrid(cursor.y, cursor.m);
  const atCurrentMonth = cursor.y === now.getFullYear() && cursor.m === now.getMonth();
  const move = (delta: number) => {
    const d = new Date(cursor.y, cursor.m + delta, 1);
    setCursor({ y: d.getFullYear(), m: d.getMonth() });
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{monthLabel(cursor.y, cursor.m)}</h2>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" aria-label="Previous month" onClick={() => move(-1)}><ChevronLeft aria-hidden size={18} /></Button>
          <Button variant="ghost" size="sm" aria-label="Next month" disabled={atCurrentMonth} onClick={() => move(1)}><ChevronRight aria-hidden size={18} /></Button>
        </div>
      </div>

      <table className="mt-3 w-full table-fixed border-separate border-spacing-1">
        <thead>
          <tr>{weekdays.map((d) => <th key={d} scope="col" className="pb-1 text-xs font-medium text-muted-foreground">{d}</th>)}</tr>
        </thead>
        <tbody>
          {weeks.map((w, i) => (
            <tr key={i}>
              {w.map((iso, j) => {
                if (!iso) return <td key={j} />;
                const ci = byDate.get(iso);
                const future = iso > today;
                const isSel = iso === selected;
                return (
                  <td key={iso} className="p-0">
                    <button
                      type="button"
                      disabled={future}
                      aria-pressed={isSel}
                      onClick={() => setSelected(iso)}
                      className={cn(
                        "flex aspect-square w-full flex-col items-center justify-center rounded-xl border text-sm transition-colors disabled:opacity-40",
                        ci ? "border-transparent text-[oklch(0.25_0.02_250)]" : "border-border bg-surface",
                        isSel && "outline outline-2 outline-offset-1 outline-primary",
                        iso === today && !ci && "border-primary",
                      )}
                      style={ci ? { background: moodColor(ci.mood, 0.82, 0.09) } : undefined}
                    >
                      <span aria-hidden>{Number(iso.slice(8))}</span>
                      <span className="sr-only">{`${longDate(iso)}: ${ci ? moodLabels[ci.mood as Mood] : "no check-in"}`}</span>
                      {ci && <span aria-hidden className="text-[10px] leading-none opacity-70">{ci.mood}</span>}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground" aria-hidden>
        <span>Unpleasant</span>
        {[1, 2, 3, 4, 5, 6, 7].map((m) => <span key={m} className="size-4 rounded-md" style={{ background: moodColor(m, 0.82, 0.09) }} />)}
        <span>Pleasant</span>
      </div>

      <div className="mt-5 border-t border-border pt-4" aria-live="polite">
        <DayDetail key={`${selected}-${byDate.get(selected)?.mood ?? "none"}`} date={selected} checkIn={byDate.get(selected)} />
      </div>
    </Card>
  );
}
