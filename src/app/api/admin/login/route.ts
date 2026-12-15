import { eq } from 'drizzle-orm';
import { loginSchema } from '@/features/admin/schema';
import { verifyPassword } from '@/lib/server/auth/password';
import { createSession } from '@/lib/server/auth/session';
import { db } from '@/lib/server/db';
import { admins } from '@/lib/server/db/schema';
import { apiError, fieldErrors, json, readJson } from '@/lib/server/http';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request: Request) {
  const body = await readJson(request);
  if (body instanceof Response) return body;

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(422, 'Enter your email and password.', fieldErrors(parsed.error));
  }

  const [admin] = await db
    .select({ id: admins.id, passwordHash: admins.passwordHash })
    .from(admins)
    .where(eq(admins.email, parsed.data.email))
    .limit(1);
  const valid = admin ? await verifyPassword(parsed.data.password, admin.passwordHash) : false;
  if (!admin || !valid) {
    await wait(600); // slow down guessing
    return apiError(401, 'Incorrect email or password.');
  }

  await createSession(admin.id);
  return json({ ok: true, redirectTo: '/admin/leads' });
}
