// Where this site lives and what it is called, for metadata and server-side API calls.

import { WARD_NAME } from "./meetings-db";

export const SITE_NAME = "Sacrament Meetings";

/**
 * The site-wide Open Graph image (app/opengraph-image.tsx). That file exports these values, and
 * meeting pages, which have to list the image again, read them from here so the two can't drift.
 */
export const OG_IMAGE = {
  path: "/opengraph-image",
  size: { width: 1200, height: 630 },
  alt: `${WARD_NAME} sacrament meeting programs`,
};

/** A configured host or URL as a URL. Accepts a bare host ("my-app.vercel.app"). */
function toUrl(value: string): URL {
  // Vercel's own URL variables are bare hosts, which new URL() would reject.
  // A value with http:// or https:// is used as is.
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return new URL(withScheme); // still throws on a truly malformed value
}

const localhost = () => new URL(`http://localhost:${process.env.PORT ?? 3000}`);

/**
 * This app's absolute base URL for server-side calls to its own API, from server
 * configuration (APP_URL), never from request headers, so a forged Host header can't point
 * server-side fetches elsewhere. Falls back to localhost for local development.
 */
export function siteUrl(): URL {
  const configured = process.env.APP_URL?.trim();
  return configured ? toUrl(configured) : localhost();
}

/**
 * Base for absolute URLs in metadata (og:image, og:url). Read at build time, when pages are
 * prerendered. APP_URL first; on Vercel, the production domain or the preview deployment's
 * URL when APP_URL is missing from the build, so shared links never point at localhost.
 */
export function metadataBaseUrl(): URL {
  const configured = process.env.APP_URL?.trim();
  if (configured) return toUrl(configured);
  const vercelHost =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;
  return vercelHost ? toUrl(vercelHost) : localhost();
}
