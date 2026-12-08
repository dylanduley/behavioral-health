export function moodHue(mood: number): number {
  const m = Math.min(7, Math.max(1, mood));
  // 1 => 285 (indigo), 4 => 195 (teal), 7 => 75 (amber)
  return m <= 4 ? 285 - ((m - 1) / 3) * 90 : 195 - ((m - 4) / 3) * 120;
}

export function moodColor(mood: number, l = 0.72, c = 0.12): string {
  return `oklch(${l} ${c} ${moodHue(mood)})`;
}
