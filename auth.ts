import NextAuth from "next-auth";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { authConfig } from "./auth.config";
import { getUserByEmail } from "@/lib/users-db";
import { loginUrl } from "@/lib/callback-url";

const CredentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

// A valid bcrypt hash of a random string. Comparing against it when the email is unknown
// makes a wrong email take as long as a wrong password, so timing doesn't reveal accounts.
const DUMMY_HASH = "$2b$12$HtWUQl3Hlzqln0csmHVNaeXp6jGZwf7C5P3vG9fBOBIun.53FCq6.";

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = CredentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await getUserByEmail(parsed.data.email);
        const matches = await bcrypt.compare(parsed.data.password, user?.passwordHash ?? DUMMY_HASH);
        if (!user || !matches) return null;

        // Only what the session needs; the password hash never leaves this function.
        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
});

/**
 * The signed-in leader, or null. For Server Components, behind a Suspense boundary.
 *
 * auth() creates a CSRF token with crypto.getRandomValues(), which Cache Components rejects
 * while prerendering, so connection() first makes this a request-time read.
 */
export async function getLeader() {
  await connection();
  const session = await auth();
  return session?.user ?? null;
}

/**
 * For leader pages: the signed-in leader, or a redirect to the login page that returns to
 * `path`. proxy.ts already redirects before these pages render; this second check keeps them
 * protected if a route is ever missing from the proxy's list.
 */
export async function requireLeaderPage(path: string) {
  const leader = await getLeader();
  if (!leader) redirect(loginUrl(path));
  return leader;
}
