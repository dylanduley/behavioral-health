import { moodColor } from "@/lib/mood-color";

export interface ChartPoint { label: string; value: number }

interface Props {
  data: ChartPoint[];
  min: number;
  max: number;
  ticks?: number[];
  ariaLabel: string;
  moodColors?: boolean;
  height?: number;
  threshold?: { value: number; label: string };
}

export function TrendChart({ data, min, max, ticks = [], ariaLabel, moodColors, height = 160, threshold }: Props) {
  const W = 320;
  const H = height;
  const pad = { l: 28, r: 10, t: 10, b: 22 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (data.length <= 1 ? iw / 2 : (i / (data.length - 1)) * iw);
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min)) * ih;

  const pts = data.map((d, i) => ({ ...d, i })).filter((d) => d.value > 0);
  const path = pts.map((p, k) => `${k === 0 ? "M" : "L"}${x(p.i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const labelEvery = Math.max(1, Math.ceil(data.length / 5));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="h-auto w-full">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="var(--border)" strokeWidth="1" />
          <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" fontSize="10" fill="var(--muted-foreground)">
            {t}
          </text>
        </g>
      ))}
      {threshold && (
        <g>
          <line x1={pad.l} x2={W - pad.r} y1={y(threshold.value)} y2={y(threshold.value)} stroke="var(--danger)" strokeDasharray="4 4" strokeWidth="1" />
          <text x={W - pad.r} y={y(threshold.value) - 4} textAnchor="end" fontSize="9" fill="var(--danger)">
            {threshold.label}
          </text>
        </g>
      )}
      {path && <path d={path} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
      {pts.map((p) => (
        <circle
          key={p.i}
          cx={x(p.i)}
          cy={y(p.value)}
          r="4"
          fill={moodColors ? moodColor(p.value, 0.72, 0.13) : "var(--surface)"}
          stroke={moodColors ? "var(--surface)" : "var(--primary)"}
          strokeWidth="2"
        />
      ))}
      {data.map((d, i) =>
        i % labelEvery === 0 || i === data.length - 1 ? (
          <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">
            {d.label}
          </text>
        ) : null,
      )}
    </svg>
  );
}
