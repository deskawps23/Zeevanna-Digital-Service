#!/usr/bin/env bash
set -u

echo "=== CEK OTOMATIS ZEEVANNA DIGITAL & SERVICE (V2) ==="

pass=0
warn=0

ok()   { echo "[OK]   $1"; pass=$((pass+1)); }
flag() { echo "[CEK!] $1"; warn=$((warn+1)); }

# 1. Cek komponen utama
for f in \
  "src/components/RoleRouter.jsx" \
  "src/components/RuangSantaiPlayer.jsx" \
  "src/components/RuangMitra.jsx" \
  "src/components/PortalLayananZeevanna.jsx"
do
  if [ -s "$f" ]; then
    ok "Komponen ada: $f"
  else
    flag "Komponen hilang atau kosong: $f"
  fi
done

# 2. Cek status huruf kecil "active" & cegah "Active" huruf kapital yang tidak sengaja
if grep -rn '"active"' src/ >/dev/null 2>&1; then
  ok "Status 'active' (huruf kecil) ditemukan di src/"
else
  flag "Status 'active' (huruf kecil) tidak ditemukan di src/"
fi

if grep -rn '"Active"' src/ >/dev/null 2>&1; then
  flag "Ditemukan status '\"Active\"' huruf kapital di src/ — pastikan tidak melanggar aturan huruf kecil 'active'"
else
  ok "Tidak ada status '\"Active\"' huruf kapital yang menyimpang di src/"
fi

# 3. Cek router peran utama di RoleRouter.jsx
if grep -q "isPartner" src/components/RoleRouter.jsx && grep -q "isAdmin" src/components/RoleRouter.jsx && grep -q "defaultCustomer" src/components/RoleRouter.jsx; then
  ok "Alur peran isPartner, isAdmin, dan defaultCustomer terdeteksi di RoleRouter.jsx"
else
  flag "Salah satu alur peran di RoleRouter.jsx hilang — periksa kembali"
fi

# 4. Cek potensi kebocoran teks 'bagi hasil' di komponen publik/pelanggan/mitra
if grep -rni "bagi hasil" src/components/PublicLanding.jsx src/components/CustomerDashboard.jsx src/components/RuangMitra.jsx 2>/dev/null | grep -v -i "tidak ditampilkan\|khusus super admin" >/dev/null 2>&1; then
  flag "Ada penyebutan 'bagi hasil' di komponen publik/pelanggan/mitra — cek apakah perlu disembunyikan"
else
  ok "Tidak ada eksposur 'bagi hasil' yang mencurigakan di komponen publik/pelanggan/mitra"
fi

# 5. Cek penanda Zona 1 Pandeglang, batas 2 km, koordinat/jarak & settlement
if grep -rni "zona 1\|pandeglang" src/ >/dev/null 2>&1; then
  ok "Penanda wilayah Zona 1 / Pandeglang ditemukan"
else
  flag "Penanda wilayah Zona 1 / Pandeglang tidak ditemukan"
fi

if grep -rni "2 km\|2km" src/ >/dev/null 2>&1; then
  ok "Penanda batas radius 2 km ditemukan"
else
  flag "Penanda batas radius 2 km tidak ditemukan di src/"
fi

if grep -rni "settlement" src/ >/dev/null 2>&1; then
  ok "Penanda 'settlement' ditemukan"
else
  flag "Penanda 'settlement' tidak ditemukan"
fi

# 6. Cek penanda footer deskawps
if grep -rni "deskawps" src/ >/dev/null 2>&1; then
  ok "Penanda atribusi/footer 'deskawps' ditemukan di src/"
else
  flag "Penanda atribusi/footer 'deskawps' tidak ditemukan di src/"
fi

# 7. Cek folder dist hasil build & kesegarannya dibanding src/
if [ -d "dist" ] && [ "$(ls -A dist 2>/dev/null)" ]; then
  ok "Folder dist/ siap untuk deploy ke deskawps-70537"
  if [ -n "$(find src -newer dist -print -quit 2>/dev/null)" ]; then
    flag "Ada berkas di src/ yang lebih baru dari dist/ — jalankan 'npm run build' sebelum deploy"
  else
    ok "Folder dist/ sudah selaras dengan perubahan terakhir di src/"
  fi
else
  flag "Folder dist/ belum ada atau kosong — jalankan 'npm run build' sebelum deploy"
fi

echo "----------------------------------------------"
echo "Ringkasan: $pass OK | $warn PERLU DICEK"
