-- Vorantir Intelligence — Inquiries Table & RLS Policies
-- Run in Supabase SQL Editor or via Supabase CLI migrations

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null unique,
  full_name text not null,
  email text not null,
  organisation text not null,
  domain text not null,
  interest_area text not null,
  scope text not null default '',
  status text not null default 'new',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  landing_page text,
  referrer text,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_email_idx on public.inquiries (email);

alter table public.inquiries enable row level security;

-- Restrict direct public/client access; all writes occur server-side via service_role.
revoke all on table public.inquiries from anon, authenticated;
