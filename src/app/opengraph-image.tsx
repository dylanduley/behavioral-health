import { ImageResponse } from "next/og";

export const alt = "Steady: therapy that keeps going between sessions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const ring = (d: number, bg: string, child?: React.ReactNode) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: d, height: d, borderRadius: d / 2, background: bg }}>{child}</div>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "linear-gradient(135deg, #f8f6f0 0%, #e3efec 100%)", padding: "80px" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ fontSize: 30, color: "#3e8f86" }}>Steady · a CBT companion</div>
          <div style={{ fontSize: 86, color: "#25303b", lineHeight: 1.05, marginTop: 20 }}>Therapy that keeps going between sessions.</div>
          <div style={{ fontSize: 32, color: "#5b6670", marginTop: 28 }}>Client app and clinician dashboard. Portfolio demo.</div>
        </div>
        {ring(380, "#e6f0ee", ring(290, "#c5e0db", ring(190, "#3e8f86")))}
      </div>
    ),
    size,
  );
}
