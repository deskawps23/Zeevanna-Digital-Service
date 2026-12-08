import os
import re

base_dir = "src" 

def clean_login_text():
    # Sesuaikan path ini dengan lokasi file login Anda yang sebenarnya
    file_path = os.path.join(base_dir, "components", "Login.jsx") 
    
    if os.path.exists(file_path):
        with open(file_path, "r", encoding="utf-8") as file:
            content = file.read()
        
        new_content = re.sub(r'<p[^>]*>Gunakan Firebase.*?</p>', '', content, flags=re.DOTALL)
        
        with open(file_path, "w", encoding="utf-8") as file:
            file.write(new_content)
        print(f"[SUKSES] Membersihkan teks di {file_path}")
    else:
        print(f"[WARNING] File {file_path} tidak ditemukan. Cek nama foldernya!")

def update_css_blur():
    css_path = os.path.join(base_dir, "styles", "role-apps.css")
    
    if os.path.exists(css_path):
        with open(css_path, "a", encoding="utf-8") as file:
            file.write("\n\n/* Efek Blur Modal - Ditambahkan otomatis */\n")
            file.write(".modal-overlay {\n")
            file.write("  background: rgba(0, 0, 0, 0.5);\n")
            file.write("  backdrop-filter: blur(5px);\n")
            file.write("  -webkit-backdrop-filter: blur(5px);\n")
            file.write("  position: fixed;\n")
            file.write("  top: 0; left: 0; width: 100%; height: 100%;\n")
            file.write("  z-index: 999;\n")
            file.write("}\n")
        print(f"[SUKSES] Menambahkan efek blur di {css_path}")
    else:
        print(f"[WARNING] File {css_path} tidak ditemukan. Cek nama foldernya!")

if __name__ == "__main__":
    print("Memulai proses perbaikan UI...")
    clean_login_text()
    update_css_blur()
    print("Selesai! Silakan jalankan 'npm run build' dan 'firebase deploy' lagi.")
