CREATE TYPE "public"."applicant_status" AS ENUM('new', 'shortlisted', 'placed', 'rejected');--> statement-breakpoint
CREATE TYPE "public"."booking_status" AS ENUM('new', 'contacted', 'confirmed', 'closed');--> statement-breakpoint
CREATE TABLE "applicants" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text,
	"gender" text,
	"age" integer,
	"roles" text[] NOT NULL,
	"experience_years" integer DEFAULT 0 NOT NULL,
	"qualification" text,
	"shifts" text[] NOT NULL,
	"languages" text[] NOT NULL,
	"city" text NOT NULL,
	"locality" text NOT NULL,
	"expected_salary" integer,
	"available_from" date,
	"about" text,
	"status" "applicant_status" DEFAULT 'new' NOT NULL,
	"admin_note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text,
	"service" text NOT NULL,
	"shift" text,
	"city" text NOT NULL,
	"locality" text NOT NULL,
	"start_date" date,
	"details" text,
	"status" "booking_status" DEFAULT 'new' NOT NULL,
	"admin_note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "applicants_created_idx" ON "applicants" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "applicants_status_idx" ON "applicants" USING btree ("status");--> statement-breakpoint
CREATE INDEX "bookings_created_idx" ON "bookings" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "bookings_status_idx" ON "bookings" USING btree ("status");