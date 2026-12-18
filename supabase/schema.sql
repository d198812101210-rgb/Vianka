-- Travel Kind Certified — database schema (Supabase / Postgres).
-- Run once in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- The client manages rows in Table Editor (spreadsheet-style view).

-- Certified places shown in the public directory.
create table if not exists public.venues (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  name          text not null,
  category      text not null check (category in ('hotel','restaurant','airport','attraction','transport','tour','other')),
  city          text not null,
  country       text not null check (country in ('CO','PA','MX','BR','CL','AR','US','OTHER')),
  summary_en    text,
  summary_es    text,
  features      text[] not null default '{}'
                check (features <@ array['quiet_space','sensory_kit','trained_staff','visual_guides','flexible_queue','low_sensory_hours']),
  website       text,
  certified_on  date,
  published     boolean not null default false,
  created_at    timestamptz not null default now()
);

-- Blog ("Journal") posts. Body is plain text: blank line = new paragraph, "## " = subheading.
create table if not exists public.posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title_en      text not null,
  title_es      text,
  excerpt_en    text,
  excerpt_es    text,
  body_en       text not null,
  body_es       text,
  cover_url     text,
  published     boolean not null default false,
  published_at  timestamptz not null default now(),
  created_at    timestamptz not null default now()
);

-- Everything submitted through the site's forms.
create table if not exists public.inquiries (
  id            uuid primary key default gen_random_uuid(),
  type          text not null check (type in ('certification','training','course_waitlist','contact')),
  name          text,
  email         text not null,
  organization  text,
  category      text,
  country       text,
  message       text,
  locale        text,
  created_at    timestamptz not null default now()
);

-- Row Level Security: the public website can read published content and submit forms,
-- but can never read submissions or edit content.
alter table public.venues    enable row level security;
alter table public.posts     enable row level security;
alter table public.inquiries enable row level security;

drop policy if exists "Public can read published venues" on public.venues;
create policy "Public can read published venues" on public.venues
  for select to anon using (published);

drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts" on public.posts
  for select to anon using (published);

drop policy if exists "Public can submit inquiries" on public.inquiries;
create policy "Public can submit inquiries" on public.inquiries
  for insert to anon with check (true);
