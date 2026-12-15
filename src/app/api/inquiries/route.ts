import { HONEYPOT_FIELD } from '@/features/leads/honeypot';
import { inquirySchema } from '@/features/leads/schema';
import { createLead } from '@/features/leads/service';
import { apiError, fieldErrors, json, readJson } from '@/lib/server/http';

/** Public inquiry from any website form. */
export async function POST(request: Request) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  if (!body || typeof body !== 'object') return apiError(400, 'Invalid request.');

  if ((body as Record<string, unknown>)[HONEYPOT_FIELD]) {
    console.warn('Inquiry dropped: honeypot field was filled');
    return json({ ok: true }, 201);
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return apiError(422, 'Please check the highlighted fields.', fieldErrors(parsed.error));
  }

  try {
    await createLead(parsed.data);
    return json({ ok: true }, 201);
  } catch (error) {
    console.error('Failed to save inquiry', error instanceof Error ? error.message : 'unknown');
    return apiError(500, 'Something went wrong. Please try again in a moment.');
  }
}
