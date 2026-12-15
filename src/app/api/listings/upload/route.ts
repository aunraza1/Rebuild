import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { MAX_PHOTO_BYTES, PHOTO_PATH, PHOTO_TYPES } from '@/features/listings/photos';
import { apiError, json, readJson } from '@/lib/server/http';

/**
 * Issues short-lived client tokens so the browser uploads listing photos straight to the private
 * Blob store. Tokens only allow images up to the size limit inside `listings/<draft>/`.
 */
export async function POST(request: Request) {
  const body = await readJson(request);
  if (body instanceof Response) return body;

  try {
    const result = await handleUpload({
      request,
      body: body as HandleUploadBody,
      onBeforeGenerateToken: async (pathname) => {
        if (!PHOTO_PATH.test(pathname)) throw new Error('Invalid upload path.');
        return {
          allowedContentTypes: [...PHOTO_TYPES],
          maximumSizeInBytes: MAX_PHOTO_BYTES,
          addRandomSuffix: true,
          validUntil: Date.now() + 10 * 60 * 1000,
        };
      },
      onUploadCompleted: async () => {},
    });
    return json(result);
  } catch (error) {
    return apiError(400, error instanceof Error ? error.message : 'Upload not allowed.');
  }
}
