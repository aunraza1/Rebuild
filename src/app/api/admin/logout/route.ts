import { destroySession } from '@/lib/server/auth/session';
import { json, readJson } from '@/lib/server/http';

export async function POST(request: Request) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  await destroySession();
  return json({ ok: true, redirectTo: '/admin/login' });
}
