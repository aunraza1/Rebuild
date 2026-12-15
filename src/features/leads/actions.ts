'use server';

import { createLead } from './service';
import { inquirySchema, type InquiryField, type InquiryState } from './schema';

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === 'string' && value.trim() ? value : undefined;
};

/** Public inquiry submission: validates on the server and stores the lead. */
export async function submitInquiry(_prev: InquiryState, data: FormData): Promise<InquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (text(data, 'company')) return { status: 'success' };

  const details: Record<string, string> = {};
  for (const [key, value] of data.entries()) {
    if (key.startsWith('detail:') && typeof value === 'string' && value.trim()) {
      details[key.slice(7)] = value.trim();
    }
  }

  const parsed = inquirySchema.safeParse({
    subject: text(data, 'subject'),
    name: text(data, 'name') ?? '',
    phone: text(data, 'phone') ?? '',
    location: text(data, 'location'),
    preferredDate: text(data, 'date'),
    message: text(data, 'message') ?? '',
    sourcePath: text(data, 'sourcePath'),
    details,
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<InquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if ((key === 'name' || key === 'phone' || key === 'message') && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors };
  }

  try {
    await createLead(parsed.data);
    return { status: 'success' };
  } catch (error) {
    console.error('Failed to save inquiry', error instanceof Error ? error.message : 'unknown');
    return { status: 'error', message: 'Something went wrong. Please try again in a moment.' };
  }
}
