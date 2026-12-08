import os
import re

def clean_jsx_files():
    target_dir = "src"
    found = False
    
    print("Mencari teks yang mengganggu di folder src...")
    
    for root, dirs, files in os.walk(target_dir):
        for file in files:
            if file.endswith(".jsx"):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, "r", encoding="utf-8") as f:
                        content = f.read()

                    modified = False
                    
                    # 1. Hapus teks Firebase Authentication
                    if "Gunakan Firebase Authentication" in content:
                        # Menghapus elemen HTML yang berisi teks tersebut
                        content = re.sub(r'<[^>]*>\s*Gunakan Firebase[^<]*</[^>]*>', '', content, flags=re.DOTALL)
                        modified = True
                        
                    # 2. Hapus badge AKUN ZEEVANNA
                    if "AKUN ZEEVANNA" in content:
                        content = re.sub(r'<[^>]*>\s*AKUN ZEEVANNA\s*</[^>]*>', '', content, flags=re.IGNORECASE | re.DOTALL)
                        modified = True

                    if modified:
                        with open(file_path, "w", encoding="utf-8") as f:
                            f.write(content)
                        print(f"✅ [SUKSES] Teks dibersihkan di: {file_path}")
                        found = True
                except Exception as e:
                    pass

    if not found:
        print("❌ Teks tidak ditemukan. Mungkin teksnya sedikit berbeda.")

if __name__ == "__main__":
    clean_jsx_files()
    print("Selesai!")
