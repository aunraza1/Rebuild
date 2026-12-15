import 'server-only';
import { and, count, desc, eq } from 'drizzle-orm';
import { db } from '@/lib/server/db';
import {
  LISTING_STATUSES,
  listings,
  type ListingStatus,
  type ListingType,
} from '@/lib/server/db/schema';
import type { ListingInput } from './schema';

export async function createListing(input: ListingInput): Promise<void> {
  await db.insert(listings).values({ ...input, size: String(input.size) });
}

export async function listListings(status?: ListingStatus) {
  return db
    .select()
    .from(listings)
    .where(status ? eq(listings.status, status) : undefined)
    .orderBy(desc(listings.createdAt))
    .limit(200);
}

export async function listingCounts(): Promise<Record<ListingStatus, number>> {
  const rows = await db
    .select({ status: listings.status, total: count() })
    .from(listings)
    .groupBy(listings.status);
  const counts = Object.fromEntries(LISTING_STATUSES.map((s) => [s, 0])) as Record<
    ListingStatus,
    number
  >;
  for (const row of rows) counts[row.status] = row.total;
  return counts;
}

export async function getListing(id: string) {
  const [row] = await db.select().from(listings).where(eq(listings.id, id)).limit(1);
  return row ?? null;
}

export async function setListingStatus(id: string, status: ListingStatus): Promise<void> {
  const now = new Date();
  await db
    .update(listings)
    .set({ status, updatedAt: now, approvedAt: status === 'approved' ? now : null })
    .where(eq(listings.id, id));
}

/** Public view of approved listings: only the non-identifying fields leave the server. */
export async function publicListings(type?: ListingType) {
  return db
    .select({
      id: listings.id,
      reference: listings.reference,
      type: listings.type,
      purpose: listings.purpose,
      size: listings.size,
      sizeUnit: listings.sizeUnit,
    })
    .from(listings)
    .where(and(eq(listings.status, 'approved'), type ? eq(listings.type, type) : undefined))
    .orderBy(desc(listings.approvedAt))
    .limit(100);
}
