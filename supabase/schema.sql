-- Skema Tabel Terpisah Zeevanna Digital & Service (terpisah dari ASAS Group)
-- Jalankan di Supabase SQL Editor untuk mengaktifkan seluruh tabel dan kebijakan RLS.

-- 1. Profil & Peran Akun (terhubung ke auth.users)
create table if not exists public.zeevanna_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role text not null default 'pelanggan'
    check (role in ('pelanggan', 'mitra', 'penyedia', 'super_admin', 'cfo')),
  created_at timestamptz not null default now()
);

alter table public.zeevanna_profiles enable row level security;

create policy "Pengguna membaca profil sendiri"
  on public.zeevanna_profiles
  for select
  using (auth.uid() = user_id);

-- Hanya izinkan pendaftaran mandiri untuk peran publik (bukan super_admin/cfo)
create policy "Pendaftaran mandiri peran publik"
  on public.zeevanna_profiles
  for insert
  with check (
    auth.uid() = user_id
    and role in ('pelanggan', 'mitra', 'penyedia')
  );

-- 2. Pemesanan & Kode Booking Pelanggan
create table if not exists public.zeevanna_bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text not null unique,
  customer_name text not null,
  whatsapp text not null,
  address_or_route text not null,
  service_category text not null check (service_category in ('zeevanna_jek', 'setrika_uap')),
  zone_area text not null default 'Pilot Zona 1 Kab. Pandeglang',
  distance_km numeric(6,2) not null default 0,
  estimated_total numeric(12,0) not null check (estimated_total >= 0),
  settlement_type text not null default 'harian',
  status text not null default 'active',
  created_at timestamptz not null default now()
);

alter table public.zeevanna_bookings enable row level security;

create policy "Pelanggan dapat mengirim booking baru"
  on public.zeevanna_bookings
  for insert
  to anon, authenticated
  with check (true);

create policy "Peran internal membaca seluruh booking"
  on public.zeevanna_bookings
  for select
  to authenticated
  using (
    exists (
      select 1 from public.zeevanna_profiles p
      where p.user_id = auth.uid()
        and p.role in ('mitra', 'penyedia', 'super_admin', 'cfo')
    )
  );

-- 3. Minat Layanan Lanjutan dari Ruang Santai
create table if not exists public.zeevanna_service_interests (
  id uuid primary key default gen_random_uuid(),
  interest_key text not null,
  service_label text not null,
  note text,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.zeevanna_service_interests enable row level security;

create policy "Pengunjung dapat mengirim minat layanan"
  on public.zeevanna_service_interests
  for insert
  to anon, authenticated
  with check (true);

create policy "Pengelola & eksekutif membaca minat layanan"
  on public.zeevanna_service_interests
  for select
  to authenticated
  using (
    exists (
      select 1 from public.zeevanna_profiles p
      where p.user_id = auth.uid()
        and p.role in ('penyedia', 'super_admin', 'cfo')
    )
  );

-- 4. Persentase Bagi Hasil — HANYA SUPER_ADMIN & CFO
-- Jangan pernah beri akses SELECT ke anon, pelanggan, mitra, maupun penyedia.
create table if not exists public.zeevanna_revenue_shares (
  id uuid primary key default gen_random_uuid(),
  service_category text not null,
  allocation_label text not null,
  share_percent numeric(5,2) not null check (share_percent >= 0 and share_percent <= 100),
  settlement_cycle text not null default 'harian',
  notes text,
  updated_at timestamptz not null default now()
);

alter table public.zeevanna_revenue_shares enable row level security;

create policy "Hanya super_admin dan cfo yang dapat mengakses bagi hasil"
  on public.zeevanna_revenue_shares
  for select
  to authenticated
  using (
    exists (
      select 1 from public.zeevanna_profiles p
      where p.user_id = auth.uid()
        and p.role in ('super_admin', 'cfo')
    )
  );

create policy "Hanya super_admin yang dapat mengubah bagi hasil"
  on public.zeevanna_revenue_shares
  for all
  to authenticated
  using (
    exists (
      select 1 from public.zeevanna_profiles p
      where p.user_id = auth.uid()
        and p.role = 'super_admin'
    )
  )
  with check (
    exists (
      select 1 from public.zeevanna_profiles p
      where p.user_id = auth.uid()
        and p.role = 'super_admin'
    )
  );
