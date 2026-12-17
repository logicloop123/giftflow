-- GiftFlow: enquiries table for the public quote & contact forms.
-- Run in the Supabase SQL editor, then set NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY.

create table if not exists public.enquiries (
  id              uuid primary key default gen_random_uuid(),
  reference       text not null unique,
  source          text not null check (source in ('quote-form', 'contact-form')),
  company         text not null,
  contact_person  text not null,
  email           text not null,
  phone           text,
  location        text,
  occasion        text,
  gift_type       text,
  units           integer check (units >= 0),
  budget_per_gift text,
  customisation   text,
  delivery_date   date,
  notes           text check (char_length(notes) <= 2000),
  product_ref     text,
  status          text not null default 'New',
  created_at      timestamptz not null default now()
);

alter table public.enquiries enable row level security;

-- Anonymous visitors may INSERT only. They can never read, update or delete.
create policy "public can submit enquiries"
  on public.enquiries for insert
  to anon
  with check (true);

-- Staff (authenticated Supabase users) can read and manage enquiries.
create policy "staff can read enquiries"
  on public.enquiries for select
  to authenticated
  using (true);

create policy "staff can update enquiries"
  on public.enquiries for update
  to authenticated
  using (true);
