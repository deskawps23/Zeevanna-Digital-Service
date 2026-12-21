import React, { useState } from "react";

export default function UploadFotoHasil({ label = "Unggah Foto Hasil / Dokumentasi", onChangeFoto }) {
  const [preview, setPreview] = useState("");
  const [namaFile, setNamaFile] = useState("");
  const [status, setStatus] = useState("");

  function handleFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setStatus("Pilih file gambar (JPG/PNG/WEBP).");
      return;
    }
    setStatus("Memproses & mengompresi foto...");
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 960;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.72);
        setPreview(compressed);
        setNamaFile(file.name);
        setStatus("Foto siap dikirim bersama formulir.");
        if (onChangeFoto) {
          onChangeFoto({
            namaFile: file.name,
            dataUrl: compressed,
          });
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function handleHapus() {
    setPreview("");
    setNamaFile("");
    setStatus("");
    if (onChangeFoto) onChangeFoto(null);
  }

  return (
    <div
      style={{
        marginTop: "12px",
        marginBottom: "14px",
        padding: "12px 14px",
        borderRadius: "14px",
        border: "1.5px dashed #b85c78",
        background: "#fcfaf2",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "6px",
        }}
      >
        <strong style={{ fontSize: "13px", color: "#4a0416" }}>
          📷 {label}
        </strong>
        <span style={{ fontSize: "11px", color: "#7a5c68" }}>
          Kamera / Galeri • Kompresi Otomatis
        </span>
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={handleFile}
        style={{
          display: "block",
          width: "100%",
          fontSize: "12px",
          color: "#4a0416",
          padding: "6px 0",
        }}
      />

      {status && (
        <div style={{ fontSize: "11px", color: "#800020", marginTop: "4px", fontWeight: 600 }}>
          {status}
        </div>
      )}

      {preview && (
        <div style={{ marginTop: "10px" }}>
          <img
            src={preview}
            alt="Pratinjau foto hasil"
            style={{
              width: "100%",
              maxHeight: "220px",
              objectFit: "cover",
              borderRadius: "10px",
              border: "1px solid #dfcad4",
            }}
          />
          <div
            style={{
              marginTop: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "11px",
              color: "#5c5560",
            }}
          >
            <span>{namaFile}</span>
            <button
              type="button"
              onClick={handleHapus}
              style={{
                background: "#f7dbe3",
                border: "1px solid #c99fb0",
                color: "#800020",
                borderRadius: "999px",
                padding: "3px 10px",
                fontSize: "11px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Hapus Foto
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
