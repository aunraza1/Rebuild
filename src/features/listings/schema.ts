import { z } from 'zod';
import { LISTING_PURPOSES, LISTING_TYPES, SIZE_UNITS } from '@/lib/server/db/schema';
import { MAX_PHOTOS, PHOTO_PATH } from './photos';

const PHONE_PATTERN = /^[+\d][\d\s-]{6,18}$/;
const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value || undefined);

export const listingSchema = z.object({
  type: z.enum(LISTING_TYPES, { message: 'Choose a property type.' }),
  purpose: z.enum(LISTING_PURPOSES, { message: 'Choose sale or rent.' }),
  size: z.coerce
    .number({ message: 'Enter the size as a number.' })
    .positive('Enter the size as a number.')
    .max(1_000_000, 'Enter a realistic size.'),
  sizeUnit: z.enum(SIZE_UNITS, { message: 'Choose a unit.' }),
  ownerName: z
    .string({ message: 'Please enter your name.' })
    .trim()
    .min(2, 'Please enter your name.')
    .max(120),
  phone: z
    .string({ message: 'Please enter a valid phone number.' })
    .trim()
    .regex(PHONE_PATTERN, 'Please enter a valid phone number.'),
  email: z
    .string()
    .trim()
    .max(200)
    .optional()
    .transform((value) => value || undefined)
    .pipe(z.string().email('Please enter a valid email.').optional()),
  location: z
    .string({ message: 'Please enter the location.' })
    .trim()
    .min(2, 'Please enter the location.')
    .max(200),
  demand: optional(120),
  description: optional(3000),
  photos: z
    .array(z.string().regex(PHOTO_PATH, 'Invalid photo.'))
    .max(MAX_PHOTOS, `Up to ${MAX_PHOTOS} photos.`)
    .default([]),
});

export type ListingInput = z.infer<typeof listingSchema>;
export type ListingField = keyof ListingInput;
