import "server-only";
import { and, arrayContains, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { getDb, schema } from "@/db";

const { bookings, applicants } = schema;

export type BookingFilters = { status?: string; q?: string };
export type ApplicantFilters = { status?: string; role?: string; q?: string };

const isBookingStatus = (s?: string): s is (typeof bookings.status.enumValues)[number] =>
  !!s && (bookings.status.enumValues as readonly string[]).includes(s);
const isApplicantStatus = (s?: string): s is (typeof applicants.status.enumValues)[number] =>
  !!s && (applicants.status.enumValues as readonly string[]).includes(s);

function bookingWhere(f: BookingFilters) {
  const parts: SQL[] = [];
  if (isBookingStatus(f.status)) parts.push(eq(bookings.status, f.status));
  if (f.q) {
    const like = `%${f.q}%`;
    parts.push(or(ilike(bookings.name, like), ilike(bookings.phone, like), ilike(bookings.locality, like), ilike(bookings.service, like))!);
  }
  return parts.length ? and(...parts) : undefined;
}

function applicantWhere(f: ApplicantFilters) {
  const parts: SQL[] = [];
  if (isApplicantStatus(f.status)) parts.push(eq(applicants.status, f.status));
  if (f.role) parts.push(arrayContains(applicants.roles, [f.role]));
  if (f.q) {
    const like = `%${f.q}%`;
    parts.push(or(ilike(applicants.name, like), ilike(applicants.phone, like), ilike(applicants.locality, like))!);
  }
  return parts.length ? and(...parts) : undefined;
}

export async function listBookings(f: BookingFilters, limit = 200) {
  return getDb().select().from(bookings).where(bookingWhere(f)).orderBy(desc(bookings.createdAt)).limit(limit);
}

export async function listApplicants(f: ApplicantFilters, limit = 200) {
  return getDb().select().from(applicants).where(applicantWhere(f)).orderBy(desc(applicants.createdAt)).limit(limit);
}

export async function newCounts() {
  const db = getDb();
  const [[b], [a]] = await Promise.all([
    db.select({ n: count() }).from(bookings).where(eq(bookings.status, "new")),
    db.select({ n: count() }).from(applicants).where(eq(applicants.status, "new")),
  ]);
  return { bookings: b.n, applicants: a.n };
}

export function formatDate(d: Date | string | null) {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(date);
}
