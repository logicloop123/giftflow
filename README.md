# GiftFlow — Corporate Gifting, Simplified.

Prototype website and internal operations dashboard for GiftFlow, a B2B corporate gifting startup concept for India.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Lucide icons · Supabase (optional)

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the ADMIN_* values
npm run dev                  # http://localhost:3000
```

| Area | URL |
|---|---|
| Website | `/`, `/catalogue`, `/custom-gifting`, `/quote`, `/about`, `/contact` |
| Admin (not linked publicly) | `/admin` → redirects to `/admin/login` |

The admin credentials are whatever you set in `.env.local` (`ADMIN_DEMO_EMAIL`, `ADMIN_DEMO_PASSWORD`). Nothing is hard-coded.

## Data & demo mode

- **Product catalogue & marketing copy:** `src/data/catalog.ts`. Placeholder photos: `src/data/images.ts` (Unsplash IDs, so they're easy to swap).
- **Placeholder contact details:** `src/data/company.ts`.
- **Demo business data** (suppliers, customers, orders, quotations): `src/data/admin-demo.ts`. Everything in it is fictional.
- **Enquiries:** if `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set, the quote and contact forms insert into `public.enquiries` (run `supabase/schema.sql` first; anonymous visitors can insert only). Otherwise the site runs in **demonstration mode**: enquiries are kept in the browser's localStorage, and the confirmation screen says plainly that nothing was sent.
- Changes you make in the dashboard are saved in localStorage. Use **Reset demo data** in the sidebar to restore the originals.

## Admin security

- `src/proxy.ts` guards every `/admin/*` route, and the dashboard layout checks the session again on the server.
- Sessions are HMAC-signed, HTTP-only cookies (`src/lib/admin-auth.ts`) that expire after 8 hours.
- For production, replace the demo login with Supabase Auth and move dashboard data to the database.

## Structure

```
src/
  app/(site)/…           public pages (shared header/footer layout)
  app/admin/login        sign-in
  app/admin/(dashboard)/ overview, products, suppliers, customers, quotations, orders, finance
  app/api/admin/session  login / logout
  components/ui/         design system: 3D Button, form fields, badges, Reveal, TiltCard
  components/site/       hero, product card, 3D gift box, catalogue browser, forms
  components/admin/      shell, tables, charts, quotation builder
  data/                  all content and demo data (kept separate from the UI)
  lib/                   utils, enquiry submission, Supabase client, admin auth & store
```

## Design system

Warm off-white (`cream #f6f2ea`), deep forest green (`#1f3a2e`) and muted gold (`#b8955a`). Fraunces for display type, Manrope for body text. Tokens live in `src/app/globals.css`.

**3D interactions:** buttons are layered "keys" (shadow, edge and face) that lift on hover, sink on press, and show a sheen and a ripple. Cards tilt toward the cursor with a light glare. The Custom Gifting page has a draggable, pure-CSS 3D gift box that switches from a plain carton to a branded box. Users who set "reduce motion" get these effects turned off.
