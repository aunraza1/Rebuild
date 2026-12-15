'use server';

import { eq } from 'drizzle-orm';
import { refresh } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { verifyPassword } from '@/lib/server/auth/password';
import { createSession, destroySession, requireAdmin } from '@/lib/server/auth/session';
import { db } from '@/lib/server/db';
import { admins, LEAD_STATUSES, LISTING_STATUSES } from '@/lib/server/db/schema';
import { setLeadStatus } from '@/features/leads/service';
import { setListingStatus } from '@/features/listings/service';

export type LoginState = { error?: string };

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(1).max(200),
});

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function login(_prev: LoginState, data: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: data.get('email'),
    password: data.get('password'),
  });
  if (!parsed.success) return { error: 'Enter your email and password.' };

  const [admin] = await db
    .select({ id: admins.id, passwordHash: admins.passwordHash })
    .from(admins)
    .where(eq(admins.email, parsed.data.email))
    .limit(1);

  const valid = admin ? await verifyPassword(parsed.data.password, admin.passwordHash) : false;
  if (!admin || !valid) {
    await wait(600); // slow down guessing
    return { error: 'Incorrect email or password.' };
  }

  await createSession(admin.id);
  redirect('/admin/leads');
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect('/admin/login');
}

const statusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(LEAD_STATUSES),
});

export async function updateLeadStatus(data: FormData): Promise<void> {
  await requireAdmin();
  const parsed = statusSchema.safeParse({ id: data.get('id'), status: data.get('status') });
  if (!parsed.success) return;
  await setLeadStatus(parsed.data.id, parsed.data.status);
  refresh();
}

const listingStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(LISTING_STATUSES),
});

export async function updateListingStatus(data: FormData): Promise<void> {
  await requireAdmin();
  const parsed = listingStatusSchema.safeParse({ id: data.get('id'), status: data.get('status') });
  if (!parsed.success) return;
  await setListingStatus(parsed.data.id, parsed.data.status);
  refresh();
}
