import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';

/** Revalidated when an admin changes a listing's status. */
export const LISTINGS_TAG = 'public-listings';

/**
 * Whether `/properties` has an approved owner listing to show. Drives its robots tag and sitemap
 * entry. If the database cannot be read the page is treated as empty, and that answer is cached
 * briefly so it recovers quickly.
 */
export async function hasRealListings(): Promise<boolean> {
  'use cache';
  cacheTag(LISTINGS_TAG);
  try {
    // Imported here because the database module throws on load when `DATABASE_URL` is unset.
    const { publicListings } = await import('./service');
    const found = (await publicListings()).length > 0;
    cacheLife('hours');
    return found;
  } catch {
    console.warn('Could not read listings; /properties stays noindex for now.');
    cacheLife('minutes');
    return false;
  }
}
