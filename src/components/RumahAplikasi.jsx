import { useState } from "react";
import TerasView from "./TerasView";
import RuangSantaiView from "./RuangSantaiView";
import NotifView from "./NotifView";
import ProfilView from "./ProfilView";
import {
  buildProfileRoomContext,
  syncProfileAndNeedToBridge,
} from "../integration/profileRoomBridge";

const RUANG = [
  { id: "teras", label: "Teras" },
  { id: "santai", label: "Ruang Santai" },
  { id: "notif", label: "Notif" },
  { id: "profil", label: "Profil" },
];

export default function RumahAplikasi({ user, profile, logout }) {
  const [tab, setTab] = useState("teras");
  const [notifItems, setNotifItems] = useState([]);
  const ctx = buildProfileRoomContext(profile, user);

  function addNotif(item) {
    setNotifItems((prev) => [item, ...prev]);
  }

  async function handleSelectNeed(metadataKebutuhan) {
    try {
      const { notifItem } = await syncProfileAndNeedToBridge({
        user,
        profileResult: { ok: true, profile },
        metadataKebutuhan,
      });
      addNotif({
        ...notifItem,
        title: `Kebutuhan dicatat: ${metadataKebutuhan.service_pillar}`,
        detail: `${metadataKebutuhan.sub_sub_service} • ${metadataKebutuhan.kecamatan || "Pandeglang"}`,
      });
      setTab("notif");
    } catch (err) {
      addNotif({
        id: `notif-err-${Date.now()}`,
        room: "notif",
        title: "Sinkronisasi belum berhasil",
        detail: err?.message || "Periksa koneksi bridge.",
        status: "error",
      });
      setTab("notif");
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f7f1f3",
        color: "#3d1020",
        display: "flex",
        flexDirection: "column",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <header
        style={{
          background: "#ffffff",
          borderBottom: "1px solid #e6d6dd",
          padding: "12px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontWeight: 800, color: "#6b1636", fontSize: 16 }}>
            Zeevanna
          </div>
          <div style={{ fontSize: 11, color: "#6e6268" }}>
            Digital &amp; Service • Pandeglang
          </div>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: 999,
            background: "#f3e3ea",
            color: "#6b1636",
          }}
        >
          Zona 1
        </span>
      </header>

      <main style={{ flex: 1, padding: 14, maxWidth: 640, width: "100%", margin: "0 auto" }}>
        {tab === "teras" && <TerasView onSelectNeed={handleSelectNeed} />}
        {tab === "santai" && <RuangSantaiView onAddNotif={addNotif} />}
        {tab === "notif" && <NotifView items={notifItems} />}
        {tab === "profil" && <ProfilView ctx={ctx} onLogout={logout} />}
      </main>

      <nav
        style={{
          position: "sticky",
          bottom: 0,
          background: "#ffffff",
          borderTop: "1px solid #e6d6dd",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          padding: "8px 6px",
          gap: 6,
        }}
      >
        {RUANG.map((r) => {
          const aktif = tab === r.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setTab(r.id)}
              style={{
                border: "none",
                borderRadius: 10,
                padding: "8px 4px",
                fontSize: 12,
                fontWeight: aktif ? 800 : 600,
                background: aktif ? "#6b1636" : "transparent",
                color: aktif ? "#ffffff" : "#6b1636",
                cursor: "pointer",
              }}
            >
              {r.label}
            </button>
          );
        })}
      </nav>

      <footer
        style={{
          textAlign: "center",
          fontSize: 10,
          color: "#7a6e74",
          padding: "8px 12px 12px",
          background: "#f7f1f3",
        }}
      >
        created design &amp; development by deskawps Zeevanna digital &amp; service - ASAS, inc. - ASAS group global world
      </footer>
    </div>
  );
}
