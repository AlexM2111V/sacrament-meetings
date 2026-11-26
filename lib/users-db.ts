import { neon } from "@neondatabase/serverless";

// Bishopric accounts. Rows are created with scripts/create-user.mjs; the app only reads them.

const sql = neon(process.env.DATABASE_URL!);

export type User = {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
};

export async function getUserByEmail(email: string): Promise<User | null> {
  const rows = await sql`
    SELECT id, name, email, password_hash AS "passwordHash"
    FROM users
    WHERE email = ${email.trim().toLowerCase()}
  `;
  return (rows[0] as User | undefined) ?? null;
}
