import re

file_path = "src/components/PublicLanding.jsx"

try:
    with open(file_path, "r", encoding="utf-8") as file:
        content = file.read()

    # Cari tag <button yang BELUM punya className, lalu tambahkan
    # Logika: Jika ada <button dan tidak ada className di tag yang sama
    def add_class(match):
        tag = match.group(0)
        if 'className=' not in tag:
            return tag.replace('<button', '<button className="zv-btn"', 1)
        return tag

    # Regex untuk mencari tag <button ... >
    new_content = re.sub(r'<button[^>]*>', add_class, content)

    with open(file_path, "w", encoding="utf-8") as file:
        file.write(new_content)
        
    print("✅ [SUKSES] Semua tombol berhasil dipasangi baju baru (zv-btn) dengan aman!")
    
except Exception as e:
    print(f"❌ [ERROR] Gagal: {e}")
