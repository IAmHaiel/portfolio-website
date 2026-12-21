import { ImageResponse } from "next/og";

import { ogImage } from "@/content/pages";
import { site } from "@/content/site";

export const alt = ogImage.alt;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/*
 * ImageResponse cannot read CSS custom properties, so the dark-mode
 * token values from DESIGN.md §4.1 are mirrored here (flat, no gradients).
 */
const tokens = {
  bgCanvas: "#101011",
  textPrimary: "#F2F0EB",
  textMuted: "#95928C",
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
          justifyContent: "space-between",
          padding: 80,
          background: tokens.bgCanvas,
          color: tokens.textPrimary,
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: tokens.textMuted }}>{site.brand}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.1, letterSpacing: "-0.025em" }}>
            {site.ownerName}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: tokens.textMuted }}>{site.role}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
