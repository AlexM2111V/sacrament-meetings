import { ImageResponse } from "next/og";
import { WARD_NAME } from "@/lib/meetings-db";
import { OG_IMAGE } from "@/lib/site";
import { ChapelMark } from "@/components/ChapelMark";

// The preview image when a page is shared (Facebook, WhatsApp, Slack, X...). Rendered to PNG
// at build time and used by every page, since none sets its own.
export const alt = OG_IMAGE.alt;
export const size = OG_IMAGE.size;
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          // The sky from public/chapel-hero.svg.
          background: "linear-gradient(180deg, #1f3a5f 0%, #1f3a5f 35%, #c9a76b 85%, #f3dfb8 100%)",
          color: "#ffffff",
        }}
      >
        <ChapelMark size={180} />
        <div style={{ fontSize: 76, fontWeight: 700 }}>{WARD_NAME}</div>
        <div style={{ fontSize: 40, color: "#1f3a5f", fontWeight: 600 }}>
          Sacrament Meeting Programs
        </div>
      </div>
    ),
    size,
  );
}
