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

Without Supabase keys the directory and journal report unavailable data and forms show an error. When connected tables are empty, visitors can try fictional directory examples and read a short travel guide. Both disappear when records are published in the corresponding table.

## Prototype examples

By default, the homepage includes a sample plan comparison, course prices, a kit mockup, a city guide concept and an expandable module outline. The annual plan prices and course estimates are based on the [Base44 reference](https://travel-kind-certified.base44.app/). Set `SHOW_EXAMPLES=false` and rebuild to hide those previews and fictional venue listings. Published venues always take priority. Prices and benefits need approval before being used as offers.

The plan links open an inquiry with an editable message. Selecting a plan does not submit an inquiry, start a subscription or take a payment. The existing forms save only when a visitor submits them.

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

Changes appear on the site within a few minutes (cached). The examples in the directory are local to the preview and never enter the database.

## Content handoff

1. In **venues**, add a row with a short unique slug such as `hotel-example`, a name, category, city and country code. Use the values listed in `supabase/schema.sql`. Include only verified supports in `features`. Enter a full website URL including https, a certification date and both summaries. Leave `published` unchecked while reviewing the entry.
2. In **posts**, add a unique lowercase slug using letters, numbers and hyphens. Enter the English and Spanish title, excerpt and body. Blank lines separate paragraphs. Start a subheading with `## ` and follow it with a blank line. Spanish pages fall back to English for missing fields. Use an optional public image URL for the cover.
3. Check `published` to make the row public. Uncheck it to remove the entry. The publication date sets the article order and does not schedule future release.
4. In **inquiries**, filter by `type` to review applications, training requests, waitlist signups and contact messages. Follow up manually in the language indicated by `locale`. No emails are sent automatically.

## Release checks

Run `npm run lint` and `npm run build`. Set `SITE_URL` to the canonical production origin if the project moves from https://vianka.vercel.app. Verify both language versions on the preview and review the draft founder story, badge, training details, kit examples and course titles before publishing. See [image notes](docs/imagery.md) for asset provenance.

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
