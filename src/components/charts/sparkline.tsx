interface Props { values: number[]; min: number; max: number; color?: string; className?: string }

export function Sparkline({ values, min, max, color = "currentColor", className }: Props) {
  const W = 100;
  const H = 32;
  const pts = values.map((v, i) => ({ v, i })).filter((p) => p.v > 0);
  if (pts.length < 2) return null;
  const x = (i: number) => (i / (values.length - 1)) * W;
  const y = (v: number) => H - 3 - ((v - min) / (max - min)) * (H - 6);
  const d = pts.map((p, k) => `${k === 0 ? "M" : "L"}${x(p.i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className={className} preserveAspectRatio="none">
      <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
