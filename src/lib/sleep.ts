/** Hours slept between a bedtime and a wake time ("HH:MM", 24-hour). Handles crossing midnight. */
export function hoursSlept(bedtime: string, wake: string): number {
  const toMin = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };
  let diff = toMin(wake) - toMin(bedtime);
  if (diff <= 0) diff += 24 * 60;
  return diff / 60;
}

export function formatHours(h: number): string {
  const mins = Math.round(h * 60);
  const hh = Math.floor(mins / 60);
  const mm = mins % 60;
  return mm === 0 ? `${hh}h` : `${hh}h ${mm}m`;
}

export function formatClock(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
}
