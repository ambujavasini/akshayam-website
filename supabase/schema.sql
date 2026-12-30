-- Akshayam Community Initiatives Website — Supabase Schema
-- Run this in Supabase SQL Editor (can be the same or a separate Supabase project)

-- 1. Site Members & Admins (Google Sign-In Allowlist)
create table if not exists site_members (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null unique,
  role text not null default 'member' check (role in ('admin', 'member')),
  created_at timestamptz not null default now()
);

-- 2. Sandwich Drives Log
create table if not exists sandwich_drives (
  id bigint generated always as identity primary key,
  drive_date date not null,
  sandwiches_count integer not null check (sandwiches_count > 0),
  partner_shelter text not null,
  notes text,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Private Member Event Photos
create table if not exists event_photos (
  id bigint generated always as identity primary key,
  storage_path text not null,
  caption text,
  drive_date date,
  created_at timestamptz not null default now()
);

-- 4. Private Storage Bucket for Member Event Photos
insert into storage.buckets (id, name, public)
values ('event-photos', 'event-photos', false)
on conflict (id) do nothing;
