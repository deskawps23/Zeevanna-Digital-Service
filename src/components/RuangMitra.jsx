import AiAutoAuditPanel from "./AiAutoAuditPanel.jsx";
import React, { useState } from "react";

export default function RuangMitra({ user, profile, onLogout, onSwitchToCustomer }) {
  const [activeTab, setActiveTab] = useState("beranda");
  const displayName =
    profile?.fullName ||
    profile?.nama ||
    user?.displayName ||
    user?.email ||
    "Mitra Zeevanna";

  return (
    <div className="zv-shell" style={{ paddingBottom: "84px" }}>
      <header className="zv-card" style={{ marginBottom: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
          <div>
            <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.06em" }}>
              DESKAWPS · RUANG MITRA
            </div>
            <h2 style={{ margin: "4px 0" }}>Hai, {displayName}</h2>
            <div style={{ fontSize: "13px" }}>
              Role: <strong>mitra</strong> · Status: <strong>active</strong>
            </div>
          </div>
          <span className="zv-badge">AKTIF</span>
        </div>

        <div style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
          <button type="button" className="zv-btn" onClick={() => setActiveTab("operasional")}>
            Cek Operasional & PKS
          </button>
          <button type="button" className="zv-btn zv-btn-secondary" onClick={() => setActiveTab("akun")}>
            Profil & Starter Kit
          </button>
        </div>
      </header>

      {activeTab === "beranda" && (
        <>
          <section className="zv-card" style={{ marginBottom: "12px" }}>
            <div style={{ fontSize: "12px", fontWeight: 700 }}>LAYANAN MITRA AKTIF</div>
            <h3 style={{ margin: "6px 0" }}>Vanna Jek & Zee Trika</h3>
            <p style={{ margin: "4px 0", fontSize: "14px" }}>
              <strong>Vanna Jek:</strong> Seluruh Kabupaten Pandeglang · Radius jemput maks. <strong>2 km</strong> · Jarak antar bebas · Settlement <strong>harian</strong>.
            </p>
            <p style={{ margin: "4px 0", fontSize: "14px" }}>
              <strong>Zee Trika:</strong> Mulai <strong>Pilot Zona 1 Kabupaten Pandeglang</strong> berbasis koordinat (<code>lat</code>/<code>lng</code>).
            </p>
          </section>

          <section className="zv-card" style={{ marginBottom: "12px" }}>
            <div style={{ fontSize: "12px", fontWeight: 700 }}>PINTASAN MITRA</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px", marginTop: "10px", textAlign: "center", fontSize: "12px" }}>
              <button type="button" className="zv-btn zv-btn-secondary" onClick={() => setActiveTab("operasional")}>
                PKS
              </button>
              <button type="button" className="zv-btn zv-btn-secondary" onClick={() => setActiveTab("operasional")}>
                Starter Kit
              </button>
              <button type="button" className="zv-btn zv-btn-secondary" onClick={() => setActiveTab("operasional")}>
                K3
              </button>
              <button type="button" className="zv-btn zv-btn-secondary" onClick={() => setActiveTab("operasional")}>
                BPJS BPU
              </button>
              <button type="button" className="zv-btn zv-btn-secondary" onClick={() => setActiveTab("akun")}>
                Akun
              </button>
            </div>
          </section>
        </>
      )}

      {activeTab === "operasional" && (
        <section className="zv-card" style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "12px", fontWeight: 700 }}>STANDAR KEMITRAAN & PERLINDUNGAN</div>
          <h3 style={{ margin: "6px 0" }}>PKS, Starter Kit, K3 & BPJS Ketenagakerjaan (BPU)</h3>
          <ul style={{ paddingLeft: "18px", margin: "8px 0", fontSize: "14px", lineHeight: 1.6 }}>
            <li><strong>PKS Kemitraan:</strong> Perjanjian Kerja Sama kemitraan aktif dengan ketentuan layanan dan kepatuhan operasional.</li>
            <li><strong>Starter Kit Mitra:</strong> Atribut & perlengkapan kerja standar mitra untuk menjalankan tugas lapangan.</li>
            <li><strong>K3 (Keselamatan & Kesehatan Kerja):</strong> Prosedur keselamatan berkendara, penanganan pakaian/peralatan, dan kelayakan kerja.</li>
            <li><strong>BPJS Ketenagakerjaan (BPU):</strong> Dukungan & informasi perlindungan jaminan sosial ketenagakerjaan bagi mitra pekerja mandiri (BPU).</li>
            <li><strong>Aturan Data:</strong> Rincian bagi hasil tidak ditampilkan di halaman publik/umum/mitra (khusus Super Admin & CFO); rekonsiliasi menargetkan selisih <code>Rp0</code>.</li>
          </ul>
        </section>
      )}

      {activeTab === "akun" && (
        <section className="zv-card" style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "12px", fontWeight: 700 }}>PROFIL MITRA</div>
          <h3 style={{ margin: "6px 0" }}>{displayName}</h3>
          <p style={{ margin: "4px 0", fontSize: "14px" }}>Email: {user?.email || "-"}</p>
          <p style={{ margin: "4px 0", fontSize: "14px" }}>Peran: mitra · Status: active</p>
          <div style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
            {typeof onSwitchToCustomer === "function" && (
              <button type="button" className="zv-btn zv-btn-secondary" onClick={onSwitchToCustomer}>
                Lihat Tampilan Pelanggan
              </button>
            )}
            {typeof onLogout === "function" && (
              <button type="button" className="zv-btn" onClick={onLogout}>
                Keluar
              </button>
            )}
          </div>
        </section>
      )}

      <nav
        aria-label="Navigasi Ruang Mitra"
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "6px",
          padding: "8px 12px",
          background: "#fffaf8",
          borderTop: "1px solid #e5d6d8",
          zIndex: 20,
        }}
      >
        <button type="button" className={activeTab === "beranda" ? "zv-btn" : "zv-btn zv-btn-secondary"} onClick={() => setActiveTab("beranda")}>
          Beranda Mitra
        </button>
        <button type="button" className={activeTab === "operasional" ? "zv-btn" : "zv-btn zv-btn-secondary"} onClick={() => setActiveTab("operasional")}>
          PKS & Starter Kit
        </button>
        <button type="button" className={activeTab === "akun" ? "zv-btn" : "zv-btn zv-btn-secondary"} onClick={() => setActiveTab("akun")}>
          Akun Mitra
        </button>
      </nav>
    
      <AiAutoAuditPanel role="mitra" user={user} profile={profile || {}} activeTab={activeTab || "beranda"} />
</div>
  );
}
