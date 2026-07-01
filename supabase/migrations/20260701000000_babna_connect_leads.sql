-- Babna Connect landing lead capture schema
-- Run this in Supabase SQL Editor before enabling Vercel environment variables.

create extension if not exists pgcrypto;

create table if not exists public.waitlist_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text,
  email text not null,
  phone text,
  city text,
  profile text,
  source text default 'babna-connect-landing',
  page text,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  constraint waitlist_leads_email_format check (position('@' in email) > 1)
);

create table if not exists public.partner_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  company_name text not null,
  sector text,
  contact_name text,
  email text not null,
  phone text,
  message text,
  status text not null default 'new',
  source text default 'babna-connect-landing',
  page text,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  constraint partner_requests_email_format check (position('@' in email) > 1)
);

create index if not exists waitlist_leads_created_at_idx on public.waitlist_leads (created_at desc);
create index if not exists waitlist_leads_email_idx on public.waitlist_leads (email);
create index if not exists partner_requests_created_at_idx on public.partner_requests (created_at desc);
create index if not exists partner_requests_email_idx on public.partner_requests (email);
create index if not exists partner_requests_status_idx on public.partner_requests (status);

alter table public.waitlist_leads enable row level security;
alter table public.partner_requests enable row level security;

-- Public landing visitors can create leads only.
-- No public read/update/delete policy is created.
drop policy if exists "Public can insert waitlist leads" on public.waitlist_leads;
create policy "Public can insert waitlist leads"
  on public.waitlist_leads
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Public can insert partner requests" on public.partner_requests;
create policy "Public can insert partner requests"
  on public.partner_requests
  for insert
  to anon, authenticated
  with check (true);

-- Optional admin read policy, activated only if you later create an admin role strategy.
-- Keep dashboards/server panels on authenticated service-side access, never with the anon key.
