import Link from "next/link";
import { getLeader } from "@/auth";
import { signOutAction } from "@/lib/actions";

/**
 * Header control: the signed-in leader's name with a Sign out button, or a Sign in link.
 * Reads the session cookie, so it renders behind a Suspense boundary (see Header).
 */
export default async function AuthStatus() {
  const leader = await getLeader();

  if (!leader) {
    return (
      <Link href="/login" className="rounded-md px-3 py-1.5 text-sm text-muted hover:bg-surface hover:text-foreground">
        Leader sign in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-muted">{leader.name ?? leader.email}</span>
      <SignOutButton />
    </div>
  );
}

// The action lives in lib/actions.ts rather than inline here: an inline "use server" closure
// is encrypted with a random key at render time, which Cache Components rejects while prerendering.
export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button type="submit" className="rounded-md border border-border px-3 py-1.5 hover:bg-surface">
        Sign out
      </button>
    </form>
  );
}

/**
 * Holds the space of the "Leader sign in" link while the session loads, so the navigation
 * beside it doesn't shift when the real control streams in. Hidden from assistive technology.
 */
export function AuthStatusFallback() {
  return (
    <span aria-hidden="true" className="invisible rounded-md px-3 py-1.5 text-sm">
      Leader sign in
    </span>
  );
}
