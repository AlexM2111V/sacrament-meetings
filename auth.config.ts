import type { NextAuthConfig } from "next-auth";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

// Settings and helpers shared by proxy.ts and auth.ts. Nothing here touches the database or
// bcrypt, so the proxy can load it without pulling in the credentials check.

export const authConfig = {
  pages: { signIn: "/login" },
  // Auth.js reads the host from the request. Vercel sets it; this allows `next start` locally.
  trustHost: true,
  providers: [], // added in auth.ts
} satisfies NextAuthConfig;

/** Leader pages: creating, editing and deleting meetings. Reading meetings stays public. */
const LEADER_ROUTES = [/^\/meetings\/new\/?$/, /^\/meetings\/[^/]+\/(edit|delete)\/?$/];

export function isLeaderRoute(pathname: string): boolean {
  return LEADER_ROUTES.some((route) => route.test(pathname));
}

/**
 * Optimistic check for proxy.ts: does the request carry a valid, unexpired session cookie?
 *
 * It only reads the cookie. The usual `auth()` middleware wrapper also re-issues the cookie on
 * every request, and a prefetch still in flight when a leader signs out would then set it
 * again, undoing the sign-out. lib/actions.ts checks the session again before every write.
 */
export async function hasSession(request: NextRequest): Promise<boolean> {
  // The same lookup Auth.js does: AUTH_SECRET, or NEXTAUTH_SECRET from older setups.
  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is not set. Generate one with `npx auth secret` (see .env.example).");
  }
  const token = await getToken({
    req: request,
    secret,
    // Auth.js uses the __Secure- cookie name over HTTPS; read the same one.
    secureCookie: request.nextUrl.protocol === "https:",
  });
  return token !== null;
}
