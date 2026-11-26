// The chapel from app/icon.svg as JSX, for the images that next/og renders
// (app/apple-icon.tsx and app/opengraph-image.tsx). Keep the two in sync..
export function ChapelMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="#1f3a5f" />
      <path d="M32 6 L36 20 H28 Z" fill="#ffffff" />
      <rect x="28" y="20" width="8" height="12" fill="#ffffff" />
      <path d="M14 36 L32 26 L50 36 V54 H14 Z" fill="#ffffff" />
      <rect x="28.5" y="42" width="7" height="12" rx="3.5" fill="#c9a76b" />
    </svg>
  );
}
