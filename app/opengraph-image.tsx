import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Z2Z — Gen Z with Gen Z";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101010",
          color: "#F4F0E8",
          padding: "64px",
          border: "12px solid #D5FF35",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              backgroundColor: "#D5FF35",
              color: "#101010",
              fontSize: 42,
              fontWeight: 900,
              padding: "8px 24px",
              letterSpacing: "-0.04em",
            }}
          >
            Z2Z
          </div>
          <div style={{ fontSize: 22, color: "#FF5B45", fontWeight: 700 }}>
            GEN Z WITH GEN Z
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 1.0 }}>
            HEY, YOU. STILL THINKING?
          </div>
          <div style={{ fontSize: 30, color: "#D5FF35", fontWeight: 700 }}>
            THE INTERNET IS YOURS. TAKE CONTROL.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, opacity: 0.75 }}>
          <span>UNFILTERED // EVIDENCE-BASED // NO BULLSHIT</span>
          <span>LESS SCROLLING. MORE LIVING.</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
