"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { checkPassword, createAdminSession, destroyAdminSession, isAdmin } from "@/lib/admin-auth";

export async function login(_prev: { error?: string }, formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    // Small delay to slow down guessing
    await new Promise((r) => setTimeout(r, 600));
    return { error: "That password is incorrect." };
  }
  await createAdminSession();
  redirect("/admin");
}

export async function logout() {
  await destroyAdminSession();
  redirect("/admin/login");
}

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

const bookingUpdate = z.object({
  id: z.coerce.number().int().positive(),
  status: z.enum(schema.bookingStatus.enumValues),
  adminNote: z.string().trim().max(1000),
});

export async function updateBooking(formData: FormData) {
  await requireAdmin();
  const d = bookingUpdate.parse(Object.fromEntries(formData));
  await getDb()
    .update(schema.bookings)
    .set({ status: d.status, adminNote: d.adminNote || null })
    .where(eq(schema.bookings.id, d.id));
  refresh();
}

const applicantUpdate = z.object({
  id: z.coerce.number().int().positive(),
  status: z.enum(schema.applicantStatus.enumValues),
  adminNote: z.string().trim().max(1000),
});

export async function updateApplicant(formData: FormData) {
  await requireAdmin();
  const d = applicantUpdate.parse(Object.fromEntries(formData));
  await getDb()
    .update(schema.applicants)
    .set({ status: d.status, adminNote: d.adminNote || null })
    .where(eq(schema.applicants.id, d.id));
  refresh();
}
