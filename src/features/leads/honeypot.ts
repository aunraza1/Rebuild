/**
 * Hidden anti-spam field. Its name and label must not look like anything browser autofill
 * recognises (e.g. "company", "website", "address"), or real visitors get silently dropped.
 */
export const HONEYPOT_FIELD = 'rb_hp_9x';
