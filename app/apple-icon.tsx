import { ImageResponse } from "next/og";
import { ChapelMark } from "@/components/ChapelMark";

// Home-screen icon for iOS, which doesn't use SVG icons. Rendered to PNG at build time.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<ChapelMark size={180} />, size);
}
