import { filterCustomerOrders } from "../utils/zeevannaFilter.js";
import { useEffect, useState } from "react";
import {
  fetchCustomerOrders,
  createCustomerIronOrder,
} from "../services/customerOrders.js";
import AppFooter from "./AppFooter.jsx";
import LogoZeevanna, { RunningTextBanner } from "./LogoZeevanna.jsx";

const ACTIVE_PILOT_SERVICE = {
  id: "iron",
  name: "Setrika (Jasa Setrika)",
  zone: "Pilot Zona 1 • Kabupaten Pandeglang",
  desc: "Layanan setrika rapi harian untuk area Pilot Zona 1 Kabupaten Pandeglang.",
  statusLabel: "Aktif di Zona 1",
};

const PREVIEW_SERVICES = [
  { id: "jek", name: "Zeevanna jek", note: "Tarif per jarak • Settlement harian" },
  { id: "laundry", name: "Laundry", note: "Preview layanan • Cuci & lipat" },
  { id: "cleaning", name: "Cleaning service", note: "Preview layanan • Kebersihan ruang" },
  { id: "other", name: "Lainnya", note: "Layanan pendukung lokal" },
];

export default function CustomerDashboard({ user, onLogout }) {
  const [tab, setTab] = useState("beranda");
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [district, setDistrict] = useState("Kec. Pandeglang");
  const [phone, setPhone] = useState("");
  const [pickupNote, setPickupNote] = useState("");
  const [scheduleSlot, setScheduleSlot] = useState("Besok Pagi (08:00 - 11:00)");
  const [feedback, setFeedback] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const customerLabel =
    user?.displayName || user?.email || "Pelanggan Zeevanna";

  useEffect(() => {
    let active = true;
    async function loadOrders() {
      if (!user?.uid) return;
      setLoadingOrders(true);
      const rows = await fetchCustomerOrders(user);
      if (active) {
        setOrders(rows);
        setLoadingOrders(false);
      }
    }
    loadOrders();
    return () => {
      active = false;
    };
  }, [user]);

  const handleCreateIronOrder = async (e) => {
    e.preventDefault();
    setFeedback("");
    setErrorMsg("");
    setSubmitting(true);
    try {
      const created = await createCustomerIronOrder(user, {
        customerName: customerLabel,
        phone,
        district,
        address: pickupNote.trim(),
        schedule: scheduleSlot,
      });
      setOrders((prev) => [created, ...prev]);
      setPickupNote("");
      setFeedback(`Pesanan ${created.orderCode} tersimpan dan masuk ke Aktivitas.`);
      setTab("aktivitas");
    } catch (err) {
      setErrorMsg(`Gagal menyimpan pesanan (${err?.code || "error"}).`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="zv-landing-page zv-superapp-skin">
      <header className="zv-sa-header">
        <div className="zv-sa-brand-row">
          <a
            className="zv-brand-link"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setTab("beranda");
            }}
          >
            <LogoZeevanna subtitle="Digital & Service" />
          </a>
          <span className="zv-hero-kicker">{ACTIVE_PILOT_SERVICE.zone}</span>
        </div>
      </header>

      <RunningTextBanner />

      <main className="zv-sa-main" id="top">
        <section className="zv-hero-banner-card" aria-label="Salam pelanggan">
          <h1 className="zv-hero-title">Halo, {customerLabel}</h1>
          <p className="zv-hero-sub">
            Status akun: <strong>active</strong>. Layanan publik yang sedang dibuka penuh saat ini adalah{" "}
            <strong>{ACTIVE_PILOT_SERVICE.name}</strong> di{" "}
            <strong>{ACTIVE_PILOT_SERVICE.zone}</strong>.
          </p>
        </section>

        <div className="zv-top-segmented" role="tablist" aria-label="Navigasi halaman pelanggan">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "beranda"}
            className={tab === "beranda" ? "is-active" : ""}
            onClick={() => setTab("beranda")}
          >
            Layanan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "aktivitas"}
            className={tab === "aktivitas" ? "is-active" : ""}
            onClick={() => setTab("aktivitas")}
          >
            Aktivitas ({orders.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "santai"}
            className={tab === "santai" ? "is-active" : ""}
            onClick={() => setTab("santai")}
          >
            Ruang Santai
          </button>
        </div>

        {tab === "beranda" && (
          <>
            <section className="zv-auth-card" aria-label="Pemesanan Setrika Zona 1">
              <div className="zv-profile-head-card">
                <div className="zv-profile-greeting">
                  <strong>{ACTIVE_PILOT_SERVICE.name}</strong>
                  <span>
                    {ACTIVE_PILOT_SERVICE.statusLabel} • {ACTIVE_PILOT_SERVICE.desc}
                  </span>
                </div>
              </div>

              <form className="zv-form-stack" onSubmit={handleCreateIronOrder}>
                <label className="zv-input-group">
                  <span>No. HP / WhatsApp</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 0856..."
                    required
                  />
                </label>

                <label className="zv-input-group">
                  <span>Kecamatan (Pilot Zona 1)</span>
                  <select value={district} onChange={(e) => setDistrict(e.target.value)}>
                    <option value="Kec. Pandeglang">Kec. Pandeglang</option>
                    <option value="Kec. Majasari">Kec. Majasari</option>
                    <option value="Kec. Karangtanjung">Kec. Karangtanjung</option>
                    <option value="Kec. Cadasari">Kec. Cadasari</option>
                    <option value="Kec. Koroncong">Kec. Koroncong</option>
                    <option value="Kec. Kaduhejo">Kec. Kaduhejo</option>
                  </select>
                </label>

                <label className="zv-input-group">
                  <span>Jadwal Penjemputan / Layanan</span>
                  <select
                    value={scheduleSlot}
                    onChange={(e) => setScheduleSlot(e.target.value)}
                  >
                    <option value="Besok Pagi (08:00 - 11:00)">Besok Pagi (08:00 - 11:00)</option>
                    <option value="Besok Siang (13:00 - 16:00)">Besok Siang (13:00 - 16:00)</option>
                    <option value="Besok Sore (16:00 - 19:00)">Besok Sore (16:00 - 19:00)</option>
                  </select>
                </label>

                <label className="zv-input-group">
                  <span>Alamat / Catatan Titik Layanan</span>
                  <input
                    type="text"
                    value={pickupNote}
                    onChange={(e) => setPickupNote(e.target.value)}
                    placeholder="Contoh: Kp. Batur, patokan rumah..."
                    required
                  />
                </label>

                {errorMsg && (
                  <p className="zv-alert is-error" role="alert">
                    {errorMsg}
                  </p>
                )}
                {feedback && (
                  <p className="zv-alert is-success" role="status">
                    {feedback}
                  </p>
                )}

                <button type="submit" className="zv-submit-btn" disabled={submitting}>
                  {submitting ? "Menyimpan Pesanan…" : "Ajukan Pesanan Setrika"}
                </button>
              </form>
            </section>

            <section className="zv-profile-sheet" aria-label="Pratinjau layanan lainnya">
              <div className="zv-profile-greeting">
                <strong>Layanan Lainnya (Preview &amp; Informasi)</strong>
                <span>Layanan berikut ditampilkan sebagai pratinjau/informasi alur ekosistem</span>
              </div>

              <div className="zv-five-grid">
                {PREVIEW_SERVICES.map((item) => (
                  <div key={item.id} className="zv-five-item">
                    <span className="zv-five-title">{item.name}</span>
                    <span className="zv-five-note">{item.note}</span>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {tab === "aktivitas" && (
          <section className="zv-profile-sheet" aria-label="Daftar aktivitas pesanan">
            <div className="zv-profile-greeting">
              <strong>Aktivitas Pesanan</strong>
              <span>Riwayat pesanan aktif milik akun Anda</span>
            </div>

            {loadingOrders ? (
              <p className="zv-hero-sub">Memuat riwayat pesanan…</p>
            ) : orders.length === 0 ? (
              <p className="zv-hero-sub">Belum ada pesanan tercatat untuk akun ini.</p>
            ) : (
              <div className="zv-menu-list-card">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="zv-menu-row"
                    style={{ height: "auto", padding: "10px 12px" }}
                  >
                    <div>
                      <strong>{ord.orderCode || ord.id}</strong> — {ord.service}
                      <div style={{ fontSize: "11px", color: "#554950" }}>
                        {ord.schedule} {ord.address || ord.note ? `• ${ord.address || ord.note}` : ""}
                      </div>
                    </div>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#6D1D3A" }}>
                      {ord.orderStatus || ord.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {tab === "santai" && (
          <section className="zv-profile-sheet" aria-label="Ruang Santai">
            <div className="zv-profile-greeting">
              <strong>Ruang Santai</strong>
              <span>Area informasi layanan harian &amp; panduan penggunaan akun di Zeevanna Digital &amp; Service.</span>
            </div>
            <div className="zv-hero-banner-card">
              <p className="zv-hero-sub">
                Saat ini layanan publik yang dibuka untuk pemesanan pelanggan adalah{" "}
                <strong>Setrika</strong> di <strong>Pilot Zona 1 Kabupaten Pandeglang</strong>.
              </p>
              <p className="zv-hero-sub">
                Untuk layanan <strong>Zeevanna jek</strong>, sistem dirancang dengan tarif berbasis jarak dan penyelesaian harian (*settlement* harian).
              </p>
            </div>
          </section>
        )}

        <section className="zv-profile-sheet" aria-label="Pengaturan akun">
          <div className="zv-profile-head-card">
            <div className="zv-profile-greeting">
              <strong>Profil &amp; Sesi Akun</strong>
              <span>{user?.email || "Sesi pelanggan aktif"}</span>
            </div>
          </div>
          {onLogout && (
            <button
              type="button"
              className="zv-btn-secondary"
              style={{ height: "38px", borderRadius: "10px" }}
              onClick={onLogout}
            >
              Keluar dari Akun
            </button>
          )}
        </section>

        <AppFooter />
      </main>

      <nav className="zv-bottom-nav" aria-label="Navigasi bawah pelanggan">
        <button
          type="button"
          className={tab === "beranda" ? "is-active" : ""}
          onClick={() => setTab("beranda")}
        >
          <span>Layanan</span>
        </button>
        <button
          type="button"
          className={tab === "aktivitas" ? "is-active" : ""}
          onClick={() => setTab("aktivitas")}
        >
          <span>Aktivitas</span>
        </button>
        <button
          type="button"
          className="zv-center-fab"
          aria-label="Pesan Setrika"
          onClick={() => setTab("beranda")}
        >
          <span>+</span>
        </button>
        <button
          type="button"
          className={tab === "santai" ? "is-active" : ""}
          onClick={() => setTab("santai")}
        >
          <span>Santai</span>
        </button>
      </nav>
    </div>
  );
}
