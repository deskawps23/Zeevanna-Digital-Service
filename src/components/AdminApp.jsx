import AdminAiConsole from "./AdminAiConsole.jsx";
import React, { useState } from "react";
import AiAutoAuditPanel from "./AiAutoAuditPanel.jsx";
import AppFooter from "./AppFooter.jsx";

export default function AdminApp({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="zv-admin-root">
      <style>{`
        .zv-admin-root, .zv-admin-root * {
          box-sizing: border-box;
        }
        .zv-admin-root {
          min-height: 100vh;
          background: #f4ecef !important;
          color: #351d26 !important;
          display: flex;
          flex-direction: column;
          overflow-x: clip;
        }
        @keyframes zvFadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .zv-admin-root, .zv-admin-root * {
            animation: none !important;
            transition: none !important;
          }
        }
        .zv-admin-header {
          background: linear-gradient(135deg, #470d24 0%, #73183c 65%, #8a244c 100%) !important;
          color: #fffaf8 !important;
          padding: 18px 16px;
          border-bottom: 1px solid rgba(255, 250, 248, 0.16);
          box-shadow: 0 6px 20px rgba(71, 13, 36, 0.14);
        }
        .zv-admin-header-inner {
          max-width: 1040px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .zv-admin-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }
        .zv-admin-kicker {
          font-size: 11px !important;
          font-weight: 700 !important;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #f7dce6 !important;
          background: transparent !important;
          margin: 0 !important;
        }
        .zv-admin-role-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 11px !important;
          font-weight: 700 !important;
          color: #fffaf8 !important;
          background: rgba(255, 250, 248, 0.16) !important;
          border: 1px solid rgba(255, 250, 248, 0.28);
        }
        .zv-admin-title {
          margin: 4px 0 0 !important;
          font-size: 21px !important;
          line-height: 1.25 !important;
          font-weight: 800 !important;
          color: #ffffff !important;
          background: transparent !important;
        }
        .zv-admin-subtitle {
          margin: 4px 0 0 !important;
          font-size: 12.5px !important;
          line-height: 1.4 !important;
          color: #f3d4e0 !important;
          background: transparent !important;
        }
        .zv-admin-session-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          background: rgba(255, 250, 248, 0.12) !important;
          border: 1px solid rgba(255, 250, 248, 0.22);
          border-radius: 12px;
          padding: 10px 12px;
        }
        .zv-admin-email-badge {
          font-size: 12px !important;
          font-weight: 600 !important;
          color: #ffffff !important;
          background: transparent !important;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
          flex: 1 1 180px;
        }
        .zv-admin-root button.zv-adm-logout {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: auto !important;
          min-width: 84px !important;
          height: 34px !important;
          min-height: 34px !important;
          max-height: 34px !important;
          padding: 0 16px !important;
          border-radius: 10px !important;
          border: 1px solid #ffbfd0 !important;
          background: #9e1b32 !important;
          color: #ffffff !important;
          font-size: 13px !important;
          font-weight: 700 !important;
          line-height: 1 !important;
          white-space: nowrap !important;
          cursor: pointer;
          flex-shrink: 0;
          transition: transform 160ms ease, background-color 160ms ease, box-shadow 160ms ease;
        }
        .zv-admin-root button.zv-adm-logout:hover {
          background: #b8203b !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.18);
        }
        .zv-admin-root button.zv-adm-logout:active {
          transform: scale(0.97);
        }
        .zv-admin-main {
          flex: 1;
          width: 100%;
          max-width: 1040px;
          margin: 0 auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .zv-adm-card {
          width: 100%;
          background: #fffdfd !important;
          color: #351d26 !important;
          border: 1px solid #e7d4dc;
          border-radius: 16px;
          padding: 16px;
          box-shadow: 0 4px 14px rgba(75, 15, 38, 0.05);
          animation: zvFadeSlideIn 220ms ease-out;
          transition: border-color 180ms ease, box-shadow 180ms ease;
        }
        .zv-adm-card:hover {
          border-color: #d9bac8;
          box-shadow: 0 6px 18px rgba(75, 15, 38, 0.08);
        }
        .zv-adm-card-head {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 14px;
        }
        .zv-adm-h2 {
          margin: 0 !important;
          font-size: 16px !important;
          font-weight: 700 !important;
          color: #4b0f26 !important;
          background: transparent !important;
        }
        .zv-adm-desc {
          margin: 3px 0 0 !important;
          font-size: 12.5px !important;
          color: #6c535d !important;
          background: transparent !important;
          line-height: 1.45 !important;
        }
        .zv-adm-tabs {
          display: flex;
          flex-wrap: nowrap;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          gap: 8px;
          width: 100%;
          padding: 4px;
          background: #f5ebef !important;
          border: 1px solid #e5ced7;
          border-radius: 999px;
        }
        .zv-adm-tabs::-webkit-scrollbar {
          display: none;
        }
        .zv-admin-root button.zv-adm-tab {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: auto !important;
          min-width: 0 !important;
          height: 34px !important;
          padding: 0 14px !important;
          border-radius: 999px !important;
          border: 1px solid transparent !important;
          background: transparent !important;
          color: #4b0f26 !important;
          font-size: 12.5px !important;
          font-weight: 700 !important;
          line-height: 1 !important;
          white-space: nowrap !important;
          cursor: pointer;
          flex-shrink: 0;
          transition: background-color 180ms ease, color 180ms ease, transform 150ms ease, box-shadow 180ms ease;
        }
        .zv-admin-root button.zv-adm-tab:hover:not(.is-active) {
          background: rgba(91, 19, 47, 0.08) !important;
        }
        .zv-admin-root button.zv-adm-tab.is-active {
          border-color: #5b132f !important;
          background: #5b132f !important;
          color: #ffffff !important;
          box-shadow: 0 2px 8px rgba(91, 19, 47, 0.22);
        }
        .zv-admin-root button.zv-adm-tab:active {
          transform: scale(0.97);
        }
        .zv-adm-kpi-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          width: 100%;
        }
        @media (min-width: 680px) {
          .zv-adm-kpi-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
          .zv-admin-header-inner {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
          .zv-adm-card-head {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
          .zv-adm-tabs {
            width: auto;
            flex-wrap: wrap;
            overflow-x: visible;
          }
        }
        .zv-adm-kpi {
          min-width: 0;
          background: #faf2f5 !important;
          border: 1px solid #e7d1da;
          border-radius: 12px;
          padding: 12px;
          transition: transform 180ms ease, border-color 180ms ease, background-color 180ms ease;
        }
        .zv-adm-kpi:hover {
          transform: translateY(-2px);
          border-color: #d3b0bf;
          background: #fff8fa !important;
        }
        .zv-adm-kpi-label {
          font-size: 10.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #6f1d3e !important;
          background: transparent !important;
        }
        .zv-adm-kpi-val {
          margin-top: 5px;
          font-size: 14.5px !important;
          font-weight: 800 !important;
          color: #2f1821 !important;
          background: transparent !important;
          line-height: 1.3;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .zv-adm-kpi-sub {
          margin-top: 3px;
          font-size: 11.5px !important;
          color: #6a525b !important;
          background: transparent !important;
          line-height: 1.35;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      `}</style>

      <header className="zv-admin-header">
        <div className="zv-admin-header-inner">
          <div>
            <div className="zv-admin-top-row">
              <p className="zv-admin-kicker">Zeevanna Digital &amp; Service • ASAS Ecosystem</p>
              <span className="zv-admin-role-pill">Super Admin</span>
            </div>
            <h1 className="zv-admin-title">Dashboard Super Admin</h1>
            <p className="zv-admin-subtitle">
              Authority administratif terverifikasi melalui Firebase
            </p>
          </div>

          <div className="zv-admin-session-bar">
            <span className="zv-admin-email-badge">
              {user?.email ? `Akun: ${user.email}` : "Sesi Admin Aktif"}
            </span>
            <button
              type="button"
              className="zv-adm-logout"
              onClick={onLogout}
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="zv-admin-main">
        <section className="zv-adm-card">
          <div className="zv-adm-card-head">
            <div>
              <h2 className="zv-adm-h2">Ringkasan Operasional</h2>
              <p className="zv-adm-desc">
                Pemantauan cepat layanan, sesi admin, dan asisten audit otomatis
              </p>
            </div>

            <div className="zv-adm-tabs" role="tablist" aria-label="Filter bagian dashboard">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "all"}
                className={`zv-adm-tab ${activeTab === "all" ? "is-active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                Semua
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "ai"}
                className={`zv-adm-tab ${activeTab === "ai" ? "is-active" : ""}`}
                onClick={() => setActiveTab("ai")}
              >
                Audit AI
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "ops"}
                className={`zv-adm-tab ${activeTab === "ops" ? "is-active" : ""}`}
                onClick={() => setActiveTab("ops")}
              >
                Sesi &amp; Layanan
              </button>
            </div>
          </div>

          <div className="zv-adm-kpi-grid">
            <div className="zv-adm-kpi">
              <div className="zv-adm-kpi-label">Wilayah Aktif</div>
              <div className="zv-adm-kpi-val">Pilot Zona 1</div>
              <div className="zv-adm-kpi-sub">Kabupaten Pandeglang</div>
            </div>

            <div className="zv-adm-kpi">
              <div className="zv-adm-kpi-label">Layanan Inti</div>
              <div className="zv-adm-kpi-val">Zee Trika &amp; Vanna Jek</div>
              <div className="zv-adm-kpi-sub">Tarif jarak &amp; settlement harian</div>
            </div>

            <div className="zv-adm-kpi">
              <div className="zv-adm-kpi-label">Akses Finansial</div>
              <div className="zv-adm-kpi-val">Terbatas</div>
              <div className="zv-adm-kpi-sub">Khusus Super Admin &amp; CFO</div>
            </div>

            <div className="zv-adm-kpi">
              <div className="zv-adm-kpi-label">Status Sesi</div>
              <div className="zv-adm-kpi-val">{user?.email ? "Terhubung" : "Menunggu"}</div>
              <div className="zv-adm-kpi-sub">{user?.email || "Autentikasi Firebase"}</div>
            </div>
          </div>
        <AdminAiConsole />
</section>

        {(activeTab === "all" || activeTab === "ops") && (
          <section key="ops-card" className="zv-adm-card">
            <h2 className="zv-adm-h2">Informasi Akun &amp; Kendali Sesi</h2>
            <p className="zv-adm-desc">
              Panel ini berjalan dalam mode administratif dengan pemisahan data publik, pelanggan, dan mitra.
            </p>
            {user?.email && (
              <p className="zv-adm-kpi-sub" style={{ marginTop: "10px", fontSize: "13px", color: "#351d26" }}>
                Akun aktif: <strong>{user.email}</strong>
              </p>
            )}
            <div style={{ marginTop: "12px" }}>
              <button
                type="button"
                className="zv-adm-logout"
                onClick={onLogout}
              >
                Keluar
              </button>
            </div>
</section>
        )}

        {(activeTab === "all" || activeTab === "ai") && (
          <section key="ai-card" className="zv-adm-card" style={{ padding: "12px" }}>
            <AiAutoAuditPanel />
</section>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
