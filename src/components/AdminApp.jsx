import AppFooter from "./AppFooter.jsx";

export default function AdminApp({ user, onLogout }) {
  return (
    <div className="zv-safe-screen">
      <main>
        <section className="zv-panel">
          <span className="zv-kicker">ASAS • ZEEVANNA</span>
          <h1>Super Admin</h1>
          <p>Authority administratif terverifikasi melalui Firebase.</p>

          {user?.email && (
            <p>
              Akun: <strong>{user.email}</strong>
            </p>
          )}

          <button className="zv-button danger" onClick={onLogout}>
            Keluar
          </button>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
