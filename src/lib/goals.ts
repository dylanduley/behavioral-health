import type { Goal } from "./domain";

export function goalProgress(g: Goal): { done: number; total: number; pct: number } {
  const total = g.steps.length;
  const done = g.steps.filter((s) => s.done).length;
  return { done, total, pct: total === 0 ? (g.achieved ? 100 : 0) : Math.round((done / total) * 100) };
}
