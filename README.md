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
  page.tsx                 Homepage (Hero, inventory teaser, gallery, social,
                            testimonials + form, contact + map)
  inventory/page.tsx        Full inventory with filters
  inventory/[id]/page.tsx   Single vehicle detail (statically generated)
  admin/login/page.tsx      Admin password gate
  admin/reviews/page.tsx    Review moderation dashboard
  actions/                  Server Actions (reviews, contact form, admin auth)
  robots.ts, sitemap.ts     SEO

components/
  home/        Homepage sections
  inventory/   VehicleCard, FilterPanel, InventoryExplorer
  reviews/     ReviewForm (public), TestimonialCard
  admin/       ReviewModerationPanel, ReviewRow
  layout/      Navbar, Footer, WhatsAppButton
  ui/          Button, Badge, SectionHeading, Reveal, HorizonDivider, ...

lib/
  site-config.ts      *** Single source of truth for all editable business
                       data: phone, WhatsApp, address, hours, social handles,
                       stats. Edit this file, not the components. ***
  types.ts             Vehicle / Review / VehicleFilters types
  mock-data.ts         Placeholder inventory + gallery images
  filter-vehicles.ts   Inventory filter/sort logic
  reviews-store.ts     Server-only data access for reviews (see below)
  supabase/            Browser + server Supabase client factories
  constants.ts, utils.ts, hooks/
```

### The review moderation pipeline (the most important feature)

This is enforced at the data layer, not just in the UI, so it can't
accidentally be bypassed:

1. The public form (`components/reviews/ReviewForm.tsx`) posts to
   `submitReviewAction` (`app/actions/reviews.ts`), which calls
   `createReview()` in `lib/reviews-store.ts`.
2. `createReview()` **never sends a `status` field** to the database. The
   `reviews` table default (`'pending'`) is what decides the status — the
   client has no way to set it, even by tampering with the form.
3. The public homepage only ever calls `getApprovedReviews()`, which is
   hard-filtered to `status = 'approved'`.
4. `/admin/reviews` calls `getReviewsByStatus()` for all three states and
   lets you approve/reject via `moderateReviewAction`, which is the only
   function that can change `status` — and in the Supabase version, that
   call only succeeds for an authenticated session per the RLS policy in
   `supabase/schema.sql`.

I verified this flow end to end (submit → confirmed pending → confirmed
invisible on the public site → approved → confirmed now visible) before
handing this off.

### Two data layers, one switch

`lib/reviews-store.ts` and the Supabase clients check for
`NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`:

- **Not set (default):** reviews live in an in-memory array, seeded with a
  few realistic examples so the site and the admin dashboard are fully
  functional immediately, with zero setup. This resets on server restart —
  it's for development/demos only.
- **Set:** everything transparently goes through Supabase + Postgres instead,
  respecting the Row Level Security policies below. No component code needs
  to change.

Vehicles currently only come from `lib/mock-data.ts`. A `vehicles` table and
matching RLS policies are already defined in `supabase/schema.sql` for when
your brother has real stock and photography ready — wiring it up is the same
pattern as the reviews store.

### Going to production with Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open the SQL editor and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and fill in your project's URL and
   anon key (Project Settings → API).
4. For the admin dashboard, replace the simple cookie gate
   (`app/actions/admin.ts`, `middleware.ts`) with real Supabase Auth —
   create an admin user in the Supabase dashboard and swap the `adminLogin`
   action for `supabase.auth.signInWithPassword`. The moderation UI itself
   doesn't need to change; it's already reading through `reviews-store.ts`.

### Images

`Vehicle.images` currently points at Unsplash placeholders so the showroom
looks fully populated. Replace these with real photography — either host
files in Supabase Storage and add that domain to `remotePatterns` in
`next.config.mjs`, or any other CDN.

### Brand assets

Drop the real logo, favicon, and a 1200×630 social preview image into
`public/` (see `public/README.md`), then swap the `KRALEV.AUTO` text
wordmark in `components/layout/Navbar.tsx` and `Footer.tsx` for an
`<Image src="/logo.svg" ... />`.

## Deployment

This is a standard Next.js app — it deploys cleanly to Vercel or Netlify.
Remember to set the same environment variables (`NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `ADMIN_ACCESS_CODE`) in your hosting
provider's dashboard.

## Verified before handoff

- `npm run build` — compiles cleanly, all 18 routes generate (static +
  dynamic), no type or lint errors.
- Admin login → cookie issued → `/admin/reviews` accessible; without the
  cookie, `/admin/*` redirects to `/admin/login` (tested via `middleware.ts`).
- Review pipeline tested end-to-end at the data layer: a newly submitted
  review is `pending` and absent from `getApprovedReviews()`; after
  `updateReviewStatus(id, 'approved')` it appears.

What I did *not* set up for you, on purpose, since they need real
credentials/content only you have: an actual Supabase project, real vehicle
photography, the official logo file, and real phone/social handles in
`lib/site-config.ts` (currently realistic-looking placeholders).
