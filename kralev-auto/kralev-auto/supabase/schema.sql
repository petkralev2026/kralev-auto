-- ============================================================================
-- Kralev Auto — Supabase schema
-- Run this in the Supabase SQL editor of a fresh project.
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
-- the insert below never includes that column, so the table default
-- ('pending') always applies. This is what makes moderation mandatory.
create policy "Public can submit reviews"
  on public.reviews for insert
  to anon
  with check (true);

-- Anyone (anon) can read ONLY approved reviews — this is what powers the
-- public testimonials section.
create policy "Public can read approved reviews"
  on public.reviews for select
  to anon
  using (status = 'approved');

-- Authenticated users (the admin, signed in via Supabase Auth) can read
-- every review regardless of status, for the moderation dashboard.
create policy "Authenticated can read all reviews"
  on public.reviews for select
  to authenticated
  using (true);

-- Authenticated users can approve/reject.
-- For a single-admin business this is sufficient; if you ever add more
-- staff accounts, tighten this to check auth.uid() against an `admins`
-- table instead of "any authenticated user".
create policy "Authenticated can update review status"
  on public.reviews for update
  to authenticated
  using (true)
  with check (true);

create index if not exists reviews_status_idx on public.reviews (status, created_at desc);


-- ---------------------------------------------------------------------------
-- vehicles — optional: migrate off lib/mock-data.ts onto real inventory.
-- The app falls back to mock data automatically when this table is unused;
-- wiring it up is a drop-in replacement inside lib/vehicles-store.ts.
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

create policy "Public can read vehicles"
  on public.vehicles for select
  to anon
  using (true);

create policy "Authenticated can manage vehicles"
  on public.vehicles for all
  to authenticated
  using (true)
  with check (true);

create index if not exists vehicles_status_idx on public.vehicles (status, is_featured);
