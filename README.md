# V Care Health Services website

Website for **V Care Health Services**, home care staff for Mumbai and Navi Mumbai.

- **Clients** browse services, then call, WhatsApp or send a booking request.
- **Job seekers** (nurses, caretakers, japa maids, nannies, maids, cooks) register through a form. Their details are stored in Postgres.
- **Admin** (`/admin`, password protected) lists bookings and job seekers, lets you filter by status or job, update status, add notes and export CSV.

## Stack

- Next.js 16 (App Router, Cache Components) + TypeScript
- Tailwind CSS v4
- Postgres + Drizzle ORM (works with Neon, Supabase or any Postgres)
- Server Actions + Zod validation, honeypot spam protection
- Fonts self-hosted from npm (Anek Latin + Mukta; Anek Devanagari and Mukta cover a future Hindi/Marathi version)

## Project layout

```
src/
  app/
    (site)/           public pages: home, services, services/[slug], book, careers, about, contact, privacy
    admin/            admin login + dashboard (noindex)
    api/admin/export  CSV export (admin only)
    actions.ts        booking + job application server actions
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.png apple-icon.png favicon.ico
  components/         header, footer, forms, toran, FAQ, JSON-LD …
  db/                 Drizzle schema + client
  lib/
    site.ts           ← business name, phone, areas, hours (edit me)
    services.ts       ← service content, shifts, job roles (edit me)
drizzle/              SQL migrations
```

## Run locally

```bash
npm install
cp .env.example .env.local      # fill in DATABASE_URL etc.
cp .env.example .env            # drizzle-kit reads .env (only DATABASE_URL is needed)
npm run db:migrate              # creates the tables
npm run dev                     # http://localhost:3000
```

Quick local Postgres with Docker:

```bash
docker run -d --name vcare-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=vcare -p 5432:5432 postgres:16
# DATABASE_URL="postgres://postgres:postgres@localhost:5432/vcare"
```

## Environment variables

| Variable | Required | What it is |
| --- | --- | --- |
| `DATABASE_URL` | yes | Postgres connection string (pooled is fine) |
| `DATABASE_URL_UNPOOLED` | no | Direct connection string, used only by migrations |
| `NEXT_PUBLIC_SITE_URL` | yes | Live URL, e.g. `https://www.yourdomain.in` (no trailing slash). Used for canonical URLs, sitemap and Open Graph |
| `NEXT_PUBLIC_CONTACT_EMAIL` | no | Shows an email on the contact page |
| `ADMIN_PASSWORD` | yes | Password for `/admin` |
| `ADMIN_SESSION_SECRET` | yes | 32+ random characters: `openssl rand -hex 32` |

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com, click **Add New → Project** and import the repo. The framework is detected as Next.js.
3. **Database:** in the project, open **Storage → Create → Neon (Postgres)** and connect it. Vercel adds `DATABASE_URL` (and an unpooled URL) to the environment automatically. Supabase works too; paste its connection string as `DATABASE_URL`.
4. Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL`, `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.
5. Create the tables once, from your machine, with the same database URL:
   ```bash
   DATABASE_URL="<neon url>" npm run db:migrate
   ```
6. Redeploy. Test the booking form and the careers form, then check `/admin`.

When you change `src/db/schema.ts` later: run `npm run db:generate`, commit the new file in `drizzle/`, then run `npm run db:migrate` against production.

## Connect your domain

1. Buy the domain (GoDaddy, Hostinger, Namecheap, BigRock …).
2. In Vercel: **Project → Settings → Domains → Add**, enter `yourdomain.in`, and also add `www.yourdomain.in` (set one to redirect to the other).
3. Vercel shows the exact DNS records to add. Usually that's an **A** record for the root domain and a **CNAME** for `www`. Add them in your registrar's DNS settings. HTTPS is issued automatically once DNS resolves (minutes to a few hours).
4. Update `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.

## After launch: SEO checklist

- [ ] Add the site to **Google Search Console** (verify via DNS) and submit `https://yourdomain.in/sitemap.xml`.
- [ ] Create or claim a **Google Business Profile** for V Care (a service-area business covering Mumbai and Navi Mumbai) and link it to the website. For local searches like "home nurse near me" this matters more than anything else.
- [ ] Use the same name, phone and website everywhere (Justdial, Sulekha, Facebook, Instagram).
- [ ] Ask real clients for Google reviews.
- [ ] Add real photos (team, training, office) in place of icons where possible.

## What's included for SEO

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards
- A separate, keyword-focused page for each service (`/services/...`)
- JSON-LD: `LocalBusiness` with service catalogue and area served, `Service`, `FAQPage`, `BreadcrumbList`
- `sitemap.xml`, `robots.txt` (admin and API blocked), web manifest, generated OG image
- All public pages are statically pre-rendered, so they load fast

## Content to confirm before launch

Search the code for these and replace them with real details:

- `src/lib/site.ts` → `hours` (placeholder: "Every day, 8 am – 9 pm"), the `areas` lists, the email
- `src/lib/services.ts` → duties, shifts and FAQ answers for each service
- `src/app/(site)/about/page.tsx` → the founders' own story (see the `TODO`)
- `src/app/(site)/privacy/page.tsx` → have it reviewed (DPDP Act)
