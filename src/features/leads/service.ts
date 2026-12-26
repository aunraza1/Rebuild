import 'server-only';
import { and, count, desc, eq, ilike, or, type SQL } from 'drizzle-orm';
import { db } from '@/lib/server/db';
import { LEAD_STATUSES, leads, type LeadStatus } from '@/lib/server/db/schema';
import type { InquiryInput } from './schema';

export const PAGE_SIZE = 25;

export type LeadFilters = { status?: LeadStatus; q?: string; page: number };

export function parseFilters(params: Record<string, string | string[] | undefined>): LeadFilters {
  const one = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value)?.trim() || undefined;
  };
  const status = one('status');
  const page = Number.parseInt(one('page') ?? '1', 10);
  return {
    status: LEAD_STATUSES.includes(status as LeadStatus) ? (status as LeadStatus) : undefined,
    q: one('q')?.slice(0, 100),
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

function where({ status, q }: Omit<LeadFilters, 'page'>): SQL | undefined {
  const parts: SQL[] = [];
  if (status) parts.push(eq(leads.status, status));
  if (q) {
    const term = `%${q.replace(/[%_\\]/g, '\\$&')}%`;
    const match = or(
      ilike(leads.name, term),
      ilike(leads.phone, term),
      ilike(leads.subject, term),
      ilike(leads.location, term),
    );
    if (match) parts.push(match);
  }
  return parts.length ? and(...parts) : undefined;
}

export async function createLead(input: InquiryInput): Promise<void> {
  await db.insert(leads).values(input);
}

export async function listLeads(filters: LeadFilters) {
  const condition = where(filters);
  const [rows, [{ total }]] = await Promise.all([
    db
      .select()
      .from(leads)
      .where(condition)
      .orderBy(desc(leads.createdAt))
      .limit(PAGE_SIZE)
      .offset((filters.page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(leads).where(condition),
  ]);
  return { rows, total };
}

export async function statusCounts(): Promise<Record<LeadStatus, number>> {
  const rows = await db
    .select({ status: leads.status, total: count() })
    .from(leads)
    .groupBy(leads.status);
  const counts = Object.fromEntries(LEAD_STATUSES.map((s) => [s, 0])) as Record<LeadStatus, number>;
  for (const row of rows) counts[row.status] = row.total;
  return counts;
}

export async function getLead(id: string) {
  const [row] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  return row ?? null;
}

export async function setLeadStatus(id: string, status: LeadStatus): Promise<void> {
  await db.update(leads).set({ status, updatedAt: new Date() }).where(eq(leads.id, id));
}

/** All matching leads for CSV export (capped to keep the response bounded). */
export async function exportLeads(filters: Omit<LeadFilters, 'page'>) {
  return db.select().from(leads).where(where(filters)).orderBy(desc(leads.createdAt)).limit(10000);
}

/** Permanent removal. Returns false when no lead had that id. */
export async function deleteLead(id: string): Promise<boolean> {
  const removed = await db.delete(leads).where(eq(leads.id, id)).returning({ id: leads.id });
  return removed.length > 0;
}
