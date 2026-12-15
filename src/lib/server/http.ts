import 'server-only';
import type { z } from 'zod';

export type FieldErrors = Record<string, string>;
export type ApiError = { ok: false; error: string; fieldErrors?: FieldErrors };

export const json = <T extends object>(body: T, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export const apiError = (status: number, error: string, fieldErrors?: FieldErrors) =>
  json<ApiError>({ ok: false, error, ...(fieldErrors ? { fieldErrors } : {}) }, status);

/**
 * Mutations accept only same-origin JSON. Requiring `application/json` forces a CORS preflight
 * for cross-site callers, and the Origin check blocks cookie-authenticated CSRF.
 */
export async function readJson(request: Request): Promise<unknown | Response> {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return apiError(403, 'Cross-site requests are not allowed.');
  }
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return apiError(415, 'Send the request body as JSON.');
  }
  try {
    return await request.json();
  } catch {
    return apiError(400, 'The request body is not valid JSON.');
  }
}

/** First message per top-level field, for showing next to each input. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    out[key] ??= issue.message;
  }
  return out;
}
