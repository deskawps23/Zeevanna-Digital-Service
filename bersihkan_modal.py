import re

file_path = "src/components/PublicLanding.jsx"

try:
    with open(file_path, "r", encoding="utf-8") as file:
        content = file.read()

    # 1. Hapus teks "Gunakan Firebase Authentication..."
    content = re.sub(r'<p[^>]*>\s*Gunakan Firebase[^<]*</p>', '', content, flags=re.DOTALL | re.IGNORECASE)
    
    # 2. Hapus badge "AKUN ZEEVANNA" (menggunakan regex untuk menghapus div/span yang membungkusnya)
    content = re.sub(r'<[^>]*>\s*AKUN ZEEVANNA\s*</[^>]*>', '', content, flags=re.DOTALL | re.IGNORECASE)

    with open(file_path, "w", encoding="utf-8") as file:
        file.write(content)
        
    print("✅ [SUKSES] Teks pengganggu di Pop-up Login berhasil dihapus!")
    
except Exception as e:
    print(f"❌ [ERROR] Gagal: {e}")
