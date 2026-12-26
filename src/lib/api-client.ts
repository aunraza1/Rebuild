/** Client-side JSON helper shared by every form. */
export type ApiResult<T = object> =
  ({ ok: true } & T) | { ok: false; error: string; fieldErrors?: Record<string, string> };

export async function sendJson<T = object>(
  url: string,
  body: unknown,
  method: 'POST' | 'PATCH' | 'DELETE' = 'POST',
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const data = (await response.json().catch(() => null)) as ApiResult<T> | null;
    if (data && typeof data === 'object' && 'ok' in data) return data;
    return { ok: false, error: `Unexpected response (${response.status}). Please try again.` };
  } catch {
    return { ok: false, error: 'Network error. Check your connection and try again.' };
  }
}

/** Plain object from a form, trimming strings and dropping empty values. */
export function formValues(form: HTMLFormElement): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, value] of new FormData(form).entries()) {
    if (typeof value === 'string' && value.trim()) values[key] = value.trim();
  }
  return values;
}
