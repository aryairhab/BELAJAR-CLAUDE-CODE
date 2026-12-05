-- FURNISHARE — initial schema (proposed in DATABASE_SCHEMA.md, extended where noted).
-- STATUS: written but NOT yet applied to or tested against a real Supabase project.
-- Apply with the Supabase CLI (`supabase db push`) to a project you control, then review RLS.
-- Extensions to the proposed schema are marked "-- EXT".

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- identity
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  whatsapp_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('renter','owner','admin')),
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

-- Roles are assigned ONLY by trusted server-side code (service role). No insert/update policy exists.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin');
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------- catalogue
create table public.business_types (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  is_active boolean not null default true,
  sort_order integer not null default 0
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  parent_id uuid references public.categories(id),
  is_active boolean not null default true,
  sort_order integer not null default 0
);

create table public.assets (
  id uuid primary key default gen_random_uuid(),
  request_code text unique,                                  -- EXT: human reference
  owner_user_id uuid references public.profiles(id),
  owner_name text, owner_email text, owner_whatsapp text,    -- EXT: guest submissions (guest checkout is an open decision)
  asset_name text not null,
  category_id uuid references public.categories(id),
  brand text, model text,
  description text not null,
  condition_submitted text not null,
  quantity integer not null check (quantity > 0),
  estimated_value numeric check (estimated_value >= 0),
  preferred_service text not null check (preferred_service in ('titip_sewa','titip_jual')),
  verification_status text not null default 'submitted' check (verification_status in
    ('submitted','preliminary_review','initially_approved','inspection_scheduled','needs_repair','rejected','approved')),
  inspection_notes text,
  owner_consent_for_repair boolean,
  agreement_status text not null default 'not_started' check (agreement_status in ('not_started','pending','signed','ended')),
  pickup_status text not null default 'not_scheduled' check (pickup_status in ('not_scheduled','scheduled','collected')),
  listing_status text not null default 'not_listed' check (listing_status in ('not_listed','draft','published','withdrawn')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Hard guarantees of the owner journey:
  constraint agreement_requires_inspection check (agreement_status = 'not_started' or verification_status = 'approved'),
  constraint pickup_requires_agreement check (pickup_status = 'not_scheduled' or agreement_status in ('signed','ended')),
  constraint listing_requires_pickup check (listing_status = 'not_listed' or pickup_status = 'collected')
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category_id uuid references public.categories(id),
  description text,
  brand text, model text,
  specifications jsonb not null default '{}'::jsonb,
  dimensions jsonb,
  material text,
  condition text,
  ownership_type text not null check (ownership_type in ('company_owned','consigned')),
  asset_id uuid references public.assets(id),
  rental_price numeric, rental_price_period text,
  sale_price numeric,
  availability_status text not null default 'draft' check (availability_status in ('draft','available','reserved','rented','inactive')),
  is_demo boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null, alt_text text not null default '', sort_order integer not null default 0
);

create table public.business_type_recommendations (
  id uuid primary key default gen_random_uuid(),
  business_type_id uuid not null references public.business_types(id) on delete cascade,
  category_id uuid references public.categories(id),
  product_id uuid references public.products(id),
  priority integer not null default 0
);

create table public.asset_images (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id) on delete cascade,
  storage_path text not null, alt_text text not null default '', sort_order integer not null default 0
);

create table public.consignment_agreements (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  owner_user_id uuid references public.profiles(id),
  service_type text not null check (service_type in ('titip_sewa','titip_jual')),
  agreed_rental_price numeric, agreed_sale_price numeric,
  owner_share_rule jsonb,                       -- only confirmed terms; never invent commission rates
  maintenance_terms text, storage_terms text, pickup_return_terms text,
  effective_from date, effective_until date,
  document_path text,
  status text not null default 'draft' check (status in ('draft','pending_signature','active','ended')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- rentals
create table public.rental_requests (
  id uuid primary key default gen_random_uuid(),
  request_code text not null unique,
  renter_user_id uuid references public.profiles(id),
  customer_name text not null, email text not null, whatsapp_number text not null,
  business_type_id uuid references public.business_types(id),
  delivery_address text not null,
  additional_notes text,
  status text not null default 'submitted' check (status in
    ('submitted','under_review','awaiting_customer_confirmation','confirmed','preparing','dispatched',
     'inspection_pending','approved_by_customer','payment_pending','paid','active','completed','cancelled')),
  requested_start_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.rental_request_items (
  id uuid primary key default gen_random_uuid(),
  rental_request_id uuid not null references public.rental_requests(id) on delete cascade,
  product_id uuid references public.products(id),            -- null while the catalogue is still demo data
  product_slug text not null, product_name text not null,    -- EXT: snapshot so demo products can be requested
  quantity integer not null check (quantity > 0),
  rental_duration_value integer not null check (rental_duration_value > 0),
  rental_duration_unit text not null default 'month',
  confirmed_unit_price numeric, confirmed_line_total numeric,   -- stay NULL until quote confirmed
  created_at timestamptz not null default now()
);

create table public.rental_transactions (
  id uuid primary key default gen_random_uuid(),
  rental_request_id uuid not null references public.rental_requests(id),
  confirmed_total numeric, delivery_fee numeric, installation_fee numeric,
  payment_status text not null default 'not_due' check (payment_status in ('not_due','pending','verified','failed','refunded')),
  payment_method text, payment_reference text,
  handover_at timestamptz, rental_start_at timestamptz, rental_end_at timestamptz,
  return_scheduled_at timestamptz, returned_at timestamptz,
  return_condition_notes text,
  created_at timestamptz not null default now()
);

-- Payment gate: payment may only leave 'not_due' once the renter approved the delivered products.
create or replace function public.enforce_payment_gate() returns trigger
language plpgsql as $$
declare s text;
begin
  if new.payment_status <> 'not_due' then
    select status into s from public.rental_requests where id = new.rental_request_id;
    if s not in ('approved_by_customer','payment_pending','paid','active','completed') then
      raise exception 'Payment cannot be due before delivery inspection and customer approval (status: %)', s;
    end if;
  end if;
  return new;
end; $$;
create trigger rental_transactions_payment_gate before insert or update on public.rental_transactions
  for each row execute function public.enforce_payment_gate();

-- ---------------------------------------------------------------- consignment ops
create table public.asset_inspections (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  inspector_user_id uuid references public.profiles(id),
  inspection_type text not null check (inspection_type in ('initial','pre_pickup','return')),
  condition_result text, functionality_result text, completeness_result text, notes text,
  inspected_at timestamptz, created_at timestamptz not null default now()
);

create table public.sale_transactions (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets(id),
  buyer_name text, buyer_contact text,
  sale_price numeric not null,
  platform_commission numeric, owner_amount numeric,
  status text not null default 'pending' check (status in ('pending','confirmed','completed','cancelled')),
  sold_at timestamptz, created_at timestamptz not null default now()
);

create table public.owner_settlements (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.profiles(id),
  asset_id uuid not null references public.assets(id),
  rental_transaction_id uuid references public.rental_transactions(id),
  sale_transaction_id uuid references public.sale_transactions(id),
  gross_amount numeric not null, owner_amount numeric not null, platform_amount numeric not null,
  status text not null default 'pending' check (status in ('pending','approved','paid')),
  settled_at timestamptz, created_at timestamptz not null default now()
);

-- EXT: audit log of sensitive admin status changes.
create table public.status_changes (
  id uuid primary key default gen_random_uuid(),
  entity text not null check (entity in ('rental_request','asset')),
  entity_id uuid not null,
  action text not null,
  from_state jsonb, to_state jsonb,
  note text,
  actor text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- RLS
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.business_types enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.business_type_recommendations enable row level security;
alter table public.assets enable row level security;
alter table public.asset_images enable row level security;
alter table public.consignment_agreements enable row level security;
alter table public.rental_requests enable row level security;
alter table public.rental_request_items enable row level security;
alter table public.rental_transactions enable row level security;
alter table public.asset_inspections enable row level security;
alter table public.sale_transactions enable row level security;
alter table public.owner_settlements enable row level security;
alter table public.status_changes enable row level security;

-- Public reads: active categories/business types and PUBLISHED products only.
create policy "public read categories" on public.categories for select using (is_active);
create policy "public read business types" on public.business_types for select using (is_active);
create policy "public read published products" on public.products for select
  using (published_at is not null and availability_status in ('available','reserved','rented'));
create policy "public read images of published products" on public.product_images for select
  using (exists (select 1 from public.products p where p.id = product_id and p.published_at is not null));
create policy "public read recommendations" on public.business_type_recommendations for select using (true);

-- Own-row reads.
create policy "own profile" on public.profiles for select using (id = auth.uid());
create policy "own profile update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "own roles" on public.user_roles for select using (user_id = auth.uid());
create policy "renter own requests" on public.rental_requests for select using (renter_user_id = auth.uid());
create policy "renter own request items" on public.rental_request_items for select
  using (exists (select 1 from public.rental_requests r where r.id = rental_request_id and r.renter_user_id = auth.uid()));
create policy "renter own transactions" on public.rental_transactions for select
  using (exists (select 1 from public.rental_requests r where r.id = rental_request_id and r.renter_user_id = auth.uid()));
create policy "owner own assets" on public.assets for select using (owner_user_id = auth.uid());
create policy "owner own asset images" on public.asset_images for select
  using (exists (select 1 from public.assets a where a.id = asset_id and a.owner_user_id = auth.uid()));
create policy "owner own agreements" on public.consignment_agreements for select using (owner_user_id = auth.uid());
create policy "owner own settlements" on public.owner_settlements for select using (owner_user_id = auth.uid());

-- Admin: full access. There are deliberately NO insert/update policies for owners or renters on
-- assets, requests or transactions: an owner cannot self-approve; a renter cannot mark payment verified.
do $$
declare t text;
begin
  foreach t in array array['profiles','user_roles','business_types','categories','products','product_images',
    'business_type_recommendations','assets','asset_images','consignment_agreements','rental_requests',
    'rental_request_items','rental_transactions','asset_inspections','sale_transactions','owner_settlements','status_changes']
  loop
    execute format('create policy "admin all %1$s" on public.%1$I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Public form submissions (guest rental requests / asset registrations) are inserted by the Next.js
-- server using the service-role key AFTER server-side validation. Never expose that key to the browser.

-- ---------------------------------------------------------------- storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('product-images', 'product-images', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('owner-asset-submissions', 'owner-asset-submissions', false, 5242880, array['image/jpeg','image/png','image/webp']),
  ('agreement-documents', 'agreement-documents', false, 10485760, array['application/pdf']),
  ('inspection-evidence', 'inspection-evidence', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "admin manage private buckets" on storage.objects for all
  using (bucket_id in ('owner-asset-submissions','agreement-documents','inspection-evidence','product-images') and public.is_admin())
  with check (bucket_id in ('owner-asset-submissions','agreement-documents','inspection-evidence','product-images') and public.is_admin());
create policy "public read product images" on storage.objects for select using (bucket_id = 'product-images');

-- ---------------------------------------------------------------- seed (non-demo reference data)
insert into public.business_types (name, slug, description, sort_order) values
  ('Coffee Shop','coffee-shop','Bar kopi, area duduk, dan display kue.',1),
  ('Bakery','bakery','Produksi roti dan kue, plus etalase penjualan.',2),
  ('Restoran','restoran','Dapur layanan penuh dan area makan.',3),
  ('F&B Tenant','tenant-fnb','Gerai atau kios kompak di food court atau pusat perbelanjaan.',4)
on conflict (slug) do nothing;

insert into public.categories (name, slug, description, sort_order) values
  ('Furnitur Komersial','furnitur-komersial','Meja makan, kursi, sofa, bar stool, bar counter, furnitur outdoor, meja kasir.',1),
  ('Peralatan Dapur Komersial','peralatan-dapur-komersial','Kompor, fryer, oven, meja kerja stainless, sink, exhaust hood, chiller/freezer, dishwasher.',2),
  ('Peralatan Minuman','peralatan-minuman','Mesin espresso, grinder, blender, ice maker, juicer.',3),
  ('Peralatan Display','peralatan-display','Showcase kue, display pendingin, food warmer, rak roti.',4)
on conflict (slug) do nothing;
