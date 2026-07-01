create table if not exists waitlist_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text,
  email text not null,
  phone text,
  city text,
  profile text,
  source text,
  page text,
  user_agent text,
  metadata jsonb default '{}'::jsonb
);

create table if not exists partner_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  company_name text,
  sector text,
  contact_name text,
  email text not null,
  phone text,
  message text,
  source text,
  page text,
  user_agent text,
  metadata jsonb default '{}'::jsonb
);
