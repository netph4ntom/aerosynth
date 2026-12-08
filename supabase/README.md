# Setup Supabase Gratis untuk Galeri & Anggota Aerosynth

Ikuti langkah berikut agar halaman **Galeri** dan **Anggota** terhubung ke database & penyimpanan gratis Supabase (1 GB Storage + 500 MB Database di paket Free):

1. **Buat Project Supabase**
   - Masuk ke [supabase.com](https://supabase.com) dan buat project baru (gratis).
2. **Jalankan Skrip SQL**
   - Buka **SQL Editor** → **New query** di dashboard Supabase.
   - Salin seluruh isi [schema.sql](./schema.sql), tempel, lalu klik **Run**.
   - Skrip ini aman dijalankan ulang dan otomatis membuat / memigrasi tabel `gallery_photos` & `members` (termasuk kolom `bio`, `photos`, `socials`), bucket Storage `gallery` & `members`, serta aturan RLS (publik hanya baca, CRUD hanya admin yang login).
3. **Buat Akun Admin**
   - Buka **Authentication** → **Users** → **Add user** → **Create new user**.
   - Masukkan email & password admin, lalu centang **Auto Confirm User**.
   - (Opsional) Matikan **Enable Email Signups** di **Authentication → Providers → Email** agar tidak ada orang luar yang bisa mendaftar sendiri.
4. **Pasang Environment Variable**
   - Salin `.env.example` menjadi `.env.local` di root proyek:
     ```bash
     cp .env.example .env.local
     ```
   - Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dari **Project Settings → API** (atau **Data API / API Keys**) di dashboard Supabase.
   - Restart `npm run dev` (dan tambahkan variable yang sama di Vercel/Netlify saat deploy).
   - Catatan: Saat pertama kali terhubung ke Supabase, tabel `members` dan `gallery_photos` mulai dari kondisi kosong — silakan login sebagai admin di halaman **Anggota** / **Galeri** untuk mulai mengunggah data.
