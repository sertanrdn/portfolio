import { ImageResponse } from "next/og";

// Home screen icon for iPhone/iPad ("Add to Home Screen"); iOS doesn't use SVG icons.
// Next.js turns this into a 180x180 PNG at build time.
// Same design as app/icon.svg: keep the two in sync when one changes.
// No rounded corners here: iOS rounds the corners itself.

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const colors = {
  bg: "#0d0f12",
  accent: "#2dd4bf",
};

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: colors.bg,
        }}
      >
        {/* Same 32x32 drawing as icon.svg, scaled up */}
        <svg width="180" height="180" viewBox="0 0 32 32">
          <g fill="none" stroke={colors.accent} strokeWidth="3">
            <path d="M14.5 10.5H9.5A2.5 2.5 0 0 0 7 13v.5A2.5 2.5 0 0 0 9.5 16h1a2.5 2.5 0 0 1 2.5 2.5v.5a2.5 2.5 0 0 1-2.5 2.5h-5" />
            <path d="M26.5 10.5H19v11h7.5M19 16h6" />
          </g>
        </svg>
      </div>
    ),
    size
  );
}
