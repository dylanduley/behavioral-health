import { moodColor } from "@/lib/mood-color";

export function MoodBlob({ mood, size = 160 }: { mood: number; size?: number }) {
  const t = (mood - 1) / 6;
  // The outer ring is r + 12, so r stays at or below 36 to fit the viewBox.
  const r = 16 + t * 20;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden className="mx-auto block overflow-visible">
      <circle cx="50" cy="50" r={r + 12} fill={moodColor(mood, 0.9, 0.05)} style={{ transition: "all 300ms ease" }} />
      <circle cx="50" cy="50" r={r + 5} fill={moodColor(mood, 0.82, 0.09)} style={{ transition: "all 300ms ease" }} />
      <circle cx="50" cy="50" r={r} fill={moodColor(mood, 0.72, 0.13)} style={{ transition: "all 300ms ease" }} />
    </svg>
  );
}
