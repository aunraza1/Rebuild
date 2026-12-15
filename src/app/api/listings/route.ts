import { HONEYPOT_FIELD } from '@/features/leads/honeypot';
import { listingSchema } from '@/features/listings/schema';
import { createListing } from '@/features/listings/service';
import { apiError, fieldErrors, json, readJson } from '@/lib/server/http';

/** Public "list your property" submission. Saved as pending until an admin approves it. */
export async function POST(request: Request) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  if (!body || typeof body !== 'object') return apiError(400, 'Invalid request.');

  if ((body as Record<string, unknown>)[HONEYPOT_FIELD]) {
    console.warn('Listing dropped: honeypot field was filled');
    return json({ ok: true }, 201);
  }

  const parsed = listingSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(422, 'Please check the highlighted fields.', fieldErrors(parsed.error));
  }

  try {
    await createListing(parsed.data);
    return json({ ok: true }, 201);
  } catch (error) {
    console.error('Failed to save listing', error instanceof Error ? error.message : 'unknown');
    return apiError(500, 'Something went wrong. Please try again in a moment.');
  }
}
