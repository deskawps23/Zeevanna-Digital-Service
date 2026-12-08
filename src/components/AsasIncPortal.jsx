export default function AsasIncPortal({ onBack, onOpenSuperAdmin }) {
  return (
    <section className="zv-profile-sheet" style={{ padding: "16px", borderRadius: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
        <div>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#6D1D3A", letterSpacing: "0.4px" }}>
            PENYEDIA LAYANAN &amp; EKOSISTEM
          </span>
          <h2 style={{ margin: "2px 0 0", fontSize: "18px", color: "#2A151E" }}>ASAS, Inc.</h2>
        </div>
        {typeof onBack === "function" && (
          <button
            type="button"
            className="zv-btn-secondary"
            style={{ padding: "7px 12px", borderRadius: "8px", fontSize: "12px" }}
            onClick={onBack}
          >
            Kembali
          </button>
        )}
      </div>

      <p style={{ margin: "0 0 12px", fontSize: "12.5px", lineHeight: 1.55, color: "#44363C" }}>
        ASAS, Inc. berperan sebagai penyedia platform dan tata kelola yang memfasilitasi hubungan antara Pelanggan
        (pengguna layanan) dan Mitra (eksekutor layanan), bertumbuh bertahap dari PT ASAS menuju ASAS, inc., ASAS Group,
        dan ASAS Group Global World (2026–2041).
      </p>

      <div style={{ display: "grid", gap: "8px", marginBottom: "12px", fontSize: "12px" }}>
        <div style={{ padding: "10px 12px", borderRadius: "10px", background: "rgba(109, 29, 58, 0.05)" }}>
          <strong>1. Pelanggan:</strong> Pengguna layanan (fokus publik awal Jasa Setrika di Pilot Zona 1 Kabupaten Pandeglang).
        </div>
        <div style={{ padding: "10px 12px", borderRadius: "10px", background: "rgba(109, 29, 58, 0.05)" }}>
          <strong>2. Mitra:</strong> Eksekutor layanan lapangan yang merespons permintaan dan memperbarui progres.
        </div>
        <div style={{ padding: "10px 12px", borderRadius: "10px", background: "rgba(109, 29, 58, 0.05)" }}>
          <strong>3. Penyedia Layanan (ASAS, Inc.):</strong> Fasilitator sistem, infrastruktur, dan tata kelola dengan pembukuan terpisah serta kendali Super Admin.
        </div>
      </div>

      {typeof onOpenSuperAdmin === "function" && (
        <button
          type="button"
          className="zv-submit-btn"
          style={{ width: "100%", height: "38px", borderRadius: "10px", fontSize: "12.5px" }}
          onClick={onOpenSuperAdmin}
        >
          Buka Panel Verifikasi Super Admin
        </button>
      )}
    </section>
  );
}
