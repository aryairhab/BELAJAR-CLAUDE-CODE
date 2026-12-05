# FURNISHARE --- Project Context for Claude Code

## Project identity

**Official title:** FURNISHARE: Layanan Penyewaan Furnitur dan Peralatan
Terintegrasi untuk Kebutuhan Ruang Bisnis F&B.

FURNISHARE is a two-sided digital marketplace for: - **Renters:** F&B
businesses renting furniture and commercial equipment. - **Asset
owners:** Individuals or businesses consigning eligible unused assets
for rental (**Titip Sewa**) or sale (**Titip Jual**). -
**Administrators:** FURNISHARE staff managing products, verification,
orders, and operations.

Do not reposition FURNISHARE as only a second-hand marketplace or
generic e-commerce store. Its primary concept is integrated rental for
F&B spaces, supported by consignment rental and sale.

## Locked brand identity

-   Electric Orange `#FF7900`: primary accent, CTA, active states.
-   Obsidian Black `#17191B`: primary dark text and dark surfaces.
-   Soft White `#F1EEE7`: primary light background.

Visual direction: premium, modern, minimalist, professional,
contemporary, bold but restrained. Use strong hierarchy, whitespace,
consistent grids, quality product imagery, subtle motion, and accessible
contrast. Avoid generic templates, excessive gradients, and decorative
clutter.

## Product categories

1.  Commercial Furniture: dining tables, chairs, sofas, bar stools, bar
    counters, outdoor furniture, cashier counters.
2.  Commercial Kitchen Equipment: stoves, fryers, ovens, stainless
    worktables, sinks, exhaust hoods, chillers/freezers, dishwashers.
3.  Beverage Equipment: espresso machines, grinders, blenders, ice
    makers, juicers, milk-tea machines.
4.  Display Equipment: cake showcases, refrigerated displays, food
    warmers, bread display racks, beverage display refrigerators.

Demo products, prices, availability, conditions, reviews, and images
must be clearly identified as demo content until verified.

## Website structure

Required areas: Homepage, Sewa catalog, product detail, rental request,
Business Needs Selection, Titip Aset, How It Works, contact/help, and
protected admin area.

Homepage **Business Needs Selection** offers Coffee Shop, Bakery,
Restaurant, and F&B Tenant. Choosing a business type leads to
recommended/filtered catalog results. The main navigation **Sewa** opens
the full catalog directly. Both routes converge at Product Selection.
Recommendations are not fixed packages; renters can freely add, remove,
or select products outside recommendations.

## Renter journey --- authoritative

1.  Website Access.
2.  Business Needs Selection (optional homepage discovery).
3.  Product Selection (via recommendations or direct Sewa catalog).
4.  Rental Duration (examples 1, 3, 6, 12 months; illustrative until
    policy confirmed).
5.  Order Submission (customer details, products, quantities, duration,
    delivery address, notes).
6.  Order Confirmation (FURNISHARE checks availability and contacts
    renter via WhatsApp to confirm specs, quantities, duration, price,
    delivery/installation fees, and schedule).
7.  Product Delivery.
8.  Product Inspection & Approval (condition, specs, completeness,
    dimensions, functionality).
9.  Rental Payment --- only after delivery inspection and approval.
10. Handover & Rental Activation.
11. Rental Completion --- extension or return, pickup, and condition
    inspection.

**Critical:** no payment at initial order submission. Do not claim a
payment gateway is integrated unless configured and tested.

## Asset Owner journey --- authoritative

1.  Asset Registration through website with photos and information.
2.  Preliminary Verification of submitted details/photos.
3.  Initial Approval; if criteria are met, contact owner through
    WhatsApp.
4.  Final physical inspection of condition, function, completeness,
    suitability:
    -   Suitable: proceed to agreement.
    -   Needs repair: discuss and obtain owner consent.
    -   Unsuitable: reject.
5.  Asset Agreement for Titip Sewa or Titip Jual, pricing, revenue
    share/commission, maintenance, storage, pickup, and return/sale
    terms.
6.  Asset Pickup only after inspection and agreement.
7.  Asset Preparation.
8.  Product Listing in catalog.
9.  Transaction & Owner Settlement according to agreement.

Preliminary approval is not final acceptance. Never collect or list an
asset before inspection and agreement.

## Interior Design relevance

Recommendations may consider space dimensions, capacity, layout,
circulation, ergonomics, user activities, kitchen planning, workflow,
material, durability, and suitability for commercial use. Do not claim
professional interior design services unless explicitly scoped.

## Communication and revenue

WhatsApp supports human follow-up, verification, inspection
coordination, order confirmation, and delivery coordination. The website
remains the primary channel for catalog browsing, rental requests, and
asset submissions. Do not claim WhatsApp API automation unless
configured.

Potential revenue: rental income from company-owned assets; rental share
from consigned assets; sales commission; optional installation,
maintenance, repair, delivery, and pickup fees. Distinguish cost
recovery from margin and gross revenue from profit.

Commercial rules are not finalized: deposits, cancellation, damage
charges, commission rates, inspection windows, payment deadlines,
delivery charges, repair allocation, and settlement timing. Do not
invent these values. Keep configurable and ask before production
activation.

## Preferred cloud-ready stack

Next.js + TypeScript, Tailwind CSS, reusable accessible components,
Supabase (database/auth/storage), GitHub (source control), Vercel
(deployment). Confirm current compatibility. Keep secrets in environment
variables; never expose service-role keys in browser code. Use
server-side authorization and RLS.

## Development rules

-   Read all project docs before major implementation.
-   Build in phases: polished responsive frontend first, backend and
    admin workflows next.
-   Implement validation, loading, empty, success, and error states.
-   Every visible control must work or be clearly marked unavailable.
-   Never fabricate inventory, reviews, testimonials, partner logos, or
    operational claims.
-   Label demo data clearly.
-   Test both Owner and Renter journeys, including mismatch and
    rejection paths.
-   Record assumptions and unresolved business decisions; update docs
    when implementation changes.

---

## Implementation notes (added during build)

**Stack in repo:** Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + TypeScript, zod validation, Supabase client (server only), vitest. Read `node_modules/next/dist/docs/` before using unfamiliar Next 16 APIs (e.g. `params`/`searchParams` are Promises).

**Language:** Indonesian UI (assumption, see `docs/ASSUMPTIONS.md`).

**Layout of `src/`:**
- `app/` routes: `/`, `/sewa`, `/sewa/[slug]`, `/permintaan-sewa`, `/permintaan-sewa/berhasil`, `/titip-barang`, `/cara-kerja`, `/bantuan`, `/admin/*` (protected), `/api/rental-requests`, `/api/asset-submissions`.
- `lib/catalog.ts` demo catalogue (all `isDemo: true`), business-type recommendations. `lib/catalog-filter.ts` pure filter/sort. `lib/validation.ts` shared zod schemas (client + server). `lib/workflow.ts` rental/asset state machines (enforces payment gate and owner-journey order; covered by `tests/`).
- `lib/store/` persistence: `supabase.ts` (unverified against a live project), `local.ts` (dev/demo file `.data/` or memory). `index.ts` picks Supabase only if env is set.
- `lib/admin-auth.ts` interim admin gate (access code → signed HttpOnly cookie). Replace with Supabase Auth + `user_roles` for production.
- `components/RentalListProvider.tsx` the renter's "Daftar Sewa" (localStorage).
- Design tokens live in `app/globals.css` (`@theme`). Orange text on light surfaces must use `text-orange-ink`; buttons use obsidian text on orange.

**Commands:** `npm run dev | build | lint | typecheck | test`.

**Not implemented / do not claim:** payment gateway, WhatsApp API, live Supabase, product/category admin CRUD, renter/owner login, settlements, delivery/inspection/payment records beyond status changes. Product images are line-art illustrations labelled demo, not photos.
