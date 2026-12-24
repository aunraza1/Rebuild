import { revalidateTag } from 'next/cache';
import { idSchema, listingStatusSchema } from '@/features/admin/schema';
import { LISTINGS_TAG } from '@/features/listings/indexability';
import { getListing, setListingStatus } from '@/features/listings/service';
import { getAdmin } from '@/lib/server/auth/session';
import { apiError, fieldErrors, json, readJson } from '@/lib/server/http';

/** Approve, reject or return a listing to pending. */
export async function PATCH(
  request: Request,
  { params }: RouteContext<'/api/admin/listings/[id]'>,
) {
  if (!(await getAdmin())) return apiError(401, 'Please sign in again.');
  const { id } = await params;
  if (!idSchema.safeParse(id).success) return apiError(404, 'Listing not found.');

  const body = await readJson(request);
  if (body instanceof Response) return body;
  const parsed = listingStatusSchema.safeParse(body);
  if (!parsed.success) return apiError(422, 'Choose a valid status.', fieldErrors(parsed.error));

  if (!(await getListing(id))) return apiError(404, 'Listing not found.');
  await setListingStatus(id, parsed.data.status);
  revalidateTag(LISTINGS_TAG, { expire: 0 });
  return json({ ok: true, status: parsed.data.status });
}
