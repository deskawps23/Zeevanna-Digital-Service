import { useState } from "react";
import CustomerOrderPreview from "../CustomerOrderPreview.jsx";
import AppFooter from "./AppFooter.jsx";
import "../styles/role-apps.css";

const NAV = [
  { id: "home", label: "Beranda", icon: "⌂" },
  { id: "message", label: "Pesan", icon: "+" },
  { id: "orders", label: "Pesanan", icon: "▣" },
  { id: "chat", label: "Chat", icon: "◌" },
  { id: "account", label: "Akun", icon: "◎" },
];

const SERVICE_SHORTCUTS = [
  {
    id: "setrika",
    title: "Zee Trika",
    status: "AKTIF • PILOT ZONA 1",
    statusClass: "active",
    description: "Isi kebutuhan setrika Anda untuk melihat pratinjau layanan.",
    action: "Buka pratinjau",
  },
  {
    id: "jek",
    title: "Vanna Jek",
    status: "PRATINJAU",
    statusClass: "preview",
    description: "Lihat pratinjau titik jemput dan tujuan. Belum ada pemesanan aktif.",
    action: "Lihat pratinjau",
  },
];

export default function CustomerApp({ user, profile, onLogout }) {
  const [active, setActive] = useState("home");
  const name = profile?.displayName || user?.displayName || user?.email?.split("@")[0] || "Pelanggan";
  const firstName = name.trim().split(/\s+/)[0] || "Pelanggan";

  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [prefDrawerOpen, setPrefDrawerOpen] = useState(false);
  const [preferredZone, setPreferredZone] = useState("Zona 1 - Kab. Pandeglang");
  const [previewNotice, setPreviewNotice] = useState(true);

  return (
    <div className="zv-role-app customer-app">
      <RoleHeader title="Ruang Pelanggan" user={name} />
      {active === "home" && (
        <>
<button
            type="button"
            onClick={() => {
              setPrefDrawerOpen((v) => !v);
              setMenuDrawerOpen(false);
            }}
            aria-expanded={prefDrawerOpen}
            aria-label="Buka tab preferensi melalui menu hamburger"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "7px 14px",
              borderRadius: "9px",
              border: "1px solid #6d1d3a",
              background: prefDrawerOpen ? "#6d1d3a" : "#ffffff",
              color: prefDrawerOpen ? "#ffffff" : "#6d1d3a",
              fontWeight: 600,
              fontSize: "12.5px",
              cursor: "pointer",
            }}
          >
            <span aria-hidden="true" style={{ fontSize: "15px", lineHeight: 1 }}>☰</span>
            <span>Preferensi</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuDrawerOpen((v) => !v);
              setPrefDrawerOpen(false);
            }}
            aria-expanded={menuDrawerOpen}
            style={{
              padding: "6px 10px",
              borderRadius: "8px",
              border: "1px solid #e5d2da",
              background: "#ffffff",
              color: "#2a151e",
              fontWeight: 600,
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            Layanan
          </button>
        </>
      )}

      {menuDrawerOpen && (
        <div
          style={{
            margin: "10px 14px 0",
            padding: "12px",
            borderRadius: "12px",
            background: "#ffffff",
            border: "1px solid #ead6de",
          }}
        >
          <div style={{ fontSize: "12px", fontWeight: 700, color: "#6d1d3a", marginBottom: "8px" }}>
            Menu Cepat Layanan Zee &amp; Vanna
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
            {(Array.isArray(NAV) ? NAV : []).map((item) => (
              <button
                key={item.id || item.key || item.label}
                type="button"
                onClick={() => {
                  const target = item.id || item.key;
                  if (target) setActive(target);
                  setMenuDrawerOpen(false);
                }}
                style={{
                  padding: "6px 10px",
                  borderRadius: "8px",
                  border: "1px solid #e5d2da",
                  background: "#fdf8f9",
                  color: "#2a151e",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {item.icon ? `${item.icon} ` : ""}{item.label || item.title}
              </button>
            ))}
          </div>
          <div style={{ fontSize: "11.5px", color: "#5c4750" }}>
            Zee: Zee Trika (Pilot Zona 1 Pandeglang), Zee Clean, Zee House • Vanna: Vanna Jek, Vanna Go, Vanna Laundry, Vanna Pay
          </div>
        </div>
      )}

      {prefDrawerOpen && (
        <div
          style={{
            margin: "10px 14px 0",
            padding: "12px",
            borderRadius: "12px",
            background: "#ffffff",
            border: "1px solid #ead6de",
            fontSize: "12.5px",
            color: "#2a151e",
          }}
        >
          <div style={{ fontWeight: 700, color: "#6d1d3a", marginBottom: "8px" }}>
            ⚙ Preferensi Ruang Pelanggan
          </div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "12px" }}>
            Wilayah / Zona Layanan:
            <select
              value={preferredZone}
              onChange={(e) => setPreferredZone(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                marginTop: "4px",
                padding: "7px 10px",
                borderRadius: "8px",
                border: "1px solid #d4b8c4",
                background: "#fdf8f9",
                color: "#2a151e",
              }}
            >
              <option value="Zona 1 - Kab. Pandeglang">Zona 1 - Kab. Pandeglang (Pilot Zee Trika)</option>
              <option value="Kab. Pandeglang (Vanna Jek)">Kab. Pandeglang (Vanna Jek Tarif Jarak &amp; Settlement Harian)</option>
            </select>
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px" }}>
            <input
              type="checkbox"
              checked={previewNotice}
              onChange={(e) => setPreviewNotice(e.target.checked)}
            />
            <span>Tampilkan catatan pratinjau lokal sebelum kirim</span>
          </label>
        </div>
      )}

      <RoleNav items={NAV} active={active} onSelect={setActive} />
      <main className="zv-role-main">
        {active === "home" && (
          <>
            <section className="zv-welcome customer-welcome">
              <div className="customer-welcome-copy">
                <span className="zv-kicker">RUANG PELANGGAN</span>
                <h1>Hai, {firstName}</h1>
                <p>Selamat datang di ruang layanan pribadi Anda. Mulai dari kebutuhan yang ingin dipersiapkan hari ini.</p>
              </div>
              <div className="customer-account-status" role="status">
                <span className="customer-status-dot" aria-hidden="true" />
                <span>Akun aktif</span>
              </div>
              <div className="customer-hero-actions">
                <button className="zv-button zv-hero-primary" type="button" onClick={() => setActive("message")}>Buat pratinjau</button>
                <button className="zv-button light" type="button" onClick={() => setActive("account")}>Lihat akun</button>
              </div>
            </section>

            <div className="customer-section-heading">
              <div>
                <span className="zv-kicker">PILIH KEBUTUHAN</span>
                <h2 className="zv-section-title">Layanan untuk Anda</h2>
              </div>
              <p>Gunakan kartu layanan untuk membuka pratinjau tanpa mengirim pesanan.</p>
            </div>
            <div className="customer-shortcuts">
              {SERVICE_SHORTCUTS.map((service) => (
                <ServiceShortcut key={service.id} service={service} onSelect={() => setActive("message")} />
              ))}
            </div>

            <section className="customer-quick-actions" aria-labelledby="customer-quick-actions-title">
              <div className="customer-section-heading compact">
                <div>
                  <span className="zv-kicker">AKSES CEPAT</span>
                  <h2 id="customer-quick-actions-title" className="zv-section-title">Kelola ruang Anda</h2>
                </div>
              </div>
              <div className="customer-quick-action-grid">
                <QuickAction title="Pesanan" text="Riwayat per akun" icon="▣" onClick={() => setActive("orders")} />
                <QuickAction title="Chat" text="Belum tersedia" icon="◌" onClick={() => setActive("chat")} />
                <QuickAction title="Akun" text="Profil dan kontak" icon="◎" onClick={() => setActive("account")} />
              </div>
            </section>
            <EmptyCard title="Belum ada pesanan" text="Riwayat pesanan akan muncul setelah backend order dan aturan kepemilikan akun siap." action="Buat pratinjau" onAction={() => setActive("message")} />
          </>
        )}

        {active === "message" && (
          <section className="customer-page customer-message-page">
            <PageIntro eyebrow="PESAN" title="Siapkan kebutuhan Anda" text="Buat pratinjau lokal terlebih dahulu. Tidak ada pesanan yang dikirim atau disimpan dari halaman ini." />
            <CustomerOrderPreview />
          </section>
        )}
        {active === "orders" && (
          <section className="customer-page">
            <PageIntro eyebrow="PESANAN" title="Riwayat pesanan" text="Pesanan Anda akan tampil di sini setelah backend order dan aturan akses per akun siap." />
            <EmptyCard title="Belum ada riwayat" text="Belum ada data pesanan untuk ditampilkan. Tidak ada pesanan contoh atau statistik rekaan." />
          </section>
        )}
        {active === "chat" && (
          <section className="customer-page">
            <PageIntro eyebrow="CHAT" title="Percakapan layanan" text="Chat hanya akan tersedia setelah backend percakapan dan aturan participant terverifikasi." />
            <EmptyCard title="Chat belum tersedia" text="Tidak ada percakapan dummy. Akses chat akan dibuka setelah backend aman siap." />
          </section>
        )}
        {active === "account" && (
          <section className="customer-page customer-account-page">
            <PageIntro eyebrow="AKUN PELANGGAN" title="Profil Anda" text="Informasi ini berasal dari sesi login dan profil akun yang terverifikasi." />
            <section className="zv-panel customer-account-panel">
              <Profile user={user} profile={profile} />
              <p className="customer-account-note">Perubahan role dan status akun dikelola oleh backend yang dipercaya.</p>
              <button className="zv-button danger" type="button" onClick={onLogout}>Keluar</button>
            </section>
          </section>
        )}
      </main>
      <RoleNav mobile items={NAV} active={active} onSelect={setActive} />
      <AppFooter />
    </div>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <header className="customer-page-intro">
      <span className="zv-kicker">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </header>
  );
}

function ServiceShortcut({ service, onSelect }) {
  return (
    <article className="customer-shortcut">
      <div className="customer-shortcut-topline">
        <span className={`zv-service-status ${service.statusClass}`}>{service.status}</span>
        <span className="customer-shortcut-mark" aria-hidden="true">{service.id === "setrika" ? "S" : "J"}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <button className="zv-button light" type="button" onClick={onSelect}>{service.action}</button>
    </article>
  );
}

function QuickAction({ title, text, icon, onClick }) {
  return (
    <button className="customer-quick-action" type="button" onClick={onClick}>
      <span className="customer-quick-action-icon" aria-hidden="true">{icon}</span>
      <span><strong>{title}</strong><small>{text}</small></span>
      <span aria-hidden="true">→</span>
    </button>
  );
}

export function RoleHeader({ title, user, onAccount }) {
  return (
    <header className="zv-role-header">
      <a href="#home" className="zv-role-logo">
        <img src="/images/logo-zv-zeevanna.svg" alt="" />
        <span><b>Zeevanna</b><small>{title}</small></span>
      </a>
      <button type="button" className="zv-role-avatar" onClick={onAccount} aria-label={`Akun ${user}`}>
        {(user || "P").charAt(0).toUpperCase()}
      </button>
    </header>
  );
}

export function RoleNav({ items = [], active, onSelect, mobile = false }) {
  const resolveIcon = (item) => {
    if (item?.icon) return item.icon;
    const key = String(item?.id || item?.key || item?.label || "").toLowerCase();
    if (key.includes("home") || key.includes("beranda")) return "⌂";
    if (key.includes("msg") || key.includes("pesan") || key.includes("order_form")) return "+";
    if (key.includes("order") || key.includes("pesanan")) return "◫";
    if (key.includes("chat")) return "💬";
    if (key.includes("acc") || key.includes("akun") || key.includes("profil")) return "◉";
    return "•";
  };

  return (
    <nav
      className={mobile ? "zv-role-nav zv-role-nav-mobile" : "zv-role-nav"}
      aria-label="Navigasi Ruang Pelanggan"
    >
      {(Array.isArray(items) ? items : []).map((item) => {
        const key = item.id || item.key || item.label;
        const isActive = active === key;
        const label = item.label || item.title || key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect && onSelect(key)}
            aria-current={isActive ? "page" : undefined}
            className={isActive ? "zv-role-nav-btn is-active" : "zv-role-nav-btn"}
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "3px",
              minWidth: "56px",
              padding: "6px 8px",
              borderRadius: "10px",
              overflow: "visible",
            }}
          >
            <span
              className="zv-role-nav-icon"
              aria-hidden="true"
              style={{
                fontSize: "16px",
                lineHeight: 1.15,
                display: "inline-block",
                minHeight: "18px",
              }}
            >
              {resolveIcon(item)}
            </span>
            <span
              className="zv-role-nav-label"
              style={{
                fontSize: "11px",
                lineHeight: 1.2,
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export function EmptyCard({ title, text, action, onAction }) {
  return (
    <section className="zv-empty-card">
      <span className="zv-empty-icon">◌</span>
      <h2>{title}</h2>
      <p>{text}</p>
      {action && <button className="zv-button light" type="button" onClick={onAction}>{action}</button>}
    </section>
  );
}

export function Profile({ user, profile }) {
  return (
    <div className="zv-profile">
      <div className="zv-profile-avatar">{(profile?.displayName || user?.displayName || "P").charAt(0).toUpperCase()}</div>
      <div>
        <strong>{profile?.displayName || user?.displayName || "Profil"}</strong>
        <span>{profile?.email || user?.email || "Email belum tersedia"}</span>
        <span>{profile?.phone || "Kontak belum tersedia"}</span>
      </div>
      </div>
    
  );
}


