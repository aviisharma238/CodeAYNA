import { ImageResponse } from "next/og";

export const alt = "CodeAYNA — AI-Powered Code Conversion Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#120A0C",
          color: "#FCF0D6",
          fontFamily: "sans-serif",
          border: "12px solid #B40023",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#B40023",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="34" height="34" viewBox="0 0 50 50" fill="#FCF0D6">
              <path d="M20 0 H30 V10 H20 Z" />
              <path d="M20 40 H30 V50 H20 Z" />
              <path d="M0 20 H10 V30 H0 Z" />
              <path d="M40 20 H50 V30 H40 Z" />
              <path d="M10 10 H20 V16 A4 4 0 0 1 16 20 H10 Z" />
              <path d="M30 10 H40 V20 H34 A4 4 0 0 1 30 16 Z" />
              <path d="M10 30 H16 A4 4 0 0 1 20 34 V40 H10 Z" />
              <path d="M34 30 H40 V40 H30 V34 A4 4 0 0 1 34 30 Z" />
            </svg>
          </div>
          <span
            style={{
              fontSize: "34px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#FCF0D6",
            }}
          >
            CodeAYNA
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#FCF0D6",
            }}
          >
            Translate code across 50+ languages in real time.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#C4B193",
            }}
          >
            Streaming AI Conversion · Diff View · Explain &amp; Refactor Studio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #351E24",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#FCF0D6",
          }}
        >
          <span>codeayna.vercel.app</span>
          <span
            style={{
              backgroundColor: "#B40023",
              color: "#FCF0D6",
              padding: "8px 20px",
              borderRadius: "999px",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Launch Studio
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
