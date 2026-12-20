const paths = {
  1: ["M0 30C240 6 480 54 760 34S1220 8 1440 28V100H0Z", "M0 52C260 28 500 74 780 56S1230 30 1440 50V100H0Z"],
  2: ["M0 44C220 72 520 16 820 38S1240 68 1440 34V100H0Z", "M0 66C220 92 520 38 820 60S1240 88 1440 56V100H0Z"],
} as const;

export function Wave({ fills, variant = 1, bg }: { fills: readonly [string, string]; variant?: 1 | 2; bg?: string }) {
  const [back, front] = paths[variant];
  return (
    <div aria-hidden className="wave-edge" style={bg ? { backgroundColor: bg } : undefined}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" focusable="false" className="block h-14 w-full md:h-20">
        <path d={back} fill={fills[0]} />
        <path d={front} fill={fills[1]} />
      </svg>
    </div>
  );
}
