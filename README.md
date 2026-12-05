# FURNISHARE Website

A cloud-ready platform concept for renting furniture and commercial
equipment for F&B businesses, with consignment flows for asset owners.

## Project status

**Implemented & tested (local production build, Playwright + 23 unit tests):** responsive public site (home, Business Needs Selection, Sewa catalog with search/filter/sort, product detail, rental request with validation and **no payment**, Titip Barang form with photo validation, How It Works, Help), protected admin (access-code gate) with rental and asset workflows that enforce the payment gate and the inspection-before-agreement-before-pickup-before-listing order.

**Prepared but NOT verified:** Supabase persistence/storage (`supabase/migrations/0001_init.sql`, `src/lib/store/supabase.ts`) has not been run against a real project.

**Not implemented:** payment gateway, WhatsApp API, renter/owner accounts, product/category admin CRUD, settlements, real product photos (illustrations marked demo are used). All catalogue data is demo content.

### Run locally
```bash
npm install
cp .env.example .env.local   # set ADMIN_ACCESS_CODE and ADMIN_SESSION_SECRET to open /admin
npm run dev
npm test && npm run lint && npm run build
```
More: [docs/ASSUMPTIONS.md](./docs/ASSUMPTIONS.md).

## Official project title

**FURNISHARE: Layanan Penyewaan Furnitur dan Peralatan Terintegrasi
untuk Kebutuhan Ruang Bisnis F&B**

## Core concept

FURNISHARE connects F&B businesses that need to rent furniture/equipment
with owners who consign eligible unused assets for rental (**Titip
Sewa**) or sale (**Titip Jual**).

## Brand colors

-   Electric Orange: `#FF7900`
-   Obsidian Black: `#17191B`
-   Soft White: `#F1EEE7`

See [DESIGN_GUIDELINES.md](./DESIGN_GUIDELINES.md).

## Product categories

1.  Commercial Furniture
2.  Commercial Kitchen Equipment
3.  Beverage Equipment
4.  Display Equipment

## Main website areas

Homepage and Business Needs Selection; Sewa catalog; product detail;
rental request; Titip Barang; How It Works; protected admin area.

## Important business rules

1.  Business Needs Selection is an optional homepage route to
    recommendations.
2.  Sewa navigation opens the complete catalog directly.
3.  Both routes converge at Product Selection.
4.  Recommendations are not fixed packages.
5.  Initial rental request does not require payment.
6.  FURNISHARE confirms availability, pricing, and delivery details
    through WhatsApp follow-up.
7.  Payment occurs only after delivery, inspection, and renter approval.
8.  Asset submission is not final acceptance.
9.  Physical inspection and agreement are required before asset
    pickup/listing.
10. Do not invent deposits, cancellation fees, commission rates, damage
    charges, or other unapproved policies.

## Preferred stack

Next.js + TypeScript, Tailwind CSS, Supabase, GitHub, Vercel. Confirm
current compatibility. Keep secrets in environment variables. Never
expose service-role keys in client-side code.

## Cloud workflow

The intended workflow is cloud-based. Use cloud development and
deployment services. Local development is optional, not required. Do not
commit `.env` files or secrets.

Typical environment variable names: - `NEXT_PUBLIC_SUPABASE_URL` -
`NEXT_PUBLIC_SUPABASE_ANON_KEY` - `SUPABASE_SERVICE_ROLE_KEY`
(server-only) - WhatsApp provider credentials only if a provider is
selected and configured.

## Demo content

Clearly mark sample products, prices, availability, conditions, ratings,
testimonials, and transaction records as demo content until verified.

## Open business decisions before production

-   Rental prices, billing rules, and duration limits.
-   Deposit/security policy.
-   Delivery and pickup fees.
-   Inspection window and mismatch resolution.
-   Cancellation/refund rules.
-   Late-return and damage policy.
-   Titip Sewa revenue share and Titip Jual commission.
-   Settlement timing.
-   Storage, maintenance, and repair responsibilities.
-   Asset acceptance criteria.
-   Payment methods and verification workflow.

## Documentation

-   [CLAUDE.md](./CLAUDE.md)
-   [DESIGN_GUIDELINES.md](./DESIGN_GUIDELINES.md)
-   [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
-   [PROJECT_ROADMAP.md](./PROJECT_ROADMAP.md)

## Foto produk & font

**Foto:** taruh file di `public/images/products/<slug-produk>.jpg` (slug ada di `src/lib/catalog.ts`, mis. `mesin-espresso-2-group.jpg`) dan foto hero di `public/images/hero.jpg`, lalu jalankan `npm run photos`. Produk yang punya foto otomatis memakai foto; sisanya tetap memakai ilustrasi. Gunakan hanya foto yang Anda miliki atau berlisensi, rasio ±4:3, lebar ≥1200px. Selama bukan foto unit sebenarnya, badge tetap bertanda "Demo".

**Font:** Gotham adalah font komersial (Hoefler&Co) dan tidak disertakan. Situs memakai Montserrat (gratis, paling mirip) sebagai cadangan; jika Gotham terpasang di perangkat atau Anda menambahkan `@font-face` berlisensi di `globals.css`, Gotham otomatis dipakai lebih dulu.
