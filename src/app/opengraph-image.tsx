import { ImageResponse } from "next/og";

// Link preview image (shown on LinkedIn, Slack, etc.).
// Next.js turns this component into a 1200x630 PNG at build time.
// After the redesign, update the colors below to match the new theme.

export const alt = "Sertan Erdogan, Full-Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same values as the dark theme in globals.css.
const colors = {
  bg: "#060c1f",
  text: "#e5e7eb",
  muted: "#8b9bb3",
  accent: "#818cf8",
};

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: colors.bg,
          color: colors.text,
        }}
      >
        <div style={{ width: 96, height: 8, background: colors.accent, borderRadius: 4 }} />
        <div style={{ marginTop: 40, fontSize: 88, fontWeight: 700 }}>Sertan Erdogan</div>
        <div style={{ marginTop: 16, fontSize: 44, color: colors.accent }}>
          Full-Stack Web Developer
        </div>
        <div style={{ marginTop: 56, fontSize: 30, color: colors.muted }}>
          sertanerdogan.me
        </div>
      </div>
    ),
    size
  );
}
