import { useState } from "react";
import CustomerOrderPreview from "../CustomerOrderPreview.jsx";
import "../styles/role-apps.css";

const NAV = [
  { id: "home", label: "Beranda", icon: "⌂" },
  { id: "message", label: "Pesan", icon: "+" },
  { id: "orders", label: "Pesanan", icon: "▤" },
  { id: "chat", label: "Chat", icon: "◌" },
  { id: "account", label: "Akun", icon: "◉" },
];

export default function CustomerApp({ user, profile, onLogout }) {
  const [active, setActive] = useState("home");
  const name = profile?.displayName || user.displayName || "Pelanggan";

  return (
    <div className="zv-role-app customer-app">
      <RoleHeader title="Ruang Pelanggan" user={name} onAccount={() => setActive("account")} />
      <RoleNav items={NAV} active={active} onSelect={setActive} />
      <main className="zv-role-main">
        {active === "home" && (
          <>
            <section className="zv-welcome customer-welcome">
              <span className="zv-kicker">BERANDA PELANGGAN</span>
              <h1>Halo, {name} 👋</h1>
              <p>Temukan layanan yang sesuai kebutuhan Anda.</p>
              <button className="zv-button" type="button" onClick={() => setActive("message")}>Buat Pesanan</button>
            </section>
            <h2 className="zv-section-title">Layanan Zeevanna</h2>
            <div className="zv-service-grid">
              <article className="zv-service-card">
                <span className="zv-service-status active">AKTIF • PILOT ZONA 1</span>
                <h3>Jasa Setrika</h3>
                <p>Rapi dan higienis untuk kebutuhan pakaian Anda.</p>
                <strong>Rp 5.000/kg</strong>
                <button className="zv-button light" type="button" onClick={() => setActive("message")}>Mulai</button>
              </article>
              <article className="zv-service-card">
                <span className="zv-service-status preview">PRATINJAU</span>
                <h3>Zeevanna Jek</h3>
                <p>Informasi layanan tersedia; pemesanan belum diaktifkan.</p>
                <strong>Belum tersedia untuk order</strong>
              </article>
            </div>
            <EmptyCard title="Pesanan Anda" text="Riwayat pesanan tersedia setelah backend order dan aturan kepemilikan diuji." action="Buat Pesanan" onAction={() => setActive("message")} />
          </>
        )}
        {active === "message" && <CustomerOrderPreview />}
        {active === "orders" && <EmptyCard title="Pesanan" text="Belum ada riwayat yang dapat ditampilkan. Akses order per customerUid menunggu Firestore Rules dan backend terverifikasi." />}
        {active === "chat" && <EmptyCard title="Chat" text="Percakapan bantuan/order belum tersedia. Chat realtime memerlukan Firestore Rules teruji dan layanan percakapan." />}
        {active === "account" && (
          <section className="zv-panel">
            <span className="zv-kicker">AKUN PELANGGAN</span>
            <h1>Akun</h1>
            <Profile user={user} profile={profile} />
            <button className="zv-button danger" type="button" onClick={onLogout}>Keluar</button>
          </section>
        )}
      </main>
      <RoleNav mobile items={NAV} active={active} onSelect={setActive} />
    </div>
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
      <div className="zv-profile-avatar">{(profile?.displayName || user.displayName || "P").charAt(0).toUpperCase()}</div>
      <div>
        <strong>{profile?.displayName || user.displayName || "Profil"}</strong>
        <span>{profile?.email || user.email || "Email belum tersedia"}</span>
        <span>{profile?.phone || "Kontak belum tersedia"}</span>
      </div>
    </div>
  );
}
