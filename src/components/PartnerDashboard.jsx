python3 - <<'PY'
import { filterPartnerRequests } from "../utils/zeevannaFilter.js";
from pathlib import Path

code = """import { useEffect, useState } from "react";
import {
  fetchOpenCustomerRequests,
  updateOrderProgressByPartner,
  fetchPartnerApplications,
  submitPartnerApplication,
} from "../services/partnerPortal.js";
import AppFooter from "./AppFooter.jsx";
import LogoZeevanna, { RunningTextBanner } from "./LogoZeevanna.jsx";

const NEXT_STATUS_FLOW = {
  "Menunggu Konfirmasi": "Diterima Mitra",
  "Diterima Mitra": "Diproses",
  "Diproses": "Selesai",
};

const STARTER_KIT_ITEMS = [
  {
    code: "SK-01",
    title: "SOP Layanan Harian & Kerapian",
    desc: "Panduan penerimaan, pengerjaan Jasa Setrika di Pilot Zona 1 Pandeglang, serah terima, dan pembaruan status pesanan.",
  },
  {
    code: "SK-02",
    title: "Skema Kerja & Settlement Harian",
    desc: "Untuk Zeevanna jek berlaku tarif berbasis jarak dengan penyelesaian (settlement) harian. Rincian bagi hasil bersifat rahasia (khusus Super Admin & CFO).",
  },
  {
    code: "SK-03",
    title: "Alur Komunikasi & Admin Rekrutmen",
    desc: "Koordinasi verifikasi dan aktivasi akun (status active) melalui Admin Rekrutmen / HRD serta kanal WA resmi.",
  },
];

export default function PartnerDashboard({ user, onLogout, onSwitchToCustomer }) {
  const [tab, setTab] = useState("tugas");
  const [requests, setRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [updatingId, setUpdatingId] = useState("");

  const [applications, setApplications] = useState([]);
  const [loadingApps, setLoadingApps] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [form, setForm] = useState({
    partnerName: user?.displayName || "",
    phone: "",
    roleType: "ironing",
    district: "Kec. Pandeglang",
    address: "",
    vehicleType: "",
    plateNumber: "",
    agreePks: false,
    consent: false,
  });

  const setField = (key) => (e) =>
    setForm((prev) => ({
      ...prev,
      [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  const loadWorkspaceData = async () => {
    setLoadingRequests(true);
    const reqRows = await fetchOpenCustomerRequests();
    setRequests(filterPartnerRequests(reqRows));
    setLoadingRequests(false);

    if (user?.uid) {
      setLoadingApps(true);
      const appRows = await fetchPartnerApplications(user);
      setApplications(appRows);
      setLoadingApps(false);
    }
  };

  useEffect(() => {
    let alive = true;
    async function init() {
      setLoadingRequests(true);
      const reqRows = await fetchOpenCustomerRequests();
      if (!alive) return;
      setRequests(filterPartnerRequests(reqRows));
      setLoadingRequests(false);

      if (user?.uid) {
        setLoadingApps(true);
        const appRows = await fetchPartnerApplications(user);
        if (!alive) return;
        setApplications(appRows);
        setLoadingApps(false);
      }
    }
    init();
    return () => {
      alive = false;
    };
  }, [user]);

  const handleAdvanceStatus = async (reqItem) => {
    const currentStatus = reqItem.orderStatus || reqItem.status || "Menunggu Konfirmasi";
    const nextStatus = NEXT_STATUS_FLOW[currentStatus];
    if (!nextStatus || !reqItem.id) return;

    setErrorMsg("");
    setFeedback("");
    setUpdatingId(reqItem.id);
    try {
      await updateOrderProgressByPartner(reqItem.id, nextStatus, user);
      setRequests((prev) =>
        prev.map((row) =>
          row.id === reqItem.id ? { ...row, orderStatus: nextStatus } : row
        )
      );
      setFeedback(`Status permintaan ${reqItem.orderCode || reqItem.id} diperbarui ke "${nextStatus}".`);
    } catch (err) {
      setErrorMsg(`Gagal memperbarui status (${err?.code || "error"}).`);
    } finally {
      setUpdatingId("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback("");
    setErrorMsg("");

    if (!form.agreePks) {
      return setErrorMsg("Setujui poin Perjanjian Kerja Sama (PKS) terlebih dahulu.");
    }
    if (!form.consent) {
      return setErrorMsg("Centang persetujuan pemrosesan data mitra terlebih dahulu.");
    }

    setSubmitting(true);
    try {
      const created = await submitPartnerApplication(user, {
        ...form,
        pksAccepted: true,
        pksAcceptedAt: new Date().toISOString(),
      });
      setApplications((prev) => [created, ...prev]);
      setForm((prev) => ({
        ...prev,
        address: "",
        vehicleType: "",
        plateNumber: "",
        agreePks: false,
        consent: false,
      }));
      setFeedback(
        `Pengajuan ${created.partnerCode} terkirim ke Admin Rekrutmen (${created.verificationStatus}).`
      );
      setTab("mitra");
    } catch (err) {
      setErrorMsg(`Gagal mengirim pengajuan (${err?.code || "error"}).`);
    } finally {
      setSubmitting(false);
    }
  };

  const mitraLabel = user?.displayName || user?.email || "Mitra Zeevanna";

  return (
    <div className="zv-landing-page zv-superapp-skin">
      <header className="zv-sa-header">
        <div className="zv-sa-brand-row">
          <a
            className="zv-brand-link"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setTab("tugas");
            }}
          >
            <LogoZeevanna subtitle="Digital & Service" />
          </a>
          <span className="zv-hero-kicker">ZONA 1 • PANDEGLANG</span>
        </div>
      </header>

      <RunningTextBanner />

      <main className="zv-sa-main" id="top">
        <section className="zv-hero-banner-card" aria-label="Ringkasan mitra">
          <h1 className="zv-hero-title">Portal Mitra — {mitraLabel}</h1>
          <p className="zv-hero-sub">
            Fokus operasional publik saat ini pada <strong>Jasa Setrika</strong> di{" "}
            <strong>Pilot Zona 1 Kabupaten Pandeglang</strong> serta dukungan mitra{" "}
            <strong>Zeevanna jek</strong> (tarif berbasis jarak &amp; <em>settlement</em> harian).
          </p>
        </section>

        <div className="zv-top-segmented" role="tablist" aria-label="Menu halaman mitra">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "tugas"}
            className={tab === "tugas" ? "is-active" : ""}
            onClick={() => setTab("tugas")}
          >
            Permintaan ({filterPartnerRequests(requests).length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "mitra"}
            className={tab === "mitra" ? "is-active" : ""}
            onClick={() => setTab("mitra")}
          >
            E-Form &amp; Status ({applications.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "kit"}
            className={tab === "kit" ? "is-active" : ""}
            onClick={() => setTab("kit")}
          >
            PKS &amp; Kit
          </button>
        </div>

        {feedback && (
          <p className="zv-alert is-success" role="status">
            {feedback}
          </p>
        )}
        {errorMsg && (
          <p className="zv-alert is-error" role="alert">
            {errorMsg}
          </p>
        )}

        {tab === "tugas" && (
          <section className="zv-profile-sheet" aria-label="Daftar permintaan pelanggan">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
              }}
            >
              <div className="zv-profile-greeting">
                <strong>Permintaan Pelanggan Zona 1</strong>
                <span>Terima dan perbarui progres pesanan pelanggan</span>
              </div>
              <button
                type="button"
                className="zv-btn-secondary"
                style={{ height: "32px", padding: "0 10px", borderRadius: "8px", fontSize: "12px" }}
                onClick={loadWorkspaceData}
              >
                Muat Ulang
              </button>
            </div>

            {loadingRequests ? (
              <p className="zv-hero-sub">Memuat permintaan pelanggan…</p>
            ) : filterPartnerRequests(requests).length === 0 ? (
              <p className="zv-hero-sub">
                Belum ada permintaan pelanggan aktif di Pilot Zona 1 saat ini.
              </p>
            ) : (
              <div className="zv-menu-list-card">
                {filterPartnerRequests(requests).map((item) => {
                  const currentStatus = item.orderStatus || "Menunggu Konfirmasi";
                  const nextLabel = NEXT_STATUS_FLOW[currentStatus];
                  return (
                    <div
                      key={item.id}
                      className="zv-menu-row"
                      style={{
                        height: "auto",
                        padding: "10px 12px",
                        flexDirection: "column",
                        alignItems: "stretch",
                        gap: "8px",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                        <div>
                          <strong>{item.orderCode || item.id}</strong> — {item.service || "Setrika"}
                          <div style={{ fontSize: "11px", color: "#554950" }}>
                            {item.customerName || "Pelanggan"} • {item.district || "Zona 1"} •{" "}
                            {item.schedule || "-"}
                          </div>
                          {item.address && (
                            <div style={{ fontSize: "11px", color: "#554950" }}>
                              Lokasi: {item.address}
                            </div>
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 700,
                            color: "#6D1D3A",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {currentStatus}
                        </span>
                      </div>

                      {nextLabel && (
                        <button
                          type="button"
                          className="zv-submit-btn"
                          style={{ height: "34px", fontSize: "12px" }}
                          disabled={updatingId === item.id}
                          onClick={() => handleAdvanceStatus(item)}
                        >
                          {updatingId === item.id
                            ? "Menyimpan…"
                            : `Tandai: ${nextLabel}`}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {tab === "mitra" && (
          <>
            <section className="zv-auth-card" aria-label="E-Form pendaftaran mitra">
              <div className="zv-profile-greeting">
                <strong>E-Form Pendaftaran Mitra</strong>
                <span>Terkirim ke sheet mitra Zeevanna &amp; notifikasi Admin Rekrutmen</span>
              </div>

              <form className="zv-form-stack" onSubmit={handleSubmit}>
                <label className="zv-input-group">
                  <span>Nama Lengkap</span>
                  <input
                    type="text"
                    value={form.partnerName}
                    onChange={setField("partnerName")}
                    placeholder="Nama lengkap sesuai identitas"
                    required
                  />
                </label>

                <label className="zv-input-group">
                  <span>No. HP / WhatsApp</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={setField("phone")}
                    placeholder="Contoh: 0856..."
                    required
                  />
                </label>

                <label className="zv-input-group">
                  <span>Jenis Kemitraan</span>
                  <select value={form.roleType} onChange={setField("roleType")}>
                    <option value="ironing">Mitra Jasa Setrika (Pilot Zona 1)</option>
                    <option value="jek">Mitra Driver Zeevanna jek (Settlement Harian)</option>
                  </select>
                </label>

                <label className="zv-input-group">
                  <span>Kecamatan Wilayah Kerja</span>
                  <select value={form.district} onChange={setField("district")}>
                    <option value="Kec. Pandeglang">Kec. Pandeglang</option>
                    <option value="Kec. Majasari">Kec. Majasari</option>
                    <option value="Kec. Karangtanjung">Kec. Karangtanjung</option>
                    <option value="Kec. Cadasari">Kec. Cadasari</option>
                    <option value="Kec. Koroncong">Kec. Koroncong</option>
                    <option value="Kec. Kaduhejo">Kec. Kaduhejo</option>
                  </select>
                </label>

                <label className="zv-input-group">
                  <span>Alamat Domisili</span>
                  <input
                    type="text"
                    value={form.address}
                    onChange={setField("address")}
                    placeholder="Kp. / Jl. / Desa / Kecamatan"
                    required
                  />
                </label>

                {form.roleType === "jek" && (
                  <>
                    <label className="zv-input-group">
                      <span>Jenis Kendaraan</span>
                      <input
                        type="text"
                        value={form.vehicleType}
                        onChange={setField("vehicleType")}
                        placeholder="Contoh: Motor matic / bebek"
                        required
                      />
                    </label>
                    <label className="zv-input-group">
                      <span>Nomor Kendaraan (Plat)</span>
                      <input
                        type="text"
                        value={form.plateNumber}
                        onChange={setField("plateNumber")}
                        placeholder="Contoh: A 1234 XXX"
                        required
                      />
                    </label>
                  </>
                )}

                <label className="zv-check-row">
                  <input
                    type="checkbox"
                    checked={form.agreePks}
                    onChange={setField("agreePks")}
                  />
                  <span>
                    Saya menyetujui poin{" "}
                    <button
                      type="button"
                      onClick={() => setTab("kit")}
                      style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        color: "#6D1D3A",
                        fontWeight: 700,
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                    >
                      Perjanjian Kerja Sama (PKS)
                    </button>{" "}
                    mitra.
                  </span>
                </label>

                <label className="zv-check-row">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={setField("consent")}
                  />
                  <span>Data diproses untuk verifikasi Admin Rekrutmen &amp; HRD.</span>
                </label>

                <button type="submit" className="zv-submit-btn" disabled={submitting}>
                  {submitting ? "Mengirim Data…" : "Kirim E-Form Pendaftaran"}
                </button>
              </form>
            </section>

            <section className="zv-profile-sheet" aria-label="Status pengajuan mitra">
              <div className="zv-profile-greeting">
                <strong>Status Pengajuan Mitra</strong>
                <span>Daftar pengajuan kemitraan milik akun Anda</span>
              </div>

              {loadingApps ? (
                <p className="zv-hero-sub">Memuat data pengajuan mitra…</p>
              ) : applications.length === 0 ? (
                <p className="zv-hero-sub">
                  Belum ada pengajuan mitra tercatat pada akun ini.
                </p>
              ) : (
                <div className="zv-menu-list-card">
                  {applications.map((app) => (
                    <div
                      key={app.id}
                      className="zv-menu-row"
                      style={{ height: "auto", padding: "10px 12px" }}
                    >
                      <div>
                        <strong>{app.partnerCode || app.id}</strong> — {app.roleLabel}
                        <div style={{ fontSize: "11px", color: "#554950" }}>
                          {app.partnerName} • {app.district} • {app.settlementScheme}
                        </div>
                      </div>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "#6D1D3A" }}>
                        {app.verificationStatus}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {tab === "kit" && (
          <>
            <section className="zv-profile-sheet" aria-label="Perjanjian Kerja Sama Mitra">
              <div className="zv-profile-greeting">
                <strong>Ringkasan Perjanjian Kerja Sama (PKS)</strong>
                <span>Ketentuan kemitraan Zeevanna Digital &amp; Service (Zona 1 Pandeglang)</span>
              </div>

              <div className="zv-hero-banner-card">
                <p className="zv-hero-sub">
                  <strong>1. Ruang Lingkup:</strong> Peluncuran awal publik difokuskan pada{" "}
                  <strong>Jasa Setrika</strong> di <strong>Pilot Zona 1 Kabupaten Pandeglang</strong>,
                  sedangkan layanan lain ditampilkan sebagai pratinjau/informasi alur.
                </p>
                <p className="zv-hero-sub">
                  <strong>2. Skema Kerja &amp; Settlement:</strong> Mitra pengemudi{" "}
                  <strong>Zeevanna jek</strong> menggunakan tarif berbasis jarak dengan penyelesaian (
                  <em>settlement</em>) <strong>harian</strong>.
                </p>
                <p className="zv-hero-sub">
                  <strong>3. Tata Kelola &amp; Kerahasiaan:</strong> Pembukuan Zeevanna dipisahkan
                  dari entitas ASAS Group, dan rincian persentase bagi hasil bersifat rahasia (hanya
                  untuk Super Admin dan CFO).
                </p>
                <p className="zv-hero-sub">
                  <strong>4. Standar Layanan &amp; Verifikasi:</strong> Mitra menjaga ketepatan waktu,
                  kerapian, etika komunikasi, serta kerahasiaan data pelanggan hingga aktivasi akun
                  oleh Admin Rekrutmen/HRD.
                </p>
              </div>
            </section>

            <section className="zv-profile-sheet" aria-label="Starter Kit Mitra">
              <div className="zv-profile-greeting">
                <strong>Starter Kit Mitra</strong>
                <span>Perlengkapan &amp; panduan awal sebelum mulai bertugas</span>
              </div>

              <div className="zv-menu-list-card">
                {STARTER_KIT_ITEMS.map((item) => (
import { useEffect, useState } from "react";
import {
  fetchOpenCustomerRequests,
  updateOrderProgressByPartner,
  fetchPartnerApplications,
  submitPartnerApplication,
} from "../services/partnerPortal.js";
import AppFooter from "./AppFooter.jsx";
import LogoZeevanna, { RunningTextBanner } from "./LogoZeevanna.jsx";

const NEXT_STATUS_FLOW = {
  "Menunggu Konfirmasi": "Diterima Mitra",
  "Diterima Mitra": "Diproses",
  "Diproses": "Selesai",
};

export default function PartnerDashboard({ user, onLogout, onSwitchToCustomer }) {
  const [tab, setTab] = useState("tugas");
  const [requests, setRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [updatingId, setUpdatingId] = useState("");

  const [applications, setApplications] = useState([]);
  const [loadingApps, setLoadingApps] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [form, setForm] = useState({
    partnerName: user?.displayName || "",
    phone: "",
    roleType: "ironing",
    district: "Kec. Pandeglang",
    address: "",
    vehicleType: "",
    plateNumber: "",
    consent: false,
  });

  const setField = (key) => (e) =>
    setForm((prev) => ({
      ...prev,
      [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  const loadWorkspaceData = async () => {
    setLoadingRequests(true);
    const reqRows = await fetchOpenCustomerRequests();
    setRequests(filterPartnerRequests(reqRows));
    setLoadingRequests(false);

    if (user?.uid) {
      setLoadingApps(true);
      const appRows = await fetchPartnerApplications(user);
      setApplications(appRows);
      setLoadingApps(false);
    }
  };

  useEffect(() => {
    let alive = true;
    async function init() {
      setLoadingRequests(true);
      const reqRows = await fetchOpenCustomerRequests();
      if (!alive) return;
      setRequests(filterPartnerRequests(reqRows));
      setLoadingRequests(false);

      if (user?.uid) {
        setLoadingApps(true);
        const appRows = await fetchPartnerApplications(user);
        if (!alive) return;
        setApplications(appRows);
        setLoadingApps(false);
      }
    }
    init();
    return () => {
      alive = false;
    };
  }, [user]);

  const handleAdvanceStatus = async (reqItem) => {
    const currentStatus = reqItem.orderStatus || reqItem.status || "Menunggu Konfirmasi";
    const nextStatus = NEXT_STATUS_FLOW[currentStatus];
    if (!nextStatus || !reqItem.id) return;

    setErrorMsg("");
    setFeedback("");
    setUpdatingId(reqItem.id);
    try {
      await updateOrderProgressByPartner(reqItem.id, nextStatus, user);
      setRequests((prev) =>
        prev.map((row) =>
          row.id === reqItem.id ? { ...row, orderStatus: nextStatus } : row
        )
      );
      setFeedback(`Status permintaan ${reqItem.orderCode || reqItem.id} diperbarui ke "${nextStatus}".`);
    } catch (err) {
      setErrorMsg(`Gagal memperbarui status (${err?.code || "error"}).`);
    } finally {
      setUpdatingId("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback("");
    setErrorMsg("");

    if (!form.consent) {
      return setErrorMsg("Centang persetujuan data mitra terlebih dahulu.");
    }

    setSubmitting(true);
    try {
      const created = await submitPartnerApplication(user, form);
      setApplications((prev) => [created, ...prev]);
      setForm((prev) => ({
        ...prev,
        address: "",
        vehicleType: "",
        plateNumber: "",
        consent: false,
      }));
      setFeedback(`Pengajuan ${created.partnerCode} tercatat dengan status ${created.verificationStatus}.`);
      setTab("mitra");
    } catch (err) {
      setErrorMsg(`Gagal mengirim pengajuan (${err?.code || "error"}).`);
    } finally {
      setSubmitting(false);
    }
  };

  const mitraLabel = user?.displayName || user?.email || "Mitra Zeevanna";

  return (
    <div className="zv-landing-page zv-superapp-skin">
      <header className="zv-sa-header">
        <div className="zv-sa-brand-row">
          <a
            className="zv-brand-link"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setTab("tugas");
            }}
          >
            <LogoZeevanna subtitle="Digital & Service" />
          </a>
          <span className="zv-hero-kicker">ZONA 1 • PANDEGLANG</span>
        </div>
      </header>

      <RunningTextBanner />

      <main className="zv-sa-main" id="top">
        <section className="zv-hero-banner-card" aria-label="Ringkasan mitra">
          <h1 className="zv-hero-title">Portal Mitra — {mitraLabel}</h1>
          <p className="zv-hero-sub">
            Permintaan pelanggan aktif untuk <strong>Jasa Setrika</strong> di{" "}
            <strong>Pilot Zona 1 Kabupaten Pandeglang</strong> serta skema{" "}
            <strong>Zeevanna jek</strong> (tarif berbasis jarak &amp; <em>settlement</em> harian).
          </p>
        </section>

        <div className="zv-top-segmented" role="tablist" aria-label="Menu halaman mitra">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "tugas"}
            className={tab === "tugas" ? "is-active" : ""}
            onClick={() => setTab("tugas")}
          >
            Permintaan ({filterPartnerRequests(requests).length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "mitra"}
            className={tab === "mitra" ? "is-active" : ""}
            onClick={() => setTab("mitra")}
          >
            Daftar &amp; Status ({applications.length})
          </button>
        </div>

        {feedback && (
          <p className="zv-alert is-success" role="status">
            {feedback}
          </p>
        )}
        {errorMsg && (
          <p className="zv-alert is-error" role="alert">
            {errorMsg}
          </p>
        )}

        {tab === "tugas" && (
          <>
            <section className="zv-profile-sheet" aria-label="Daftar permintaan pelanggan">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                }}
              >
                <div className="zv-profile-greeting">
                  <strong>Permintaan Pelanggan Zona 1</strong>
                  <span>Terima dan perbarui progres pesanan pelanggan</span>
                </div>
                <button
                  type="button"
                  className="zv-btn-secondary"
                  style={{ height: "32px", padding: "0 10px", borderRadius: "8px", fontSize: "12px" }}
                  onClick={loadWorkspaceData}
                >
                  Muat Ulang
                </button>
              </div>

              {loadingRequests ? (
                <p className="zv-hero-sub">Memuat permintaan pelanggan…</p>
              ) : filterPartnerRequests(requests).length === 0 ? (
                <p className="zv-hero-sub">
                  Belum ada permintaan pelanggan aktif di Pilot Zona 1 saat ini.
                </p>
              ) : (
                <div className="zv-menu-list-card">
                  {filterPartnerRequests(requests).map((item) => {
                    const currentStatus = item.orderStatus || "Menunggu Konfirmasi";
                    const nextLabel = NEXT_STATUS_FLOW[currentStatus];
                    return (
                      <div
                        key={item.id}
                        className="zv-menu-row"
                        style={{
                          height: "auto",
                          padding: "10px 12px",
                          flexDirection: "column",
                          alignItems: "stretch",
                          gap: "8px",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                          <div>
                            <strong>{item.orderCode || item.id}</strong> — {item.service || "Setrika"}
                            <div style={{ fontSize: "11px", color: "#554950" }}>
                              {item.customerName || "Pelanggan"} • {item.district || "Zona 1"} •{" "}
                              {item.schedule || "-"}
                            </div>
                            {item.address && (
                              <div style={{ fontSize: "11px", color: "#554950" }}>
                                Lokasi: {item.address}
                              </div>
                            )}
                          </div>
                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: 700,
                              color: "#6D1D3A",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {currentStatus}
                          </span>
                        </div>

                        {nextLabel && (
                          <button
                            type="button"
                            className="zv-submit-btn"
                            style={{ height: "34px", fontSize: "12px" }}
                            disabled={updatingId === item.id}
                            onClick={() => handleAdvanceStatus(item)}
                          >
                            {updatingId === item.id
                              ? "Menyimpan…"
                              : `Tandai: ${nextLabel}`}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="zv-auth-card" aria-label="Formulir pendaftaran mitra">
              <div className="zv-profile-greeting">
                <strong>Pendaftaran / Pengajuan Mitra</strong>
                <span>Lengkapi data untuk pendaftaran mitra layanan Zona 1</span>
              </div>

              <form className="zv-form-stack" onSubmit={handleSubmit}>
                <label className="zv-input-group">
                  <span>Nama Lengkap</span>
                  <input
                    type="text"
                    value={form.partnerName}
                    onChange={setField("partnerName")}
                    placeholder="Nama lengkap sesuai identitas"
                    required
                  />
                </label>

                <label className="zv-input-group">
                  <span>No. HP / WhatsApp</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={setField("phone")}
                    placeholder="Contoh: 0856..."
                    required
                  />
                </label>

                <label className="zv-input-group">
                  <span>Jenis Kemitraan</span>
                  <select value={form.roleType} onChange={setField("roleType")}>
                    <option value="ironing">Mitra Jasa Setrika (Pilot Zona 1)</option>
                    <option value="jek">Mitra Driver Zeevanna jek (Settlement Harian)</option>
                  </select>
                </label>

                <label className="zv-input-group">
                  <span>Kecamatan Wilayah Kerja</span>
                  <select value={form.district} onChange={setField("district")}>
                    <option value="Kec. Pandeglang">Kec. Pandeglang</option>
                    <option value="Kec. Majasari">Kec. Majasari</option>
                    <option value="Kec. Karangtanjung">Kec. Karangtanjung</option>
                    <option value="Kec. Cadasari">Kec. Cadasari</option>
                    <option value="Kec. Koroncong">Kec. Koroncong</option>
                    <option value="Kec. Kaduhejo">Kec. Kaduhejo</option>
                  </select>
                </label>

                <label className="zv-input-group">
                  <span>Alamat Domisili</span>
                  <input
                    type="text"
                    value={form.address}
                    onChange={setField("address")}
                    placeholder="Kp. / Jl. / Desa / Kecamatan"
                    required
                  />
                </label>

                {form.roleType === "jek" && (
                  <>
                    <label className="zv-input-group">
                      <span>Jenis Kendaraan</span>
                      <input
                        type="text"
                        value={form.vehicleType}
                        onChange={setField("vehicleType")}
                        placeholder="Contoh: Motor matic / bebek"
                        required
                      />
                    </label>
                    <label className="zv-input-group">
                      <span>Nomor Kendaraan (Plat)</span>
                      <input
                        type="text"
                        value={form.plateNumber}
                        onChange={setField("plateNumber")}
                        placeholder="Contoh: A 1234 XXX"
                        required
                      />
                    </label>
                  </>
                )}

                <label className="zv-check-row">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={setField("consent")}
                  />
                  <span>Saya menyetujui data diproses untuk verifikasi kemitraan.</span>
                </label>

                <button type="submit" className="zv-submit-btn" disabled={submitting}>
                  {submitting ? "Mengirim Data…" : "Kirim Pendaftaran Mitra"}
                </button>
              </form>
            </section>
          </>
        )}

        {tab === "mitra" && (
          <section className="zv-profile-sheet" aria-label="Status pengajuan mitra">
            <div className="zv-profile-greeting">
              <strong>Status Pengajuan Mitra</strong>
              <span>Daftar pengajuan kemitraan milik akun Anda</span>
            </div>

            {loadingApps ? (
              <p className="zv-hero-sub">Memuat data pengajuan mitra…</p>
            ) : applications.length === 0 ? (
              <p className="zv-hero-sub">
                Belum ada pengajuan mitra tercatat pada akun ini. Silakan isi formulir pada tab Permintaan.
              </p>
            ) : (
              <div className="zv-menu-list-card">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="zv-menu-row"
                    style={{ height: "auto", padding: "10px 12px" }}
                  >
                    <div>
                      <strong>{app.partnerCode || app.id}</strong> — {app.roleLabel}
                      <div style={{ fontSize: "11px", color: "#554950" }}>
                        {app.partnerName} • {app.district} • {app.settlementScheme}
                      </div>
                    </div>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#6D1D3A" }}>
                      {app.verificationStatus}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="zv-profile-sheet" aria-label="Navigasi sesi mitra">
          <div className="zv-profile-head-card">
            <div className="zv-profile-greeting">
              <strong>Sesi Aktif</strong>
              <span>{user?.email || "Akun mitra terhubung"}</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            {onSwitchToCustomer && (
              <button
                type="button"
                className="zv-btn-secondary"
                style={{ flex: 1, height: "38px", borderRadius: "10px" }}
                onClick={onSwitchToCustomer}
              >
                Mode Pelanggan
              </button>
            )}
            {onLogout && (
              <button
                type="button"
                className="zv-btn-secondary"
                style={{ flex: 1, height: "38px", borderRadius: "10px" }}
                onClick={onLogout}
              >
                Keluar
              </button>
            )}
          </div>
        </section>

        <AppFooter />
      </main>

      <nav className="zv-bottom-nav" aria-label="Navigasi bawah mitra">
        <button
          type="button"
          className={tab === "tugas" ? "is-active" : ""}
          onClick={() => setTab("tugas")}
        >
          <span>Permintaan</span>
        </button>
        <button
          type="button"
          className={tab === "mitra" ? "is-active" : ""}
          onClick={() => setTab("mitra")}
        >
          <span>Status</span>
        </button>
        <button
          type="button"
          className="zv-center-fab"
          aria-label="Segarkan Permintaan"
          onClick={loadWorkspaceData}
        >
          <span>+</span>
        </button>
        {onSwitchToCustomer ? (
          <button type="button" onClick={onSwitchToCustomer}>
            <span>Pelanggan</span>
          </button>
        ) : (
          <button type="button" onClick={onLogout}>
            <span>Keluar</span>
          </button>
        )}
      </nav>
    </div>
  );
}
