import { ImageResponse } from "next/og";

// Shared renderer for the Open Graph + Twitter share images so both stay in
// sync. No external fonts (uses the built-in default font) — can't fail at build.
export const ogAlt =
  "Karv Solutions — Healthcare, Marketing, Astrology, Education, Hospitality & Tech";
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const VERTICALS: { label: string; color: string }[] = [
  { label: "Healthcare", color: "#34D399" },
  { label: "Marketing", color: "#C084FC" },
  { label: "Astrology", color: "#E9C46A" },
  { label: "Education", color: "#60A5FA" },
  { label: "Hospitality", color: "#FB7185" },
  { label: "Technology", color: "#22D3EE" },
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
          backgroundColor: "#070B16",
          backgroundImage:
            "radial-gradient(900px 500px at 82% 15%, rgba(233,196,106,0.28), transparent 60%), radial-gradient(700px 500px at 5% 100%, rgba(96,165,250,0.14), transparent 60%)",
          color: "#F4F1EA",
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
              border: "2px solid #E9C46A",
              backgroundColor: "#0B1020",
              fontSize: 38,
              fontWeight: 800,
              color: "#E9C46A",
            }}
          >
            K
          </div>
          <div style={{ display: "flex", fontSize: 42, fontWeight: 700 }}>
            <div style={{ display: "flex", color: "#F4F1EA" }}>Karv&nbsp;</div>
            <div style={{ display: "flex", color: "#E9C46A" }}>Solutions</div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2,
            }}
          >
            Six businesses. One obsession:
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: "#E9C46A",
            }}
          >
            doing it properly.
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
                border: "1px solid rgba(244,241,234,0.14)",
                backgroundColor: "rgba(255,255,255,0.03)",
                fontSize: 26,
                color: "#C9CEDC",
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
