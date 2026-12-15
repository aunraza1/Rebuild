'use server';

import { createListing } from './service';
import { listingSchema, type ListingField, type ListingFormState } from './schema';

/** Public "list your property" submission. Saved as pending until an admin approves it. */
export async function submitListing(
  _prev: ListingFormState,
  data: FormData,
): Promise<ListingFormState> {
  if (data.get('company')) return { status: 'success' }; // honeypot

  const value = (key: string) => {
    const raw = data.get(key);
    return typeof raw === 'string' ? raw : undefined;
  };
  const parsed = listingSchema.safeParse({
    type: value('type'),
    purpose: value('purpose'),
    size: value('size'),
    sizeUnit: value('sizeUnit'),
    ownerName: value('ownerName') ?? '',
    phone: value('phone') ?? '',
    email: value('email'),
    location: value('location') ?? '',
    demand: value('demand'),
    description: value('description'),
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<ListingField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ListingField;
      fieldErrors[key] ??= issue.message;
    }
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors };
  }

  try {
    await createListing(parsed.data);
    return { status: 'success' };
  } catch (error) {
    console.error('Failed to save listing', error instanceof Error ? error.message : 'unknown');
    return { status: 'error', message: 'Something went wrong. Please try again in a moment.' };
  }
}
