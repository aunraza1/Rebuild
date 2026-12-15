/**
 * Create or reset an admin account.
 *   pnpm admin:create <email> "<Full name>"
 * The password is read from the ADMIN_PASSWORD environment variable so it never appears in
 * shell history, e.g. `ADMIN_PASSWORD='…' pnpm admin:create naveed@example.com "Naveed Khan"`.
 */
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { admins } from '../src/lib/server/db/schema.ts';
import { hashPassword } from '../src/lib/server/auth/password.ts';

const [email, name] = process.argv.slice(2);
const password = process.env.ADMIN_PASSWORD;
const url = process.env.DATABASE_URL;

if (!url || !email || !name || !password || password.length < 8) {
  console.error('Usage: ADMIN_PASSWORD=<8+ chars> pnpm admin:create <email> "<Full name>"');
  process.exit(1);
}

const sql = postgres(url, { max: 1, prepare: false });
const db = drizzle(sql);
const passwordHash = await hashPassword(password);
await db
  .insert(admins)
  .values({ email: email.trim().toLowerCase(), name, passwordHash })
  .onConflictDoUpdate({ target: admins.email, set: { name, passwordHash } });
await sql.end();
console.log(`Admin ready: ${email}`);
