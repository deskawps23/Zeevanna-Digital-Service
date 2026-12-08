import { useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  auth,
} from "../firebaseAuth.js";
import { submitCustomerProfile } from "../services/roleProfile.js";
import AppFooter from "./AppFooter.jsx";
import LogoZeevanna, { RunningTextBanner } from "./LogoZeevanna.jsx";

const SERVICES = [
  { id: "jek", label: "Zeevanna jek", note: "Antar jemput per jarak" },
  { id: "laundry", label: "Laundry", note: "Cuci bersih & wangi" },
  { id: "iron", label: "Setrika", note: "Pilot Zona 1 Pandeglang" },
  { id: "cleaning", label: "Cleaning service", note: "Bersih hunian & ruang" },
  { id: "other", label: "Lainnya", note: "Layanan pendukung" },
];

export default function PublicLanding({ onAuthenticated }) {
  const [sectionTab, setSectionTab] = useState("layanan");
  const [mode, setMode] = useState("customer-register");
  const [selectedService, setSelectedService] = useState("iron");
  const [searchText, setSearchText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    district: "",
    partnerType: "jek",
    vehicleType: "",
    plateNumber: "",
    consent: false,
  });

  const set = (key) => (event) =>
    setForm((current) => ({
      ...current,
      [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value,
    }));

  useEffect(() => {
    setError("");
    setInfo("");
  }, [mode]);

  const focusFormMode = (targetMode, serviceId) => {
    if (serviceId) setSelectedService(serviceId);
    if (targetMode) setMode(targetMode);
    setSectionTab("layanan");
    const el = document.getElementById("zv-auth-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setInfo("");

    if (!auth && mode !== "partner-application") {
      return setError("Firebase Authentication belum tersedia.");
    }
    if (mode === "customer-register" && form.password !== form.confirm) {
      return setError("Konfirmasi password belum sama.");
    }
    if (mode === "partner-application") {
      if (!form.consent) {
        return setError("Centang persetujuan data terlebih dahulu.");
      }
      setInfo("Pengajuan mitra tercatat untuk peninjauan.");
      return;
    }

    setBusy(true);
    try {
      await setPersistence(auth, browserLocalPersistence);
      if (mode === "login") {
        const credential = await signInWithEmailAndPassword(auth, form.email.trim(), form.password);
        onAuthenticated(credential.user);
      } else {
        const credential = await createUserWithEmailAndPassword(
          auth,
          form.email.trim(),
          form.password
        );
        await submitCustomerProfile(credential.user, {
          displayName: form.name.trim(),
          phone: form.phone.trim(),
          role: "customer",
          accountStatus: "active",
          preferredService: selectedService,
        });
        onAuthenticated(credential.user);
      }
    } catch (authError) {
      setError(
        authError.code === "auth/email-already-in-use"
          ? "Email sudah terdaftar. Silakan pilih tab Login."
          : authError.code === "auth/invalid-credential"
          ? "Email atau password belum sesuai."
          : `Gagal memproses (${authError.code || "unknown"}).`
      );
    } finally {
      setBusy(false);
    }
  };

  const filteredServices = SERVICES.filter((item) =>
    item.label.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  const activeServiceObj = SERVICES.find((s) => s.id === selectedService) || SERVICES[2];

  return (
    <div className="zv-landing-page zv-superapp-skin">
      <header className="zv-sa-header">
        <div className="zv-sa-brand-row">
          <a className="zv-brand-link" href="#top">
            <LogoZeevanna subtitle="Digital & Service" />
          </a>
        </div>

        <div className="zv-sa-search">
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Cari layanan (Zeevanna jek, Laundry, Setrika, Cleaning)..."
            aria-label="Cari layanan"
          />
        </div>
      </header>

      <RunningTextBanner />

      <main className="zv-sa-main" id="top">
        <section className="zv-hero-banner-card" aria-label="Ringkasan layanan">
          <span className="zv-hero-kicker">PILOT ZONA 1 • KABUPATEN PANDEGLANG</span>
          <h1 className="zv-hero-title">Layanan harian lokal, cepat dan tertata.</h1>
          <p className="zv-hero-sub">
            Layanan terpilih saat ini: <strong>{activeServiceObj.label}</strong>. Gunakan formulir di bawah untuk mendaftar atau masuk.
          </p>
        </section>

        <div className="zv-top-segmented" role="tablist" aria-label="Mode tampilan">
          <button
            type="button"
            role="tab"
            aria-selected={sectionTab === "layanan"}
            className={`zv-seg-btn ${sectionTab === "layanan" ? "is-active" : ""}`}
            onClick={() => setSectionTab("layanan")}
          >
            Layanan &amp; Akses
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sectionTab === "akun"}
            className={`zv-seg-btn ${sectionTab === "akun" ? "is-active" : ""}`}
            onClick={() => setSectionTab("akun")}
          >
            Menu Akun
          </button>
        </div>

        {sectionTab === "layanan" ? (
          <>
            <section className="zv-steps-card" aria-label="Langkah pemesanan">
              <div className="zv-step-item">
                <span className="zv-step-num">1</span>
                <div>
                  <strong>Pilih Layanan</strong>
                  <small>Tentukan kebutuhan</small>
                </div>
              </div>
              <div className="zv-step-item">
                <span className="zv-step-num">2</span>
                <div>
                  <strong>Isi Data</strong>
                  <small>Akun &amp; lokasi</small>
                </div>
              </div>
              <div className="zv-step-item">
                <span className="zv-step-num">3</span>
                <div>
                  <strong>Mulai Proses</strong>
                  <small>Terjadwal &amp; rapi</small>
                </div>
              </div>
            </section>

            <section className="zv-five-grid" aria-label="Kategori layanan">
              {filteredServices.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  className={`zv-five-item ${selectedService === srv.id ? "is-selected" : ""}`}
                  onClick={() => focusFormMode("customer-register", srv.id)}
                >
                  <span className="zv-five-title">{srv.label}</span>
                  <span className="zv-five-note">{srv.note}</span>
                </button>
              ))}
            </section>

            <section className="zv-auth-card" id="zv-auth-box">
              <div className="zv-switcher" role="tablist" aria-label="Pilih mode akses">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "customer-register"}
                  className={`zv-tab-btn ${mode === "customer-register" ? "is-active" : ""}`}
                  onClick={() => setMode("customer-register")}
                >
                  Daftar Pelanggan
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "login"}
                  className={`zv-tab-btn ${mode === "login" ? "is-active" : ""}`}
                  onClick={() => setMode("login")}
                >
                  Login
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "partner-application"}
                  className={`zv-tab-btn ${mode === "partner-application" ? "is-active" : ""}`}
                  onClick={() => setMode("partner-application")}
                >
                  Daftar Mitra
                </button>
              </div>

              <form className="zv-form-stack" onSubmit={submit}>
                {mode === "customer-register" && (
                  <>
                    <InputRow label="Nama" value={form.name} onChange={set("name")} required />
                    <InputRow
                      label="No. HP / WhatsApp"
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      required
                    />
                    <InputRow
                      label="Email"
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      required
                    />
                    <InputRow
                      label="Password"
                      type="password"
                      value={form.password}
                      onChange={set("password")}
                      required
                      minLength={6}
                    />
                    <InputRow
                      label="Konfirmasi Password"
                      type="password"
                      value={form.confirm}
                      onChange={set("confirm")}
                      required
                      minLength={6}
                    />
                  </>
                )}

                {mode === "login" && (
                  <>
                    <InputRow
                      label="Email"
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      required
                    />
                    <InputRow
                      label="Password"
                      type="password"
                      value={form.password}
                      onChange={set("password")}
                      required
                      minLength={6}
                    />
                  </>
                )}

                {mode === "partner-application" && (
                  <>
                    <InputRow label="Nama" value={form.name} onChange={set("name")} required />
                    <InputRow
                      label="No. HP / WhatsApp"
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      required
                    />
                    <InputRow
                      label="Kecamatan"
                      value={form.district}
                      onChange={set("district")}
                      required
                    />
                    <label className="zv-input-group">
                      <span>Peran Mitra</span>
                      <select value={form.partnerType} onChange={set("partnerType")}>
                        <option value="jek">Zeevanna jek</option>
                        <option value="ironing">Setrika</option>
                        <option value="cleaning">Cleaning service</option>
                        <option value="laundry">Laundry</option>
                      </select>
                    </label>
                    {form.partnerType === "jek" && (
                      <>
                        <InputRow
                          label="Jenis Kendaraan"
                          value={form.vehicleType}
                          onChange={set("vehicleType")}
                          required
                        />
                        <InputRow
                          label="Nomor Kendaraan"
                          value={form.plateNumber}
                          onChange={set("plateNumber")}
                          required
                        />
                      </>
                    )}
                    <label className="zv-check-row">
                      <input type="checkbox" checked={form.consent} onChange={set("consent")} />
                      <span>Data digunakan untuk peninjauan mitra.</span>
                    </label>
                  </>
                )}

                {error && (
                  <p className="zv-alert is-error" role="alert">
                    {error}
                  </p>
                )}
                {info && (
                  <p className="zv-alert is-success" role="status">
                    {info}
                  </p>
                )}

                <button className="zv-submit-btn" disabled={busy}>
                  {busy
                    ? "Memproses…"
                    : mode === "login"
                    ? "Masuk"
                    : mode === "partner-application"
                    ? "Kirim Pengajuan Mitra"
                    : "Kirim Pendaftaran"}
                </button>
              </form>
            </section>
          </>
        ) : (
          <section className="zv-profile-sheet" aria-label="Menu akun dan layanan">
            <div className="zv-profile-head-card">
              <div className="zv-profile-avatar-ring">
                <LogoZeevanna subtitle="" />
              </div>
              <div className="zv-profile-greeting">
                <strong>Akun Zeevanna</strong>
                <span>Kelola akses pelanggan, masuk akun, atau pendaftaran mitra</span>
              </div>
            </div>

            <div className="zv-menu-list-card">
              <button type="button" className="zv-menu-row" onClick={() => focusFormMode("login")}>
                <span>Masuk ke Akun</span>
                <span className="zv-menu-arrow">&rsaquo;</span>
              </button>
              <button type="button" className="zv-menu-row" onClick={() => focusFormMode("customer-register")}>
                <span>Registrasi Pelanggan Baru</span>
                <span className="zv-menu-arrow">&rsaquo;</span>
              </button>
              <button type="button" className="zv-menu-row" onClick={() => focusFormMode("partner-application")}>
                <span>Formulir Pendaftaran Mitra</span>
                <span className="zv-menu-arrow">&rsaquo;</span>
              </button>
            </div>
          </section>
        )}

        <AppFooter />
      </main>

      <nav className="zv-bottom-nav" aria-label="Navigasi bawah">
        <button
          type="button"
          className={sectionTab === "layanan" ? "is-active" : ""}
          onClick={() => {
            setSectionTab("layanan");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span>Beranda</span>
        </button>
        <button type="button" onClick={() => focusFormMode("login")}>
          <span>Masuk</span>
        </button>
        <button
          type="button"
          className="zv-center-fab"
          aria-label="Buka Formulir"
          onClick={() => focusFormMode("customer-register")}
        >
          <span>+</span>
        </button>
        <button
          type="button"
          className={sectionTab === "akun" ? "is-active" : ""}
          onClick={() => setSectionTab("akun")}
        >
          <span>Akun</span>
        </button>
      </nav>
    </div>
  );
}

function InputRow({ label, type = "text", value, onChange, ...props }) {
  return (
    <label className="zv-input-group">
      <span>{label}</span>
      <input type={type} value={value} onChange={onChange} {...props} />
    </label>
  );
}
