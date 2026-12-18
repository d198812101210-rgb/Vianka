# Travel Kind Certified — website (Phase 1)

Bilingual (English / Spanish) site for a neurodiversity-inclusion certification brand:
directory of certified places, certification, first-responder training, courses (coming soon),
journal/blog and about.

**Stack:** Next.js 16 (App Router, Cache Components) · Tailwind CSS 4 · Supabase (Postgres) · Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in Supabase keys (optional — the site renders without them)
npm run dev                  # http://localhost:3000 → redirects to /en or /es
```

Without Supabase keys the directory and journal show their empty states and forms show an error.

## Database (Supabase)

1. Create a free project at supabase.com.
2. SQL Editor → paste `supabase/schema.sql` → Run.
3. Copy the project URL and anon key into `.env.local` (and into Vercel → Project → Environment Variables).

The client manages content in **Table Editor** (spreadsheet view):

| Table       | What it holds                                  | Shows on the site when       |
| ----------- | ---------------------------------------------- | ---------------------------- |
| `venues`    | Certified places for the directory             | `published` is checked       |
| `posts`     | Journal articles (EN + optional ES)            | `published` is checked       |
| `inquiries` | Certification applications, training requests, course waitlist, contact messages | — (private) |

Changes appear on the site within a few minutes (cached).

## Structure

```
src/
  proxy.ts                     redirects / → /en or /es from the browser language
  i18n/dictionaries/{en,es}.ts all site copy (Spanish is type-checked against English)
  app/[lang]/                  pages: home, directory, certification, first-responders,
                               courses, blog, blog/[slug], about
  app/actions.ts               form submissions → Supabase `inquiries`
  components/                  header, footer, seal (placeholder badge), forms, directory filters
  lib/data.ts                  cached reads from Supabase
supabase/schema.sql            tables + row-level security
```

## Placeholders to replace in Phase 2

- Brand name, logo and badge artwork (`components/brand-mark.tsx`, `components/seal.tsx`)
- Colour palette (`app/globals.css` → `@theme`)
- Founder story and course titles (dictionaries) — drafts for the client to approve
- Custom domain (Vercel → Project → Domains)
