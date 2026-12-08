import { ImageResponse } from "next/og";

export const alt = "Steady: practice what you learn in therapy. A client app and clinician dashboard, shown side by side.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const leaf = (s: number, color = "#ffffff") => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
);

const card = { display: "flex", flexDirection: "column", background: "#f8f7f1", borderRadius: 24, boxShadow: "0 20px 40px rgba(0,0,0,0.18)" } as const;

/** Social preview: the green hero, the headline, and the same two product glimpses as the home page. */
export default function Image() {
  const rows = [
    ["SP", "Sam Patel", "Worsening", "#b23a2b"],
    ["AR", "Alex Rivera", "Improving", "#2f6f6a"],
    ["JL", "Jordan Lee", "No clear change", "#5d6672"],
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "64px 72px",
          backgroundColor: "#3a6a4c",
          backgroundImage: "radial-gradient(circle at 20% 15%, #6f9a7c 0%, rgba(111,154,124,0) 55%), radial-gradient(circle at 85% 90%, #24503a 0%, rgba(36,80,58,0) 60%), linear-gradient(135deg, #4d7a5d 0%, #2f5c41 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 560 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 40 }}>
            {leaf(38)}
            <span>Steady</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 70, lineHeight: 1.08, letterSpacing: -1.5 }}>Practice what you learn in therapy.</div>
            <div style={{ fontSize: 28, marginTop: 24, color: "rgba(255,255,255,0.88)" }}>A client app and a clinician dashboard. Product design portfolio demo.</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 24, marginLeft: "auto", width: 440 }}>
          <div style={{ ...card, padding: "26px 28px", color: "#25303b" }}>
            <div style={{ fontSize: 18, color: "#5d6672" }}>Check-in · Step 1 of 3</div>
            <div style={{ fontSize: 26, marginTop: 6 }}>How are you feeling right now?</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 20 }}>
              <div style={{ display: "flex", width: 40, height: 40, borderRadius: 20, background: "#cfe8d8", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 26, height: 26, borderRadius: 13, background: "#6cbf8a" }} />
              </div>
              <div style={{ display: "flex", flex: 1, height: 8, borderRadius: 4, background: "#dcdcd2" }}>
                <div style={{ width: "62%", height: 8, borderRadius: 4, background: "#2f6f6a" }} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", fontSize: 18, marginTop: 10, color: "#2f6f6a" }}>Slightly pleasant</div>
          </div>

          <div style={{ ...card, color: "#25303b" }}>
            {rows.map(([initials, name, status, color], i) => (
              <div key={name} style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 26px", borderTop: i ? "1px solid #e2e1d6" : "none" }}>
                <div style={{ display: "flex", width: 40, height: 40, borderRadius: 20, background: "#dcebe0", color: "#2f6f6a", fontSize: 16, alignItems: "center", justifyContent: "center" }}>{initials}</div>
                <div style={{ fontSize: 22, flex: 1 }}>{name}</div>
                <div style={{ fontSize: 18, color }}>{status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
