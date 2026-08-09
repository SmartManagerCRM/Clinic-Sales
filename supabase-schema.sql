-- SmartManager Sales CRM — Supabase schema
-- Run this once in your Supabase project's SQL Editor (SQL Editor > New query > paste > Run)

create extension if not exists "pgcrypto";

-- ── Clinics ──────────────────────────────────────────────────────────────
create table if not exists clinics (
  id uuid primary key default gen_random_uuid(),
  clinic_name text not null,
  country text,
  city text,
  specialty text,
  num_doctors integer default 0,
  num_branches integer default 0,
  contact_person text,
  position text,
  email text,
  mobile text,
  whatsapp text,
  website text,
  current_software text,
  pain_points text,
  lead_score integer default 0,
  status text default 'New Lead',
  assigned_salesperson text,
  notes text,
  created_at timestamptz default now()
);

-- ── Partners ─────────────────────────────────────────────────────────────
create table if not exists partners (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  country text,
  category text,
  contact_person text,
  email text,
  mobile text,
  website text,
  status text default 'Prospective',
  notes text,
  created_at timestamptz default now()
);

-- ── Opportunities ────────────────────────────────────────────────────────
create table if not exists opportunities (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references clinics(id) on delete set null,
  expected_plan text,
  monthly_revenue numeric default 0,
  probability integer default 0,
  stage text default 'New Lead',
  expected_closing_date date,
  notes text,
  created_at timestamptz default now()
);

-- ── Activities ───────────────────────────────────────────────────────────
create table if not exists activities (
  id uuid primary key default gen_random_uuid(),
  type text,
  related_id uuid,
  related_type text,
  related_name text,
  activity_date date,
  next_followup date,
  status text default 'Pending',
  notes text,
  created_at timestamptz default now()
);

-- ── Row Level Security ──────────────────────────────────────────────────
-- Only signed-in users (any authenticated Supabase Auth account) can read or
-- write. Combined with disabling public sign-ups (see README.md step 3),
-- this means only staff accounts you create can access the data at all.
alter table clinics enable row level security;
alter table partners enable row level security;
alter table opportunities enable row level security;
alter table activities enable row level security;

create policy "Authenticated read/write on clinics" on clinics
  for all using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "Authenticated read/write on partners" on partners
  for all using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "Authenticated read/write on opportunities" on opportunities
  for all using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "Authenticated read/write on activities" on activities
  for all using (auth.uid() is not null) with check (auth.uid() is not null);

-- ── Realtime ─────────────────────────────────────────────────────────────
-- Lets every open browser tab see changes live as they happen.
alter publication supabase_realtime add table clinics;
alter publication supabase_realtime add table partners;
alter publication supabase_realtime add table opportunities;
alter publication supabase_realtime add table activities;
