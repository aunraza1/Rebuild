import type { ListingPurpose, ListingStatus, ListingType, SizeUnit } from '@/lib/server/db/schema';

export const LISTING_TYPE_LABELS: Record<ListingType, string> = {
  plot: 'Plot',
  villa: 'Villa / house',
  apartment: 'Apartment',
  commercial: 'Commercial',
};
export const LISTING_PURPOSE_LABELS: Record<ListingPurpose, string> = {
  sale: 'For sale',
  rent: 'For rent',
};
export const SIZE_UNIT_LABELS: Record<SizeUnit, string> = {
  sq_yd: 'sq yd',
  sq_ft: 'sq ft',
  marla: 'marla',
  kanal: 'kanal',
};
export const LISTING_STATUS_LABELS: Record<ListingStatus, string> = {
  pending: 'Pending review',
  approved: 'Approved',
  rejected: 'Rejected',
};

export const formatSize = (size: string, unit: SizeUnit) =>
  `${Number(size).toLocaleString('en-PK', { maximumFractionDigits: 2 })} ${SIZE_UNIT_LABELS[unit]}`;

export const formatReference = (reference: number) => `RB-${1000 + reference}`;
