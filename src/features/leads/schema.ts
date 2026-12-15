import { z } from 'zod';

const PHONE_PATTERN = /^[+\d][\d\s-]{6,18}$/;

/** Server-side validation for a public inquiry. */
export const inquirySchema = z.object({
  subject: z.string({ message: 'Missing inquiry subject.' }).trim().min(2).max(160),
  name: z
    .string({ message: 'Please enter your name.' })
    .trim()
    .min(2, 'Please enter your name.')
    .max(120),
  phone: z
    .string({ message: 'Please enter a valid phone number.' })
    .trim()
    .regex(PHONE_PATTERN, 'Please enter a valid phone number.'),
  location: z.string().trim().max(200).optional(),
  preferredDate: z.string().trim().max(40).optional(),
  message: z
    .string({ message: 'Please add a short description.' })
    .trim()
    .min(5, 'Please add a short description.')
    .max(4000),
  sourcePath: z.string().trim().max(300).optional(),
  details: z.record(z.string().max(80), z.string().max(200)).default({}),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type InquiryField = 'name' | 'phone' | 'message';
