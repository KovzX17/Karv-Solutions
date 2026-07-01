import { ImageResponse } from "next/og";

// Shared renderer for the Open Graph + Twitter share images so both stay in
// sync. No external fonts (uses the built-in default font) — can't fail at build.
export const ogAlt =
  "Karv Solutions — Healthcare, Marketing, Astrology, Education, Hospitality & Tech";
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const VERTICALS: { label: string; color: string }[] = [
  { label: "Healthcare", color: "#047857" },
  { label: "Marketing", color: "#7C3AED" },
  { label: "Astrology", color: "#B45309" },
  { label: "Education", color: "#2563EB" },
  { label: "Hospitality", color: "#E11D48" },
  { label: "Technology", color: "#0E7490" },
];

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          backgroundColor: "#F6F5FC",
          backgroundImage:
            "radial-gradient(900px 520px at 84% 12%, rgba(124,58,237,0.20), transparent 60%), radial-gradient(720px 520px at 4% 100%, rgba(129,140,248,0.16), transparent 60%)",
          color: "#1A1626",
          fontFamily: "sans-serif",
        }}
      >
        {/* Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              backgroundColor: "#7C3AED",
              fontSize: 38,
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            K
          </div>
          <div style={{ display: "flex", fontSize: 42, fontWeight: 700 }}>
            <div style={{ display: "flex", color: "#1A1626" }}>Karv&nbsp;</div>
            <div style={{ display: "flex", color: "#7C3AED" }}>Solutions</div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2,
            }}
          >
            Six specialist businesses.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: "#7C3AED",
            }}
          >
            One relentless standard.
          </div>
        </div>

        {/* Vertical chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {VERTICALS.map((v) => (
            <div
              key={v.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 22px",
                borderRadius: 999,
                border: "1px solid rgba(26,22,38,0.10)",
                backgroundColor: "#FFFFFF",
                fontSize: 26,
                color: "#3B3550",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: v.color,
                }}
              />
              {v.label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
