// Creates (or updates) a bishopric account that can sign in at /login.
//
//   node --env-file=.env.local scripts/create-user.mjs <email> "<name>"
//
// The password is read from the PASSWORD environment variable, or asked for when it is not
// set. Only its bcrypt hash is stored. Running it again for the same email replaces the name
// and password, so it also resets a forgotten password. It does not sign out browsers that are
// already signed in: sessions are JWTs and stay valid until they expire (up to 30 days). To
// sign everyone out, change AUTH_SECRET. The users table is created if needed.
import { createInterface } from "node:readline/promises";
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";

const [email, name] = process.argv.slice(2);
if (!email || !name) {
  console.error('Usage: node --env-file=.env.local scripts/create-user.mjs <email> "<name>"');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. Run with: node --env-file=.env.local scripts/create-user.mjs ...");
  process.exit(1);
}

let password = process.env.PASSWORD;
if (!password) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  password = await rl.question("Password (at least 6 characters): ");
  rl.close();
}
if (password.length < 6) {
  console.error("The password must be at least 6 characters.");
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

await sql`
  CREATE TABLE IF NOT EXISTS users (
    id            SERIAL PRIMARY KEY,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;

const passwordHash = await bcrypt.hash(password, 12);
const rows = await sql`
  INSERT INTO users (name, email, password_hash)
  VALUES (${name.trim()}, ${email.trim().toLowerCase()}, ${passwordHash})
  ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash
  RETURNING id, (xmax = 0) AS created
`;
console.log(`${rows[0].created ? "Created" : "Updated"} user ${rows[0].id}: ${email.trim().toLowerCase()}`);
