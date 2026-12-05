import { integer, pgEnum, pgTable, serial, text, timestamp, date, index } from "drizzle-orm/pg-core";

export const bookingStatus = pgEnum("booking_status", ["new", "contacted", "confirmed", "closed"]);
export const applicantStatus = pgEnum("applicant_status", ["new", "shortlisted", "placed", "rejected"]);

/** Service enquiries / bookings from clients */
export const bookings = pgTable(
  "bookings",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    service: text("service").notNull(),
    shift: text("shift"),
    city: text("city").notNull(),
    locality: text("locality").notNull(),
    startDate: date("start_date"),
    details: text("details"),
    status: bookingStatus("status").notNull().default("new"),
    adminNote: text("admin_note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("bookings_created_idx").on(t.createdAt), index("bookings_status_idx").on(t.status)],
);

/** Job seekers who register to work with V Care */
export const applicants = pgTable(
  "applicants",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    gender: text("gender"),
    age: integer("age"),
    roles: text("roles").array().notNull(),
    experienceYears: integer("experience_years").notNull().default(0),
    qualification: text("qualification"),
    shifts: text("shifts").array().notNull(),
    languages: text("languages").array().notNull(),
    city: text("city").notNull(),
    locality: text("locality").notNull(),
    expectedSalary: integer("expected_salary"),
    availableFrom: date("available_from"),
    about: text("about"),
    status: applicantStatus("status").notNull().default("new"),
    adminNote: text("admin_note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("applicants_created_idx").on(t.createdAt), index("applicants_status_idx").on(t.status)],
);

export type Booking = typeof bookings.$inferSelect;
export type Applicant = typeof applicants.$inferSelect;
