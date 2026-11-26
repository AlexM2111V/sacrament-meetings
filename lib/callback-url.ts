// Where to send a leader after signing in. Used by the login form, proxy.ts and the delete button.

const FALLBACK = "/meetings";
// A placeholder origin: only used to see where a path would resolve, never visited.
const SITE = "http://site.invalid";

/**
 * `raw` as a path on this site, otherwise `/meetings`. A crafted link must not send a leader
 * to another site after sign-in.
 *
 * Prefix checks alone aren't enough: URL parsing strips tabs and newlines ("/\t/evil.example"
 * becomes "//evil.example"), treats "\" like "/", and resolves dot segments ("/x/..//evil.example"
 * becomes the path "//evil.example"). So the value is parsed the way a browser would, kept only
 * if it stays on this site, and returned in its normalized form, which is what gets redirected to.
 */
export function safeCallbackUrl(raw: string | null | undefined): string {
  if (!raw || !raw.startsWith("/")) return FALLBACK;
  let url: URL;
  try {
    url = new URL(raw, SITE);
  } catch {
    return FALLBACK;
  }
  // A path starting with "//" would be read as another host when used as a redirect target.
  if (url.origin !== SITE || url.pathname.startsWith("//")) return FALLBACK;
  return `${url.pathname}${url.search}${url.hash}`;
}

/** The login page URL that returns to `path` afterwards. */
export function loginUrl(path: string): string {
  return `/login?callbackUrl=${encodeURIComponent(path)}`;
}
