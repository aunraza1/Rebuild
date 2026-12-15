import { get } from '@vercel/blob';
import type { NextRequest } from 'next/server';
import { PHOTO_PATH } from '@/features/listings/photos';
import { getAdmin } from '@/lib/server/auth/session';
import { apiError } from '@/lib/server/http';

/** Streams a private listing photo to signed-in admins only. */
export async function GET(request: NextRequest) {
  if (!(await getAdmin())) return apiError(401, 'Please sign in again.');
  const path = request.nextUrl.searchParams.get('path') ?? '';
  if (!PHOTO_PATH.test(path)) return apiError(404, 'Photo not found.');

  const file = await get(path, { access: 'private' });
  if (!file || file.statusCode !== 200) return apiError(404, 'Photo not found.');

  return new Response(file.stream, {
    headers: {
      'Content-Type': file.blob.contentType ?? 'application/octet-stream',
      'Cache-Control': 'private, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
