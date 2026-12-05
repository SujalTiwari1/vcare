import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Download, Phone } from "lucide-react";
import { Logo, WhatsAppIcon } from "@/components/icons";
import { schema } from "@/db";
import type { Applicant, Booking } from "@/db/schema";
import { isAdmin } from "@/lib/admin-auth";
import { formatDate, listApplicants, listBookings, newCounts } from "@/lib/admin-data";
import { allRoles } from "@/lib/services";
import { logout, updateApplicant, updateBooking } from "./actions";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="p-10 text-ink-soft">Loading…</p>}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }: { searchParams: Promise<SP> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const sp = await searchParams;
  const tab = one(sp.tab) === "applicants" ? "applicants" : "bookings";
  const status = one(sp.status);
  const q = one(sp.q)?.trim();
  const role = one(sp.role);

  const counts = await newCounts();
  const exportParams = new URLSearchParams({ type: tab, ...(status && { status }), ...(q && { q }), ...(role && tab === "applicants" && { role }) });

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" aria-label="View website">
          <Logo />
        </Link>
        <form action={logout}>
          <button className="font-semibold text-leaf underline underline-offset-4">Sign out</button>
        </form>
      </header>

      <nav className="mt-6 flex gap-2" aria-label="Admin sections">
        <TabLink href="/admin" active={tab === "bookings"} label="Bookings" count={counts.bookings} />
        <TabLink href="/admin?tab=applicants" active={tab === "applicants"} label="Job seekers" count={counts.applicants} />
      </nav>

      <form className="mt-5 flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4" role="search">
        <input type="hidden" name="tab" value={tab} />
        <div className="min-w-48 flex-1">
          <label htmlFor="q" className="field-label">Search</label>
          <input id="q" name="q" defaultValue={q} className="field" placeholder="Name, phone or area" />
        </div>
        <div>
          <label htmlFor="status" className="field-label">Status</label>
          <select id="status" name="status" defaultValue={status ?? ""} className="field">
            <option value="">All</option>
            {(tab === "bookings" ? schema.bookingStatus.enumValues : schema.applicantStatus.enumValues).map((s) => (
              <option key={s} value={s}>{cap(s)}</option>
            ))}
          </select>
        </div>
        {tab === "applicants" && (
          <div>
            <label htmlFor="role" className="field-label">Job</label>
            <select id="role" name="role" defaultValue={role ?? ""} className="field">
              <option value="">All jobs</option>
              {allRoles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
        )}
        <button className="btn btn-primary">Filter</button>
        <a href={`/api/admin/export?${exportParams}`} className="btn btn-outline text-leaf">
          <Download className="h-4 w-4" aria-hidden="true" /> Export CSV
        </a>
      </form>

      <div className="mt-5">
        {tab === "bookings" ? (
          <BookingList rows={await listBookings({ status, q })} />
        ) : (
          <ApplicantList rows={await listApplicants({ status, q, role })} />
        )}
      </div>
    </div>
  );
}

function TabLink({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold ${active ? "bg-leaf text-white" : "bg-white text-ink hover:text-leaf"}`}
    >
      {label}
      {count > 0 && (
        <span className={`rounded-full px-2 text-sm ${active ? "bg-white/20" : "bg-marigold-tint text-marigold-deep"}`} title={`${count} new`}>
          {count} new
        </span>
      )}
    </Link>
  );
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const statusColor: Record<string, string> = {
  new: "bg-marigold-tint text-marigold-deep",
  contacted: "bg-blue-50 text-blue-800",
  shortlisted: "bg-blue-50 text-blue-800",
  confirmed: "bg-leaf-tint text-leaf-deep",
  placed: "bg-leaf-tint text-leaf-deep",
  closed: "bg-gray-100 text-gray-600",
  rejected: "bg-gray-100 text-gray-600",
};

function Badge({ status }: { status: string }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${statusColor[status] ?? ""}`}>{cap(status)}</span>;
}

function ContactLinks({ phone }: { phone: string }) {
  return (
    <span className="flex gap-3">
      <a href={`tel:+91${phone}`} className="inline-flex items-center gap-1 font-semibold text-leaf">
        <Phone className="h-4 w-4" aria-hidden="true" /> {phone}
      </a>
      <a href={`https://wa.me/91${phone}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#1a9e4b]">
        <WhatsAppIcon className="h-4 w-4" /> WhatsApp
      </a>
    </span>
  );
}

function Empty({ what }: { what: string }) {
  return (
    <div className="rounded-2xl bg-white p-10 text-center text-ink-soft">
      No {what} match these filters. Clear the search or choose another status.
    </div>
  );
}

function Detail({ label, value }: { label: string; value?: string | number | null }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div>
      <dt className="text-sm text-ink-soft">{label}</dt>
      <dd className="whitespace-pre-line">{value}</dd>
    </div>
  );
}

function StatusForm({
  id,
  status,
  note,
  options,
  action,
}: {
  id: number;
  status: string;
  note: string | null;
  options: readonly string[];
  action: (fd: FormData) => Promise<void>;
}) {
  return (
    <form action={action} className="mt-4 flex flex-wrap items-end gap-3 border-t border-line pt-4">
      <input type="hidden" name="id" value={id} />
      <div>
        <label className="field-label" htmlFor={`s-${id}`}>Status</label>
        <select id={`s-${id}`} name="status" defaultValue={status} className="field">
          {options.map((o) => (
            <option key={o} value={o}>{cap(o)}</option>
          ))}
        </select>
      </div>
      <div className="min-w-56 flex-1">
        <label className="field-label" htmlFor={`n-${id}`}>Internal note</label>
        <input id={`n-${id}`} name="adminNote" defaultValue={note ?? ""} className="field" placeholder="Only visible to admins" />
      </div>
      <button className="btn btn-primary">Save</button>
    </form>
  );
}

function BookingList({ rows }: { rows: Booking[] }) {
  if (!rows.length) return <Empty what="bookings" />;
  return (
    <ul className="grid gap-3">
      {rows.map((b) => (
        <li key={b.id}>
          <details className="rounded-2xl bg-white p-4 sm:p-5">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-6 gap-y-1 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="font-display text-xl font-bold">{b.name}</span>
                <span className="ml-3 text-ink-soft">{b.service}</span>
              </span>
              <span className="flex items-center gap-3 text-sm text-ink-soft">
                {b.locality}, {b.city} · {formatDate(b.createdAt)} <Badge status={b.status} />
              </span>
            </summary>
            <div className="mt-4">
              <ContactLinks phone={b.phone} />
              <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                <Detail label="Shift" value={b.shift} />
                <Detail label="Start date" value={b.startDate} />
                <Detail label="Email" value={b.email} />
                <div className="sm:col-span-3">
                  <Detail label="Details" value={b.details} />
                </div>
              </dl>
              <StatusForm id={b.id} status={b.status} note={b.adminNote} options={schema.bookingStatus.enumValues} action={updateBooking} />
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

function ApplicantList({ rows }: { rows: Applicant[] }) {
  if (!rows.length) return <Empty what="job seekers" />;
  return (
    <ul className="grid gap-3">
      {rows.map((a) => (
        <li key={a.id}>
          <details className="rounded-2xl bg-white p-4 sm:p-5">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-6 gap-y-1 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="font-display text-xl font-bold">{a.name}</span>
                <span className="ml-3 text-ink-soft">{a.roles.join(", ")}</span>
              </span>
              <span className="flex items-center gap-3 text-sm text-ink-soft">
                {a.experienceYears} yrs · {a.locality}, {a.city} · {formatDate(a.createdAt)} <Badge status={a.status} />
              </span>
            </summary>
            <div className="mt-4">
              <ContactLinks phone={a.phone} />
              <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                <Detail label="Gender" value={a.gender} />
                <Detail label="Age" value={a.age} />
                <Detail label="Qualification" value={a.qualification} />
                <Detail label="Shifts" value={a.shifts.join(", ")} />
                <Detail label="Languages" value={a.languages.join(", ")} />
                <Detail label="Expected salary" value={a.expectedSalary ? `₹${a.expectedSalary.toLocaleString("en-IN")}/month` : null} />
                <Detail label="Available from" value={a.availableFrom} />
                <Detail label="Email" value={a.email} />
                <div className="sm:col-span-3">
                  <Detail label="About" value={a.about} />
                </div>
              </dl>
              <StatusForm id={a.id} status={a.status} note={a.adminNote} options={schema.applicantStatus.enumValues} action={updateApplicant} />
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
