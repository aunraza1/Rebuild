import {
  index,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const LEAD_STATUSES = ['new', 'contacted', 'site_visit', 'quoted', 'won', 'lost'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const leadStatus = pgEnum('lead_status', LEAD_STATUSES);

export const leads = pgTable(
  'leads',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    status: leadStatus('status').notNull().default('new'),
    subject: text('subject').notNull(),
    name: text('name').notNull(),
    phone: text('phone').notNull(),
    location: text('location'),
    preferredDate: text('preferred_date'),
    message: text('message').notNull(),
    /** Extra select fields from the form (label → value). */
    details: jsonb('details').$type<Record<string, string>>().notNull().default({}),
    sourcePath: text('source_path'),
  },
  (table) => [
    index('leads_created_at_idx').on(table.createdAt),
    index('leads_status_idx').on(table.status),
  ],
);

export const admins = pgTable('admins', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const sessions = pgTable(
  'admin_sessions',
  {
    /** SHA-256 of the cookie token; the raw token is never stored. */
    id: text('id').primaryKey(),
    adminId: uuid('admin_id')
      .notNull()
      .references(() => admins.id, { onDelete: 'cascade' }),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  },
  (table) => [index('admin_sessions_admin_idx').on(table.adminId)],
);

export type Lead = typeof leads.$inferSelect;

export const LISTING_STATUSES = ['pending', 'approved', 'rejected'] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];
export const listingStatus = pgEnum('listing_status', LISTING_STATUSES);

export const LISTING_TYPES = ['plot', 'villa', 'apartment', 'commercial'] as const;
export type ListingType = (typeof LISTING_TYPES)[number];
export const listingType = pgEnum('listing_type', LISTING_TYPES);

export const LISTING_PURPOSES = ['sale', 'rent'] as const;
export type ListingPurpose = (typeof LISTING_PURPOSES)[number];
export const listingPurpose = pgEnum('listing_purpose', LISTING_PURPOSES);

export const SIZE_UNITS = ['sq_yd', 'sq_ft', 'marla', 'kanal'] as const;
export type SizeUnit = (typeof SIZE_UNITS)[number];
export const sizeUnit = pgEnum('size_unit', SIZE_UNITS);

/**
 * Properties submitted by website visitors. Only `type`, `purpose` and the size are ever shown
 * publicly (after approval); owner details, location, price and description stay internal.
 */
export const listings = pgTable(
  'property_listings',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    /** Short public reference, e.g. RB-1042. */
    reference: serial('reference').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: listingStatus('status').notNull().default('pending'),
    type: listingType('type').notNull(),
    purpose: listingPurpose('purpose').notNull(),
    size: numeric('size', { precision: 10, scale: 2 }).notNull(),
    sizeUnit: sizeUnit('size_unit').notNull(),
    ownerName: text('owner_name').notNull(),
    phone: text('phone').notNull(),
    email: text('email'),
    location: text('location').notNull(),
    demand: text('demand'),
    description: text('description'),
    /** Private Vercel Blob pathnames (admin-only). */
    photos: jsonb('photos').$type<string[]>().notNull().default([]),
  },
  (table) => [index('property_listings_status_idx').on(table.status, table.approvedAt)],
);

export type Listing = typeof listings.$inferSelect;
