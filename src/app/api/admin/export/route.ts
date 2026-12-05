import type { NextRequest } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { formatDate, listApplicants, listBookings } from "@/lib/admin-data";

function csv(rows: (string | number | null | undefined)[][]) {
  const cell = (v: string | number | null | undefined) => {
    let s = v === null || v === undefined ? "" : String(v);
    // Guard against spreadsheet formula injection
    if (/^[=+\-@]/.test(s)) s = `'${s}`;
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  // BOM so Excel opens UTF-8 (₹, Hindi names) correctly
  return "﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n");
}

export async function GET(req: NextRequest) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const p = req.nextUrl.searchParams;
  const type = p.get("type") === "applicants" ? "applicants" : "bookings";
  const filters = { status: p.get("status") || undefined, q: p.get("q") || undefined, role: p.get("role") || undefined };

  let body: string;
  if (type === "bookings") {
    const rows = await listBookings(filters, 10000);
    body = csv([
      ["ID", "Received", "Name", "Phone", "Email", "Service", "Shift", "City", "Locality", "Start date", "Details", "Status", "Note"],
      ...rows.map((b) => [b.id, formatDate(b.createdAt), b.name, b.phone, b.email, b.service, b.shift, b.city, b.locality, b.startDate, b.details, b.status, b.adminNote]),
    ]);
  } else {
    const rows = await listApplicants(filters, 10000);
    body = csv([
      ["ID", "Registered", "Name", "Phone", "Email", "Gender", "Age", "Jobs", "Experience (yrs)", "Qualification", "Shifts", "Languages", "City", "Locality", "Expected salary", "Available from", "About", "Status", "Note"],
      ...rows.map((a) => [a.id, formatDate(a.createdAt), a.name, a.phone, a.email, a.gender, a.age, a.roles.join("; "), a.experienceYears, a.qualification, a.shifts.join("; "), a.languages.join("; "), a.city, a.locality, a.expectedSalary, a.availableFrom, a.about, a.status, a.adminNote]),
    ]);
  }

  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="vcare-${type}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
