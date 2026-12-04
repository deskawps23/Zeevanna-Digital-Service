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
    title: "Jasa Setrika",
    status: "AKTIF • PILOT ZONA 1",
    statusClass: "active",
    description: "Isi kebutuhan setrika Anda untuk melihat pratinjau layanan.",
    action: "Buka pratinjau",
  },
  {
    id: "jek",
    title: "Zeevanna Jek",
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

  return (
    <div className="zv-role-app customer-app">
      <RoleHeader title="Ruang Pelanggan" user={name} onAccount={() => setActive("account")} />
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
                <button className="zv-button" type="button" onClick={() => setActive("message")}>Buat pratinjau</button>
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

export function RoleNav({ items, active, onSelect, mobile = false }) {
  return (
    <nav className={`zv-role-nav ${mobile ? "mobile" : "desktop"}`} aria-label="Navigasi aplikasi">
      {items.map((item) => (
        <button key={item.id} type="button" className={active === item.id ? "active" : ""} onClick={() => onSelect(item.id)}>
          <span>{item.icon}</span>{mobile ? <small>{item.label}</small> : item.label}
        </button>
      ))}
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
