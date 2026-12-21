# Handover Proyek Zeevanna

## Info Proyek
- Repo: https://github.com/deskawps23/Zeevanna-Digital-Service
- Hosting: Firebase project `deskawps-70537`, site `deskawpsid`
- URL live: https://deskawpsid.web.app
- Stack: React + Vite + TypeScript + Tailwind CSS v4
- Database/Auth: Supabase
- Env lokal (.env, jangan commit):
  - VITE_SUPABASE_URL=https://czwatkliqgjzzyffmwsd.supabase.co
  - VITE_SUPABASE_ANON_KEY=sb_publishable_ZudJCe4wev2Em49w1Hdr4w_xchRPlgY

## Perintah Penting
1. Install: npm install --legacy-peer-deps --no-audit --no-fund
2. Build: npm run build
3. Deploy: npm_config_cache=/tmp/npm-cache npx firebase-tools deploy --only hosting

## Status Saat Ini
- Build & deploy sukses (27 files di dist).
- Tampilan lama masih aktif (HomePage, RuangSantai*, dll).
- Acuan UI baru: desain dari Google AI Studio (tema gelap marun, bottom nav Teras/Santai/Notif/Profil, kartu layanan, kalkulator estimasi, galeri).

## Tugas Berikutnya (Refactor UI)
1. Ekspor kode dari Google AI Studio (panel Code -> Download ZIP).
2. Salin komponen UI baru ke `src/`.
3. Hapus komponen tampilan lama yang sudah digantikan agar tidak tumpang tindih.
4. Pindahkan logika lama ke UI baru: Supabase auth & booking, peta Pandeglang + GPS, running text layanan, daftar layanan.
5. Build & deploy hanya dari `~/Zeevanna-Digital-Service`.
6. Verifikasi di Incognito + hard reload.

## Catatan Lingkungan
- Jangan deploy Firestore (--only hosting saja).
- Jangan commit .env.
- Folder lama ~/zeevanna-live diarsipkan setelah migrasi selesai.
- Jika npm install kena ERESOLVE, pakai --legacy-peer-deps.
