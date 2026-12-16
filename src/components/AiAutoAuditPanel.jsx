import React, { useMemo, useState } from "react";
import { runZeevannaAutoAudit } from "../services/zeevannaAiStudio.js";








function __isSuperAdminGuideBlocked(item) {
  if (!item) return false;
  const text = [
    item.id,
    item.area,
    item.title,
    item.badge,
    item.message,
    item.description,
    item.actionLabel,
    item.ctaLabel
  ]
    .filter(Boolean)
    .join(" ");
  if (!/panduan cepat|belum ada pesanan aktif|no-orders/i.test(text)) return false;
  try {
    if (typeof isSuperAdmin !== "undefined" && isSuperAdmin) return true;
  } catch (_) {}
  try {
    if (typeof role !== "undefined" && /super_admin|superadmin/i.test(String(role || ""))) return true;
  } catch (_) {}
  try {
    if (typeof normRole !== "undefined" && /super_admin|superadmin/i.test(String(normRole || ""))) return true;
  } catch (_) {}
  try {
    if (typeof currentRole !== "undefined" && /super_admin|superadmin/i.test(String(currentRole || ""))) return true;
  } catch (_) {}
  try {
    if (typeof userRole !== "undefined" && /super_admin|superadmin/i.test(String(userRole || ""))) return true;
  } catch (_) {}
  try {
    if (typeof props !== "undefined" && props && props.role && /super_admin|superadmin/i.test(String(props.role))) return true;
  } catch (_) {}
  return false;
}

function __shouldHideSuperAdminGuideItem(item, roleVal) {
  const r = String(roleVal || "").toLowerCase();
  if (r !== "super_admin" || !item) return false;
  const text = [item.id, item.area, item.title, item.badge, item.message, item.description, item.actionLabel, item.ctaLabel]
    .filter(Boolean)
    .join(" ");
  return /panduan cepat|belum ada pesanan aktif|no-orders/i.test(text);
}

export default function AiAutoAuditPanel({
  role = "customer",
  user = null,
  profile = {},
  activeTab = "beranda",
  orderCount = 0,
  pickupRadiusKm = 2,
  onNavigateTab = null,
  onAction = null,
}) {
  const [tick, setTick] = useState(0);

  const report = useMemo(() => {
    void tick;
    return runZeevannaAutoAudit({
      role,
      user,
      profile,
      activeTab,
      orderCount,
      pickupRadiusKm,
    });
  }, [role, user, profile, activeTab, orderCount, pickupRadiusKm, tick]);

  const handleItemAction = (item) => {
    if (typeof onAction === "function") {
      onAction(item);
      return;
    }
    if (typeof onNavigateTab === "function" && item?.targetTab) {
      onNavigateTab(item.targetTab);
    }
  };

  const badgeStyle = (sev) => {
    if (sev === "error") return { bg: "#fde8ec", fg: "#8f1429", label: "Perlu Perbaikan" };
    if (sev === "warning") return { bg: "#fff3e0", fg: "#8a4b00", label: "Langkah Berikutnya" };
    return { bg: "#f3e8ee", fg: "#5e1326", label: "Panduan" };
  };

  return (
    <section
      aria-label="Asisten AI Panduan & Cek Otomatis"
      style={{
        background: "#ffffff",
        border: "1px solid #e6cfd8",
        borderRadius: "16px",
        padding: "16px",
        marginTop: "14px",
        marginBottom: "14px",
        boxShadow: "0 6px 18px rgba(94, 19, 38, 0.06)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", flexWrap: "wrap" }}>
        <div>
          <span
            style={{
              display: "inline-block",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              background: "#f8e8ef",
              color: "#6d1730",
              padding: "4px 10px",
              borderRadius: "999px",
            }}
          >
            Asisten AI Web App • Panduan & Audit Otomatis
          </span>
          <h3 style={{ margin: "8px 0 4px", fontSize: "16px", color: "#2b121b" }}>
            Petunjuk Utama: {report.nextStep}
          </h3>
          <div style={{ fontSize: "12px", color: "#6b535c" }}>
            {report.zone} • Pemindaian {report.auditedAt} • {report.revenueSharePolicy}
          </div>
        </div>
        <button className="zv-audit-btn"
          type="button"
          onClick={() => setTick((n) => n + 1)}
          style={{
            background: "#6d1730",
            color: "#ffffff",
            border: 0,
            borderRadius: "10px",
            padding: "8px 12px",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Perbarui Panduan AI
        </button>
      </div>

      {report.issues.length === 0 ? (
        <div
          style={{
            marginTop: "12px",
            padding: "12px",
            borderRadius: "12px",
            background: "#f4faf6",
            color: "#1b5e32",
            fontSize: "13px",
            fontWeight: 600,
          }}
        >
          Semua langkah dasar sudah selaras. Anda bisa langsung memakai fitur utama aplikasi.
        </div>
      ) : (
        <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {(Array.isArray(report?.issues) ? report.issues.filter((item) => !(String(item?.id || "").toLowerCase() === "no-orders" || String(item?.area || "").toLowerCase() === "panduan cepat" || /panduan cepat|belum ada pesanan aktif/i.test(String(item?.message || "") + " " + String(item?.title || "") + " " + String(item?.area || "")))) : []).map((item) => {
        if (item && (String(item.id || "").toLowerCase() === "no-orders" || String(item.area || "").toLowerCase() === "panduan cepat" || /panduan cepat|belum ada pesanan aktif/i.test(String(item.message || "") + " " + String(item.area || "")))) return null;
const st = badgeStyle(item.severity);
            return (
              <div
                key={item.id}
                style={{
                  border: "1px solid #efe0e6",
                  borderRadius: "12px",
                  padding: "12px",
                  background: "#fdfafc",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: "1 1 220px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        background: st.bg,
                        color: st.fg,
                        padding: "2px 8px",
                        borderRadius: "999px",
                      }}
                    >
                      {st.label}
                    </span>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#4a1026" }}>{item.area}</span>
                  </div>
                  <div style={{ fontSize: "13px", color: "#38222a", lineHeight: 1.45 }}>{item.message}</div>
                </div>
                <button className="zv-audit-btn"
                  type="button"
                  onClick={() => handleItemAction(item)}
                  style={{
                    background: "#6d1730",
                    color: "#ffffff",
                    border: 0,
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {item.actionLabel}
                </button>
              </div>
            );
          })}
        </div>
      )}
          <div style={{ marginTop: "10px", padding: "10px 12px", borderRadius: "10px", background: "#faf7f2", border: "1px dashed #6d1730", color: "#2c141b", fontSize: "11px" }}>
        <div style={{ fontWeight: 700, color: "#6d1730", marginBottom: "6px" }}>
          Laporan Kerja Asisten AI: Sudah Ada vs Belum Ada
        </div>
        <div style={{ marginBottom: "6px" }}>
          <strong style={{ color: "#1b5e20" }}>Sudah Ada:</strong>
          <ul style={{ margin: "3px 0 0 16px", padding: 0, textAlign: "left" }}>
            <li>QRIS aktif: Zeevanna Digital &amp; Service, Laundry (NMID: ID1026556910978 &bull; DANA Bisnis) &bull; WA 085695272863</li>
            <li>Panel audit & panduan otomatis aktif di dashboard (Pilot Zona 1 Pandeglang)</li>
            <li>Pemisahan akses publik/mitra/pelanggan serta pembatasan info bagi hasil aktif</li>
            <li>Pemindaian status sesi, profil, koordinat, dan verifikasi mitra berjalan</li>
            <li>Sinkronisasi draf sosial (TikTok, Instagram, Facebook, X), hook 3s & variasi visual tersambung di AdminAiStudio</li>
                            <li>Persistensi draf sosial &amp; variasi visual lintas sesi/perangkat ke Firestore aktif (dengan fallback lokal)</li>
</ul>
        </div>
        <div>
          <strong style={{ color: "#6d1730" }}>Belum Ada / Perlu Dicek Jika Perubahan Belum Tampil:</strong>
          <ul style={{ margin: "3px 0 0 16px", padding: 0, textAlign: "left" }}>
            <li>Jika tampilan live belum berubah: pastikan deploy selesai & bersihkan cache/service worker browser</li>
          </ul>
        </div>
      </div>
      </section>
  );
}
