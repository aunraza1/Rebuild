import { z } from 'zod';
import { LEAD_STATUSES, LISTING_STATUSES } from '@/lib/server/db/schema';

export const loginSchema = z.object({
  email: z
    .string({ message: 'Enter your email.' })
    .trim()
    .toLowerCase()
    .email('Enter a valid email.')
    .max(200),
  password: z.string({ message: 'Enter your password.' }).min(1, 'Enter your password.').max(200),
});

export const leadStatusSchema = z.object({ status: z.enum(LEAD_STATUSES) });
export const listingStatusSchema = z.object({ status: z.enum(LISTING_STATUSES) });
export const idSchema = z.string().uuid();
