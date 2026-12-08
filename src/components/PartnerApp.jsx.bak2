import { useState } from "react";
import { EmptyCard, Profile, RoleHeader, RoleNav } from "./CustomerApp.jsx";
import AppFooter from "./AppFooter.jsx";
import "../styles/role-apps.css";

const NAV = [
  { id: "home", label: "Beranda", icon: "⌂" },
  { id: "tasks", label: "Tugas", icon: "▤" },
  { id: "chat", label: "Chat", icon: "◌" },
  { id: "income", label: "Pendapatan", icon: "◇" },
  { id: "account", label: "Akun", icon: "◉" },
];

function verificationLabel(status) {
  if (status === "verified") return "Terverifikasi";
  if (status === "pending") return "Menunggu verifikasi";
  if (status === "rejected") return "Verifikasi ditolak";
  return "Status verifikasi belum tersedia";
}

export function PartnerPendingScreen({ profile, onLogout }) {
  const status = verificationLabel(profile?.verificationStatus);
  return (
    <div className="zv-role-app partner-app">
      <RoleHeader title="Portal Mitra" user={profile?.displayName || "Mitra"} onAccount={onLogout} />
      <main className="zv-role-main">
        <section className="zv-panel partner-verification-panel">
          <span className="zv-kicker">STATUS AKUN MITRA</span>
          <h1>{status}</h1>
          <p>Akses operasional mitra mengikuti status verifikasi akun.</p>
          <Profile user={{ displayName: profile?.displayName, email: profile?.email }} profile={profile} />
          <button className="zv-button danger" type="button" onClick={onLogout}>Keluar</button>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}

export default function PartnerApp({ user, profile, onLogout }) {
  const [active, setActive] = useState("home");
  const name = profile?.displayName || user.displayName || "Mitra";
  const verificationStatus = verificationLabel(profile?.verificationStatus);

  return (
    <div className="zv-role-app partner-app">
      <RoleHeader title="Portal Operasional Mitra" user={name} onAccount={() => setActive("account")} />
      <RoleNav items={NAV} active={active} onSelect={setActive} />
      <main className="zv-role-main">
        {active === "home" && (
          <>
            <section className="zv-welcome partner-welcome">
              <span className="zv-kicker">DASHBOARD OPERASIONAL</span>
              <h1>Selamat bertugas, {name}</h1>
              <p>Ruang kerja mitra Zeevanna untuk informasi operasional akun Anda.</p>
              <div className="partner-verification-status" role="status">
                <span>Status verifikasi mitra</span>
                <strong>{verificationStatus}</strong>
              </div>
            </section>
            <section className="zv-panel partner-operations-note">
              <span className="zv-kicker">INFORMASI OPERASIONAL</span>
              <h2>Data tugas dan pendapatan</h2>
              <p>Informasi operasional akan muncul setelah backend terkait siap. Belum ada data tugas atau pendapatan untuk ditampilkan.</p>
            </section>
          </>
        )}
        {active === "tasks" && <EmptyCard title="Tugas" text="Daftar tugas belum tersedia. Tugas akan ditampilkan setelah backend dan akses khusus akun mitra siap." />}
        {active === "chat" && <EmptyCard title="Chat operasional" text="Chat belum tersedia. Fitur ini menunggu backend percakapan dan aturan akses yang terverifikasi." />}
        {active === "income" && <EmptyCard title="Pendapatan" text="Ringkasan pendapatan belum tersedia hingga backend settlement siap. Tidak ada nominal rekaan." />}
        {active === "account" && (
          <section className="zv-panel partner-account-panel">
            <span className="zv-kicker">PROFIL MITRA</span>
            <h1>Akun</h1>
            <Profile user={user} profile={profile} />
            <dl className="zv-partner-details">
              <dt>Status verifikasi</dt><dd>{verificationStatus}</dd>
              <dt>Jenis mitra</dt><dd>{profile?.partnerType || "Belum tersedia"}</dd>
              <dt>Wilayah operasional</dt><dd>{profile?.operatingDistrict || "Belum tersedia"}</dd>
            </dl>
            <button className="zv-button danger" type="button" onClick={onLogout}>Keluar</button>
          </section>
        )}
      </main>
      <RoleNav mobile items={NAV} active={active} onSelect={setActive} />
      <AppFooter />
    </div>
  );
}
