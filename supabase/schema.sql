-- ============================================================================
-- Skema Database & Storage Aerosynth — Galeri & Anggota (Supabase)
-- Jalankan seluruh skrip ini di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Tabel metadata foto galeri
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  storage_path text not null,
  created_at timestamptz not null default now()
);

alter table public.gallery_photos enable row level security;

drop policy if exists "Public can view gallery photos" on public.gallery_photos;
create policy "Public can view gallery photos"
  on public.gallery_photos
  for select
  using (true);

drop policy if exists "Authenticated admin can insert gallery photos" on public.gallery_photos;
create policy "Authenticated admin can insert gallery photos"
  on public.gallery_photos
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update gallery photos" on public.gallery_photos;
create policy "Authenticated admin can update gallery photos"
  on public.gallery_photos
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete gallery photos" on public.gallery_photos;
create policy "Authenticated admin can delete gallery photos"
  on public.gallery_photos
  for delete
  to authenticated
  using (true);

-- 2. Tabel data anggota kelas (nama, bio, multi-foto, & sosmed opsional)
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  photo_url text,
  storage_path text,
  bio text,
  photos jsonb not null default '[]'::jsonb,
  socials jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Migrasi aman bila tabel members sudah dibuat sebelumnya
alter table public.members
  add column if not exists bio text,
  add column if not exists photos jsonb not null default '[]'::jsonb,
  add column if not exists socials jsonb not null default '{}'::jsonb;

alter table public.members enable row level security;

drop policy if exists "Public can view members" on public.members;
create policy "Public can view members"
  on public.members
  for select
  using (true);

drop policy if exists "Authenticated admin can insert members" on public.members;
create policy "Authenticated admin can insert members"
  on public.members
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update members" on public.members;
create policy "Authenticated admin can update members"
  on public.members
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete members" on public.members;
create policy "Authenticated admin can delete members"
  on public.members
  for delete
  to authenticated
  using (true);

-- 3. Bucket Storage publik untuk galeri & anggota (maks 5 MB, JPEG/PNG/WebP)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'gallery',
    'gallery',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp']
  ),
  (
    'members',
    'members',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp']
  )
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Kebijakan Storage bucket gallery
drop policy if exists "Public can read gallery bucket" on storage.objects;
create policy "Public can read gallery bucket"
  on storage.objects
  for select
  using (bucket_id = 'gallery');

drop policy if exists "Authenticated admin can upload to gallery bucket" on storage.objects;
create policy "Authenticated admin can upload to gallery bucket"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'gallery');

drop policy if exists "Authenticated admin can update gallery bucket" on storage.objects;
create policy "Authenticated admin can update gallery bucket"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'gallery')
  with check (bucket_id = 'gallery');

drop policy if exists "Authenticated admin can delete from gallery bucket" on storage.objects;
create policy "Authenticated admin can delete from gallery bucket"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'gallery');

-- Kebijakan Storage bucket members
drop policy if exists "Public can read members bucket" on storage.objects;
create policy "Public can read members bucket"
  on storage.objects
  for select
  using (bucket_id = 'members');

drop policy if exists "Authenticated admin can upload to members bucket" on storage.objects;
create policy "Authenticated admin can upload to members bucket"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'members');

drop policy if exists "Authenticated admin can update members bucket" on storage.objects;
create policy "Authenticated admin can update members bucket"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'members')
  with check (bucket_id = 'members');

drop policy if exists "Authenticated admin can delete from members bucket" on storage.objects;
create policy "Authenticated admin can delete from members bucket"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'members');
