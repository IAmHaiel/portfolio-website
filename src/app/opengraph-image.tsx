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
 * token values from DESIGN.md §4.1 are mirrored here.
 */
const tokens = {
  bgCanvas: "#1C1B22",
  textPrimary: "#ECEAE6",
  textSecondary: "#B5B2BC",
  accentClay: "#C4938B",
  accentEmber: "#E2B488",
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
          background: `radial-gradient(circle at 75% 30%, ${tokens.accentEmber}40, ${tokens.bgCanvas} 55%)`,
          color: tokens.textPrimary,
        }}
      >
        <div style={{ display: "flex", fontSize: 40, color: tokens.accentClay }}>{site.brand}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05 }}>{site.ownerName}</div>
          <div style={{ display: "flex", fontSize: 36, color: tokens.textSecondary }}>
            {site.role}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
