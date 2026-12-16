import AiAutoAuditPanel from "./AiAutoAuditPanel.jsx";
import AdminAiStudio from "./AdminAiStudio.jsx";
import { useState } from "react";
import { isTestOrAuditRecord } from "../utils/zeevannaFilter.js";

const INITIAL_QUEUE = [
  {
    id: "ZV-VER-01",
    unit: "Zeevanna Digital & Service",
    category: "Mitra Zee Trika • Pilot Zona 1 Pandeglang",
    subject: "Verifikasi Akun & Kelayakan Operasional Mitra",
    status: "active",
    verified: false,
  },
  {
    id: "APEET-VER-01",
    unit: "Agen Apeet Pandeglang",
    category: "Distribusi & Sub Agen Zona Pandeglang",
    subject: "Verifikasi Unit & Status Operasional Agen Apeet",
    status: "active",
    verified: false,
  },
];

export default function SuperAdminVerificationPanel({ user, onBack }) {
  const [items, setItems] = useState(() => INITIAL_QUEUE.filter((row) => !isTestOrAuditRecord(row)));
  const [filterUnit, setFilterUnit] = useState("ALL");

  const toggleVerify = (id) => {
    setItems((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, verified: !row.verified, status: "active" } : row
      )
    );
  };

  const visibleItems =
    filterUnit === "ALL" ? items : items.filter((row) => row.unit === filterUnit);

  return (
    <section className="zv-profile-sheet" style={{ padding: "16px", borderRadius: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
        <div>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#6D1D3A" }}>
            KENDALI SUPER ADMIN • DESKA WIATA PRAJA S
          </span>
          <h2 style={{ margin: "2px 0 0", fontSize: "17px", color: "#2A151E" }}>
            Verifikasi Zeevanna &amp; Agen Apeet Pandeglang
          </h2>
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

      <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#4A3C42" }}>
        Operator aktif: <strong>{user?.email || "Super Admin"}</strong> • Status baku: <code>active</code> • Rincian bagi hasil khusus Super Admin &amp; CFO.
      </p>

      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "12px" }}>
        {["ALL", "Zeevanna Digital & Service", "Agen Apeet Pandeglang"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={filterUnit === tab ? "zv-submit-btn" : "zv-btn-secondary"}
            style={{ padding: "6px 10px", borderRadius: "8px", fontSize: "11.5px" }}
            onClick={() => setFilterUnit(tab)}
          >
            {tab === "ALL" ? "Semua Unit" : tab}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gap: "8px" }}>
        {visibleItems.map((row) => (
          <div
            key={row.id}
            style={{
              padding: "10px 12px",
              borderRadius: "10px",
              border: "1px solid rgba(109, 29, 58, 0.16)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div style={{ fontSize: "12px" }}>
              <strong>{row.unit}</strong> — <span>{row.subject}</span>
              <div style={{ fontSize: "11px", color: "#5E5056", marginTop: "2px" }}>
                {row.category} • status: {row.status}
              </div>
            </div>
            <button
              type="button"
              className="zv-submit-btn"
              style={{ padding: "7px 11px", borderRadius: "8px", fontSize: "11.5px", whiteSpace: "nowrap" }}
              onClick={() => toggleVerify(row.id)}
            >
              {row.verified ? "Terverifikasi" : "Verifikasi"}
            </button>
          </div>
        ))}
      
      <AdminAiStudio />
      <AiAutoAuditPanel role="super_admin" user={user} profile={profile || {}} activeTab="admin" />
</div>
    </section>
  );
}
