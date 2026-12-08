import re
import shutil

file_path = "src/components/PublicLanding.jsx"
backup_path = "src/components/PublicLanding.jsx.mova_backup"

# Backup aman
shutil.copy(file_path, backup_path)

try:
    with open(file_path, "r", encoding="utf-8") as file:
        content = file.read()

    # 1. HAPUS TOMBOL "Daftar Pelanggan" DI HEADER (Sisakan 1 tombol Masuk)
    content = re.sub(r'<button[^>]*>\s*Daftar Pelanggan\s*</button>', '', content, flags=re.IGNORECASE | re.DOTALL)

    # 2. HAPUS BLOK HARGA DAN DETAIL LAYANAN
    # Kita cari blok yang mengandung teks "Rp 5.000" atau "Katalog Layanan" dan hapus div pembungkusnya
    # Menggunakan regex yang lebih agresif untuk menghapus div yang berisi harga
    content = re.sub(r'<div[^>]*>\s*<span[^>]*>Aktif.*?Rp 5\.000.*?</div>', '', content, flags=re.IGNORECASE | re.DOTALL)
    content = re.sub(r'<div[^>]*>\s*<span[^>]*>Pratinjau.*?Pratinjau tarif.*?</div>', '', content, flags=re.IGNORECASE | re.DOTALL)
    
    # Hapus judul "Katalog Layanan"
    content = re.sub(r'<div[^>]*>\s*<[^>]*>\s*KATALOG LAYANAN\s*</[^>]*>', '', content, flags=re.IGNORECASE | re.DOTALL)

    with open(file_path, "w", encoding="utf-8") as file:
        file.write(content)
        
    print("✅ [SUKSES] Blok harga dan teks norak berhasil dihapus permanen!")
    
except Exception as e:
    print(f"❌ [ERROR] Gagal: {e}")
