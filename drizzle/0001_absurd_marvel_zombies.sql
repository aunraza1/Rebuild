CREATE TYPE "public"."listing_purpose" AS ENUM('sale', 'rent');--> statement-breakpoint
CREATE TYPE "public"."listing_status" AS ENUM('pending', 'approved', 'rejected');--> statement-breakpoint
CREATE TYPE "public"."listing_type" AS ENUM('plot', 'villa', 'apartment', 'commercial');--> statement-breakpoint
CREATE TYPE "public"."size_unit" AS ENUM('sq_yd', 'sq_ft', 'marla', 'kanal');--> statement-breakpoint
CREATE TABLE "property_listings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reference" serial NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"approved_at" timestamp with time zone,
	"status" "listing_status" DEFAULT 'pending' NOT NULL,
	"type" "listing_type" NOT NULL,
	"purpose" "listing_purpose" NOT NULL,
	"size" numeric(10, 2) NOT NULL,
	"size_unit" "size_unit" NOT NULL,
	"owner_name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text,
	"location" text NOT NULL,
	"demand" text,
	"description" text
);
--> statement-breakpoint
CREATE INDEX "property_listings_status_idx" ON "property_listings" USING btree ("status","approved_at");