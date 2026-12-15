import type { Photo } from '@/config/photos';

export type TeamMember = {
  name: string;
  role: string;
  /** Add a portrait when available; until then a monogram placeholder is shown. */
  photo?: Photo;
};

/** Rebuild team, in display order. Add new members to the end of this list. */
export const team: readonly TeamMember[] = [
  { name: 'Naveed Khan', role: 'Chief Executive Officer' },
  { name: 'Moeed Khan', role: 'Co-Founder' },
  { name: 'Aun Raza', role: 'Manager' },
  { name: 'Kamran Mughal', role: 'Manager' },
];
