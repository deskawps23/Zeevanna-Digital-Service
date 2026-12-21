import { useState } from "react";
import App from "./App.jsx";
import "./styles/customer-home.css";

const NAV_ITEMS = [
  { id: "home", label: "Beranda", icon: "⌂" },
  { id: "orders", label: "Pesanan Saya", icon: "▤" },
  { id: "create", label: "Buat Pesanan", icon: "+" },
  { id: "payments", label: "Pembayaran", icon: "◇" },
  { id: "account", label: "Akun", icon: "◉" },
];

export default function CustomerHome({ user, onLogout }) {
  const [active, setActive] = useState("home");
  const displayName = user.displayName?.trim();
  const greetingName = displayName || user.email?.split("@")[0] || "Pelanggan";

  const openCatalog = (create = false) => {
    setActive("catalog");
    if (create) {
      window.setTimeout(() => document.querySelector(".zv-customer-catalog")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
  };

  return (
    <div className="zv-customer-app">
      <header className="zv-customer-header">
        <a className="zv-customer-brand" href="#customer-home" onClick={(event) => { event.preventDefault(); setActive("home"); }}>
          <img src="/images/logo-zv-zeevanna.svg" alt="" />
          <span><strong>Zeevanna</strong><small>Ruang pelanggan</small></span>
        </a>
        <button type="button" className="zv-customer-profile-shortcut" onClick={() => setActive("account")} aria-label="Buka akun pelanggan">
          <span>{(displayName || user.email || "P").charAt(0).toUpperCase()}</span>
        </button>
      </header>

      <nav className="zv-customer-nav zv-customer-nav-top" aria-label="Navigasi pelanggan">
        {NAV_ITEMS.map((item) => <button key={item.id} type="button" className={active === item.id ? "active" : ""} onClick={() => item.id === "create" ? openCatalog(true) : setActive(item.id)}><span aria-hidden="true">{item.icon}</span>{item.label}</button>)}
      </nav>

      <main className="zv-customer-main">
        {active === "home" && (
          <>
            <section className="zv-customer-welcome">
              <div><span className="zv-customer-kicker">AREA PELANGGAN</span><h1>Halo, {greetingName} 👋</h1><p>Selamat datang di ruang pelanggan Zeevanna. Jelajahi layanan dan kelola kebutuhan Anda dari sini.</p></div>
              <div className="zv-customer-welcome-mark" aria-hidden="true">Z</div>
            </section>
            <section className="zv-customer-summary" aria-label="Ringkasan akun pelanggan">
              <div><span className="zv-customer-kicker">AKUN PELANGGAN</span><h2>Ringkasan akun</h2><p>{user.email || "Email akun tidak tersedia"}</p></div>
              <span className="zv-customer-auth-badge">● Terautentikasi</span>
              <p className="zv-customer-honest-note">Ringkasan pesanan akan tersedia setelah penyimpanan pesanan terhubung dengan aman ke akun Firebase Anda.</p>
            </section>
            <section className="zv-customer-action-grid" aria-label="Akses cepat">
              <button type="button" className="zv-customer-action-card primary" onClick={() => openCatalog(true)}><span className="zv-customer-action-icon">＋</span><strong>Buat Pesanan</strong><small>Pilih layanan untuk melihat form dan pratinjau</small><span className="zv-customer-action-arrow">→</span></button>
              <button type="button" className="zv-customer-action-card" onClick={() => openCatalog(false)}><span className="zv-customer-action-icon">⌕</span><strong>Jelajahi Layanan</strong><small>Buka katalog layanan Zeevanna</small><span className="zv-customer-action-arrow">→</span></button>
            </section>
<<<<<<< HEAD
            <section className="zv-customer-info-card"><div><span className="zv-customer-kicker">LAYANAN ZEEVANNA</span><h2>Mulai dari kebutuhan Anda</h2><p>Jasa Setrika tersedia di Pilot Zona 1. Layanan lainnya tetap ditandai sesuai status operasionalnya.</p></div><button type="button" onClick={() => openCatalog(false)}>Lihat katalog</button></section>
=======
            <section className="zv-customer-info-card"><div><span className="zv-customer-kicker">LAYANAN ZEEVANNA</span><h2>Mulai dari kebutuhan Anda</h2><p>Zee Trika tersedia di Pilot Zona 1. Layanan lainnya tetap ditandai sesuai status operasionalnya.</p></div><button type="button" onClick={() => openCatalog(false)}>Lihat katalog</button></section>
>>>>>>> origin/main
          </>
        )}

        {active === "orders" && <section className="zv-customer-empty"><span className="zv-customer-empty-icon">▤</span><span className="zv-customer-kicker">RIWAYAT PELANGGAN</span><h1>Pesanan Saya</h1><p>Belum ada riwayat pesanan yang dapat ditampilkan. Backend saat ini belum menyediakan daftar order yang dapat difilter dan diamankan berdasarkan UID akun Firebase.</p><button type="button" onClick={() => openCatalog(true)}>Jelajahi layanan</button></section>}

<<<<<<< HEAD
        {active === "payments" && <section className="zv-customer-empty"><span className="zv-customer-empty-icon">◇</span><span className="zv-customer-kicker">PEMBAYARAN</span><h1>Pembayaran</h1><p>Informasi pembayaran akan tersedia setelah ada pesanan valid yang tercatat. Belum ada pembayaran atau metode QRIS Zeevanna Digital & Service yang ditampilkan.</p><button type="button" onClick={() => setActive("orders")}>Lihat Pesanan Saya</button></section>}
=======
        {active === "payments" && <section className="zv-customer-empty"><span className="zv-customer-empty-icon">◇</span><span className="zv-customer-kicker">PEMBAYARAN</span><h1>Pembayaran</h1><p>Informasi pembayaran akan tersedia setelah ada pesanan valid yang tercatat. Belum ada pembayaran atau metode QRIS yang ditampilkan.</p><button type="button" onClick={() => setActive("orders")}>Lihat Pesanan Saya</button></section>}
>>>>>>> origin/main

        {active === "account" && <section className="zv-customer-account-page"><span className="zv-customer-kicker">PENGATURAN AKUN</span><h1>Akun</h1><div className="zv-customer-account-card"><span className="zv-customer-large-avatar">{(displayName || user.email || "P").charAt(0).toUpperCase()}</span><div><strong>{displayName || "Pelanggan Zeevanna"}</strong><span>{user.email || "Email tidak tersedia"}</span><small>Akun Firebase terverifikasi untuk sesi ini</small></div></div><div className="zv-customer-account-details"><div><span>Nama profil</span><strong>{displayName || "Belum diatur"}</strong></div><div><span>Email akun</span><strong>{user.email || "Tidak tersedia"}</strong></div></div><p className="zv-customer-honest-note">Informasi akun diambil dari sesi Firebase Authentication. Profil tambahan dapat dikelola setelah backend profil tersedia.</p><button type="button" className="zv-customer-logout" onClick={onLogout}>Keluar dari akun</button></section>}

        {active === "catalog" && <section className="zv-customer-catalog"><div className="zv-customer-catalog-heading"><span className="zv-customer-kicker">KATALOG ZEEVANNA</span><h1>{"Layanan & pratinjau"}</h1><p>Pilih layanan untuk membuka detail, mengisi form, dan melihat pratinjau. Status operasional layanan tetap mengikuti katalog.</p><button type="button" onClick={() => setActive("home")}>← Kembali ke Beranda pelanggan</button></div><App /></section>}
      </main>

      <nav className="zv-customer-nav zv-customer-nav-mobile" aria-label="Navigasi pelanggan mobile">
        {NAV_ITEMS.map((item) => <button key={item.id} type="button" className={active === item.id ? "active" : ""} onClick={() => item.id === "create" ? openCatalog(true) : setActive(item.id)}><span aria-hidden="true">{item.icon}</span><small>{item.label}</small></button>)}
      </nav>
    </div>
  );
}
