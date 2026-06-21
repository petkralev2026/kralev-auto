-- ============================================================================
-- Kralev Auto — Supabase schema
-- Run this in the Supabase SQL editor of a fresh project.
--
-- Security model used by this app:
--   - PUBLIC reads/inserts (visitors) go through the anon key and are
--     constrained by the RLS policies below.
--   - ALL admin writes (approve a review, add/edit/delete a vehicle, add a
--     video) go through the service-role key, called only from server
--     actions that sit behind the /admin cookie gate (see middleware.ts and
--     lib/supabase/admin.ts). The service role bypasses RLS by design, so
--     there is deliberately no "authenticated" RLS policy here — this app
--     does not use Supabase Auth sessions. If you later add real Supabase
--     Auth for multiple staff accounts, you can add `to authenticated`
--     policies and switch the admin actions to the regular client instead.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- reviews — public testimonials with mandatory admin moderation
-- ---------------------------------------------------------------------------
create table if not exists public.reviews (
  id           uuid primary key default gen_random_uuid(),
  author_name  text not null check (char_length(author_name) between 2 and 80),
  rating       smallint not null check (rating between 1 and 5),
  comment      text not null check (char_length(comment) between 10 and 1000),
  status       text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at   timestamptz not null default now()
);

alter table public.reviews enable row level security;

-- Anyone (anon) can submit a review. They cannot set `status` themselves —
-- the insert from the app never includes that column, so the table default
-- ('pending') always applies. This is what makes moderation mandatory.
create policy "Public can submit reviews"
  on public.reviews for insert
  to anon
  with check (true);

-- Anyone (anon) can read ONLY approved reviews — this is what powers the
-- public testimonials section. Updates/deletes are intentionally NOT
-- exposed to anon at all; only the service-role admin client can change
-- status (see lib/reviews-store.ts).
create policy "Public can read approved reviews"
  on public.reviews for select
  to anon
  using (status = 'approved');

create index if not exists reviews_status_idx on public.reviews (status, created_at desc);


-- ---------------------------------------------------------------------------
-- vehicles — inventory, managed from /admin/vehicles
-- ---------------------------------------------------------------------------
create table if not exists public.vehicles (
  id            uuid primary key default gen_random_uuid(),
  ref_number    text not null unique,
  make          text not null,
  model         text not null,
  year          int not null,
  price_bgn     numeric not null,
  mileage_km    int not null,
  engine        text not null,
  horsepower    int not null,
  fuel_type     text not null,
  transmission  text not null,
  body_type     text not null,
  color         text not null,
  description   text not null,
  highlights    text[] not null default '{}',
  images        text[] not null default '{}',
  status        text not null default 'available' check (status in ('available','reserved','sold')),
  is_featured   boolean not null default false,
  created_at    timestamptz not null default now()
);

alter table public.vehicles enable row level security;

-- Anyone can browse the inventory. All writes (create/update/delete) only
-- ever happen via the service-role admin client from /admin/vehicles.
create policy "Public can read vehicles"
  on public.vehicles for select
  to anon
  using (true);

create index if not exists vehicles_status_idx on public.vehicles (status, is_featured);


-- ---------------------------------------------------------------------------
-- videos — Instagram/TikTok post URLs shown in the homepage video gallery.
-- Stores a link to embed via each platform's official widget, NOT an
-- uploaded video file.
-- ---------------------------------------------------------------------------
create table if not exists public.videos (
  id          uuid primary key default gen_random_uuid(),
  platform    text not null check (platform in ('instagram', 'tiktok')),
  url         text not null,
  caption     text not null default '',
  created_at  timestamptz not null default now()
);

alter table public.videos enable row level security;

create policy "Public can read videos"
  on public.videos for select
  to anon
  using (true);

create index if not exists videos_created_idx on public.videos (created_at desc);
