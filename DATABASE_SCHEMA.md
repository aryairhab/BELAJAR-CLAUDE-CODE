# FURNISHARE --- Proposed Database Schema

## 1. Purpose and status

This is a proposed starting relational model for Supabase/PostgreSQL,
not a claim that a database has been deployed. Implement using
migrations and apply Row Level Security (RLS).

## 2. Core tables

### `profiles`

-   `id` UUID PK, references `auth.users.id`
-   `full_name` text
-   `email` text
-   `whatsapp_number` text
-   `created_at`, `updated_at` timestamptz

Consider a separate `user_roles` table if users may act as both renter
and owner. Admin privileges must never be self-assigned by public users.

### `user_roles` (recommended)

-   `id` UUID PK
-   `user_id` UUID references `profiles.id`
-   `role` text: `renter`, `owner`, `admin`
-   `created_at` timestamptz

### `business_types`

-   `id` UUID PK
-   `name` text: Coffee Shop, Bakery, Restaurant, F&B Tenant
-   `slug` text unique
-   `description` text
-   `is_active` boolean
-   `sort_order` integer

### `categories`

-   `id` UUID PK
-   `name` text
-   `slug` text unique
-   `description` text
-   `parent_id` UUID nullable references `categories.id`
-   `is_active` boolean
-   `sort_order` integer

Seed top-level categories: Commercial Furniture; Commercial Kitchen
Equipment; Beverage Equipment; Display Equipment.

### `products`

-   `id` UUID PK
-   `name`, `slug` text (slug unique)
-   `category_id` UUID references `categories.id`
-   `description` text
-   `brand`, `model` text nullable
-   `specifications` JSONB
-   `dimensions` JSONB nullable
-   `material` text nullable
-   `condition` text
-   `ownership_type` text: `company_owned`, `consigned`
-   `asset_id` UUID nullable references `assets.id`
-   `rental_price` numeric nullable
-   `rental_price_period` text nullable
-   `sale_price` numeric nullable
-   `availability_status` text: `draft`, `available`, `reserved`,
    `rented`, `inactive`
-   `is_demo` boolean default false
-   `published_at`, `created_at`, `updated_at` timestamptz

Do not publish until details, condition, pricing, and availability are
verified.

### `product_images`

-   `id` UUID PK
-   `product_id` UUID references `products.id`
-   `storage_path` text
-   `alt_text` text
-   `sort_order` integer

### `business_type_recommendations`

-   `id` UUID PK
-   `business_type_id` UUID references `business_types.id`
-   `category_id` UUID nullable references `categories.id`
-   `product_id` UUID nullable references `products.id`
-   `priority` integer

Recommendations are not fixed packages.

### `assets`

-   `id` UUID PK
-   `owner_user_id` UUID nullable references `profiles.id`
-   `asset_name` text
-   `category_id` UUID references `categories.id`
-   `brand`, `model` text nullable
-   `description` text
-   `condition_submitted` text
-   `quantity` integer
-   `estimated_value` numeric nullable
-   `preferred_service` text: `titip_sewa`, `titip_jual`
-   `verification_status` text: `submitted`, `preliminary_review`,
    `initially_approved`, `inspection_scheduled`, `needs_repair`,
    `rejected`, `approved`
-   `inspection_notes` text nullable
-   `owner_consent_for_repair` boolean nullable
-   `agreement_status` text: `not_started`, `pending`, `signed`, `ended`
-   `pickup_status` text: `not_scheduled`, `scheduled`, `collected`
-   `listing_status` text: `not_listed`, `draft`, `published`,
    `withdrawn`
-   `created_at`, `updated_at` timestamptz

### `asset_images`

-   `id` UUID PK
-   `asset_id` UUID references `assets.id`
-   `storage_path` text
-   `alt_text` text
-   `sort_order` integer

### `consignment_agreements`

-   `id` UUID PK
-   `asset_id` UUID references `assets.id`
-   `owner_user_id` UUID references `profiles.id`
-   `service_type` text: `titip_sewa`, `titip_jual`
-   `agreed_rental_price`, `agreed_sale_price` numeric nullable
-   `owner_share_rule` JSONB nullable
-   `maintenance_terms`, `storage_terms`, `pickup_return_terms` text
    nullable
-   `effective_from`, `effective_until` date nullable
-   `document_path` text nullable
-   `status` text: `draft`, `pending_signature`, `active`, `ended`
-   `created_at` timestamptz

Only store confirmed agreement terms; do not invent commission rates.

### `rental_requests`

-   `id` UUID PK
-   `request_code` text unique
-   `renter_user_id` UUID nullable references `profiles.id`
-   `customer_name`, `email`, `whatsapp_number` text
-   `business_type_id` UUID nullable references `business_types.id`
-   `delivery_address` text
-   `additional_notes` text nullable
-   `status` text: `submitted`, `under_review`,
    `awaiting_customer_confirmation`, `confirmed`, `preparing`,
    `dispatched`, `inspection_pending`, `approved_by_customer`,
    `payment_pending`, `paid`, `active`, `completed`, `cancelled`
-   `requested_start_date` date nullable
-   `created_at`, `updated_at` timestamptz

### `rental_request_items`

-   `id` UUID PK
-   `rental_request_id` UUID references `rental_requests.id`
-   `product_id` UUID references `products.id`
-   `quantity` integer
-   `rental_duration_value` integer
-   `rental_duration_unit` text
-   `confirmed_unit_price`, `confirmed_line_total` numeric nullable
-   `created_at` timestamptz

Prices remain unset until availability and quote are confirmed.

### `rental_transactions`

-   `id` UUID PK
-   `rental_request_id` UUID references `rental_requests.id`
-   `confirmed_total`, `delivery_fee`, `installation_fee` numeric
    nullable
-   `payment_status` text: `not_due`, `pending`, `verified`, `failed`,
    `refunded`
-   `payment_method`, `payment_reference` text nullable
-   `handover_at`, `rental_start_at`, `rental_end_at`,
    `return_scheduled_at`, `returned_at` timestamptz nullable
-   `return_condition_notes` text nullable
-   `created_at` timestamptz

**Payment gate:** initial request submission must not make payment due.
Payment becomes due only after delivery and customer
inspection/approval.

### `asset_inspections`

-   `id` UUID PK
-   `asset_id` UUID references `assets.id`
-   `inspector_user_id` UUID nullable references `profiles.id`
-   `inspection_type` text: `initial`, `pre_pickup`, `return`
-   `condition_result`, `functionality_result`, `completeness_result`,
    `notes` text
-   `inspected_at`, `created_at` timestamptz

### `owner_settlements`

-   `id` UUID PK
-   `owner_user_id` UUID references `profiles.id`
-   `asset_id` UUID references `assets.id`
-   `rental_transaction_id` UUID nullable references
    `rental_transactions.id`
-   `sale_transaction_id` UUID nullable
-   `gross_amount`, `owner_amount`, `platform_amount` numeric
-   `status` text: `pending`, `approved`, `paid`
-   `settled_at`, `created_at` timestamptz

Amounts must derive from approved agreements and completed transactions.

### `sale_transactions`

-   `id` UUID PK
-   `asset_id` UUID references `assets.id`
-   `buyer_name`, `buyer_contact` text nullable
-   `sale_price` numeric
-   `platform_commission`, `owner_amount` numeric nullable
-   `status` text: `pending`, `confirmed`, `completed`, `cancelled`
-   `sold_at`, `created_at` timestamptz

## 3. Relationships

-   Profiles have many owner assets and renter requests.
-   Categories have many products and assets.
-   Products have many product images.
-   Assets have many asset images, inspections, and agreements.
-   Rental requests have many request items and associated transaction
    records.
-   Rental/sale transactions can produce owner settlement records.

## 4. Supabase Storage buckets

Suggested buckets: - `product-images` - `owner-asset-submissions` -
`agreement-documents` - `inspection-evidence`

Keep owner submissions, agreements, and inspection evidence private.
Publish product images only after moderation. Restrict file types and
sizes.

## 5. Security and RLS

-   Public users read only published active products and public
    categories.
-   Owners access only their own submissions, agreements, and settlement
    records.
-   Renters access only their own rental requests and transactions.
-   Only authorized admins can review, approve, reject, publish, change
    prices, or update operational status.
-   Admin role assignment must use a trusted server-side process.
-   Never expose service-role keys to the client.
-   Validate input and uploads server-side.
-   Log sensitive admin status changes.

## 6. State transition rules

-   Asset: submitted → preliminary review → initial approval → physical
    inspection → approved / needs repair / rejected.
-   Asset cannot be listed before final inspection and agreement.
-   Rental: submitted → review/confirmation → delivery → inspection →
    customer approval → payment pending → paid → active → completed.
-   Renter cannot self-mark payment as verified.
-   Owner cannot self-approve an asset.

## 7. Open decisions --- do not invent

Rental prices and periods; duration limits; deposit;
cancellation/refund; inspection window; delivery/pickup fees; repair
cost allocation; revenue share/commission; settlement timing;
late-return/damage charges; guest checkout; payment provider and
verification.
