# Кралев Ауто — имиджов сайт

Дигитален шоурум за Кралев Ауто, изграден с Next.js 14 (App Router), TypeScript
и Tailwind CSS. Целият потребителски текст е на български; кодът, коментарите
и тази документация са на английски/смесено за по-лесна поддръжка от
разработчик.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site runs fully out of the box — vehicle
inventory is seeded mock data (`lib/mock-data.ts`) and the review/testimonial
system runs on a local in-memory store, so the entire moderation flow (submit
→ pending → admin approves → appears publicly) works without any external
setup.

**Admin panel:** go to `/admin/login`. Set `ADMIN_ACCESS_CODE` in `.env.local`
(copy from `.env.example`) — that's the password.

## Design system

The visual direction is documented as code in `tailwind.config.ts`:

- **Palette** — near-black charcoal surfaces (`#0B0B0D` / `#141416` /
  `#1D1D20`), warm off-white text (`#F2EFEA`), and a single brushed-gold
  accent (`#C9A463`) — a quiet nod to "Kralev" (king). One accent only; resist
  the urge to add a second color.
- **Type** — [Unbounded](https://fonts.google.com/specimen/Unbounded) (display,
  used sparingly: hero, section titles, logo wordmark, big numbers) paired
  with [Inter](https://fonts.google.com/specimen/Inter) (body, UI, forms).
  Both are self-hosted as variable fonts in `app/fonts/` via `next/font/local`
  — no runtime call to Google's CDN, which means faster loads and no visitor
  IPs sent to Google (relevant for GDPR on a Bulgarian site). Swap the `.ttf`
  files there if you ever want different weights or a different typeface.
- **Signature element** — the "horizon divider": a thin gold line that draws
  itself across the screen on scroll (`components/ui/HorizonDivider.tsx`),
  used between major homepage sections instead of plain whitespace. Vehicle
  specs and stat counters use a tabular-numeral "odometer" treatment
  (`tabularNums` in `lib/utils.ts`) to reinforce the instrument-cluster motif.
  Keep both rare — they lose their weight if overused.
- **Shape language** — minimal border-radius (3–8px) everywhere, not the
  bubbly `rounded-2xl` look of generic SaaS templates. Sharper corners read
  as more precise / automotive.

## Architecture

```
app/
  page.tsx                  Homepage (Hero, inventory teaser, gallery, social,
                             video gallery, testimonials + form, contact + map)
  inventory/page.tsx        Full inventory with filters
  inventory/[id]/page.tsx   Single vehicle detail
  admin/login/page.tsx      Admin password gate
  admin/reviews/page.tsx    Review moderation dashboard
  admin/vehicles/           Vehicle inventory management (list/new/edit)
  admin/videos/             Instagram/TikTok video embed management
  actions/                  Server Actions (reviews, vehicles, videos,
                             contact form, admin auth)
  robots.ts, sitemap.ts     SEO

components/
  home/        Homepage sections (incl. VideoGallery)
  inventory/   VehicleCard, FilterPanel, InventoryExplorer
  reviews/     ReviewForm (public), TestimonialCard
  admin/       AdminShell (shared header/nav), moderation + CRUD rows/forms
  layout/      Navbar, Footer, WhatsAppButton
  ui/          Button, Badge, SectionHeading, Reveal, HorizonDivider, ...

lib/
  site-config.ts        *** Single source of truth for all editable business
                         data: phone, WhatsApp, address, hours, social
                         handles, stats. Edit this file, not the components. ***
  types.ts               Vehicle / Review / VideoEmbed / VehicleFilters types
  mock-data.ts            Seed data for the in-memory fallback (see below)
  filter-vehicles.ts      Inventory filter/sort logic
  reviews-store.ts        Server-only data access for reviews
  vehicles-store.ts       Server-only data access for inventory
  videos-store.ts         Server-only data access for video embeds
  supabase/server.ts      Anon-key client — public reads, RLS-constrained
  supabase/admin.ts       Service-role client — admin writes only, bypasses
                           RLS, never reachable from the browser
  constants.ts, utils.ts, hooks/
```

### Admin panel

Three sections under `/admin`, all behind the same cookie gate
(`ADMIN_ACCESS_CODE`):

- **`/admin/reviews`** — approve/reject/restore testimonials (see the
  moderation pipeline below).
- **`/admin/vehicles`** — add, edit, change status (available/reserved/sold),
  and delete inventory. Photos are pasted as image URLs (one per line) rather
  than uploaded as files — host them anywhere (Supabase Storage, any CDN,
  even a free image host) and paste the links. A proper drag-and-drop upload
  widget is a natural next step if that becomes annoying.
- **`/admin/videos`** — paste a public Instagram or TikTok post URL and it
  shows up in the homepage video gallery, rendered via each platform's
  official embed widget (no API keys, no video hosting costs — this is
  intentionally the "embed the post" approach, not a video file uploader,
  since self-hosting video is expensive overkill for a small business site).

### Why writes use a service-role client, not the public one

`/admin` is protected by a simple cookie (see `middleware.ts` and
`app/actions/admin.ts`), not a real Supabase Auth session. That means admin
server actions don't carry Supabase's "authenticated" role, so a Row Level
Security policy scoped `to authenticated` would silently block them. Instead,
every admin write (`lib/supabase/admin.ts`) uses the **service-role key**,
which bypasses RLS entirely — safe here specifically because that client is
only ever called from code already sitting behind the cookie gate, and the
key never reaches the browser. Public-facing reads/inserts (browsing
inventory, reading approved reviews, submitting a new review) still go
through the anon key and are constrained by RLS as normal.

### The review moderation pipeline

This is enforced at the data layer, not just in the UI, so it can't
accidentally be bypassed:

1. The public form (`components/reviews/ReviewForm.tsx`) posts to
   `submitReviewAction` (`app/actions/reviews.ts`), which calls
   `createReview()` in `lib/reviews-store.ts`.
2. `createReview()` **never sends a `status` field**. The `reviews` table
   default (`'pending'`) is what decides the status — the client has no way
   to set it, even by tampering with the form.
3. The public homepage only ever calls `getApprovedReviews()`, which is
   hard-filtered to `status = 'approved'`.
4. `/admin/reviews` calls `getReviewsByStatus()` for all three states and
   lets you approve/reject via `moderateReviewAction`, the only function that
   can change `status` — and it runs through the service-role client above.

I verified this flow end to end (submit → confirmed pending → confirmed
invisible on the public site → approved → confirmed now visible) before
handing this off.

### Three data layers, one switch each

`reviews-store.ts`, `vehicles-store.ts`, and `videos-store.ts` all check for
`NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`:

- **Not set (default):** everything lives in an in-memory store (vehicles
  seeded from `lib/mock-data.ts`, a few sample reviews, no videos), so the
  whole site — including all three admin panels — is fully usable for local
  dev/demos with zero setup. **This resets whenever the server restarts**,
  which on a serverless host like Netlify means *on every request* — fine
  for local `npm run dev`, not for production. See the Supabase section
  below before relying on the live site for real admin edits.
- **Set:** everything transparently goes through Supabase + Postgres
  instead, respecting the Row Level Security policies in
  `supabase/schema.sql`. No component code needs to change.

### Going to production with Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open the SQL editor and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Project
     Settings → API)
   - `SUPABASE_SERVICE_ROLE_KEY` (same page — keep this one secret, never
     commit it or put it in a `NEXT_PUBLIC_*` variable)
4. Set the same three variables (plus `ADMIN_ACCESS_CODE`) in your hosting
   provider's environment variable settings, not just locally.
5. (Optional, multi-staff) Replace the simple cookie gate
   (`app/actions/admin.ts`, `middleware.ts`) with real Supabase Auth — create
   an admin user in the Supabase dashboard, swap `adminLogin` for
   `supabase.auth.signInWithPassword`, and switch the admin writes from the
   service-role client back to the regular client with `to authenticated`
   RLS policies. The admin UI itself doesn't need to change.

### Images

Vehicle and video URLs are admin-pasted, so `next.config.mjs` allows any
`https` host by default (safe because only the cookie-gated admin panel can
set these). Host real photography wherever's convenient — Supabase Storage,
any CDN, or even a free image host — and paste the links into
`/admin/vehicles`.

### Brand assets

Drop the real logo, favicon, and a 1200×630 social preview image into
`public/` (see `public/README.md`), then swap the `KRALEV.AUTO` text
wordmark in `components/layout/Navbar.tsx` and `Footer.tsx` for an
`<Image src="/logo.svg" ... />`.

## Deployment

This is a standard Next.js app — it deploys cleanly to Vercel or Netlify
(requires `netlify.toml` with the `@netlify/plugin-nextjs` plugin, already
included, so Server Actions and Middleware run as real functions rather than
a static-only drop deploy). Remember to set the environment variables above
in your hosting provider's dashboard, not just locally.

## Verified before handoff

- `npm run build` — compiles cleanly, all 13 routes generate, no type or
  lint errors.
- Admin login → cookie issued → `/admin/*` accessible; without the cookie,
  `/admin/*` redirects to `/admin/login` (tested via `middleware.ts`).
- Review pipeline tested end-to-end at the data layer: a newly submitted
  review is `pending` and absent from `getApprovedReviews()`; after
  `updateReviewStatus(id, 'approved')` it appears.
- Vehicle CRUD tested end-to-end at the data layer: create → appears in
  `getVehicles()` with correct fields → status update reflected on refetch →
  delete removes it cleanly.
- Video embed CRUD tested the same way: create → appears in `getVideos()` →
  delete removes it.

What I did *not* set up for you, on purpose, since they need real
credentials/content only you have: an actual Supabase project, real vehicle
photography, the official logo file, and confirmation of the phone/social
handles in `lib/site-config.ts` (currently pulled from public listings —
please double-check before relying on them).
