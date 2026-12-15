/** Limits for optional owner photos (shared by the form, the upload token route and validation). */
export const MAX_PHOTOS = 6;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
/** Uploads may only land in `listings/<draft id>/<file>`. */
export const PHOTO_PATH = /^listings\/[a-z0-9-]{8,40}\/[\w.-]{1,120}$/i;

export const photoUrl = (pathname: string) =>
  `/api/admin/listing-photo?path=${encodeURIComponent(pathname)}`;
