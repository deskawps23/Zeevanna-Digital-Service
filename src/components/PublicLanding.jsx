import RuangSantaiLive from "./RuangSantaiLive";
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
  { id: "jek", label: "Vanna Jek", note: "Antar jemput per jarak" },
  { id: "laundry", label: "Vanna Laundry", note: "Cuci bersih & wangi" },
  { id: "iron", label: "Zee Trika", note: "Pilot Zona 1 Pandeglang" },
  { id: "cleaning", label: "Zee Clean", note: "Bersih hunian & ruang" },
  { id: "other", label: "Lainnya", note: "Layanan pendukung" },
];

export default function PublicLanding({ onAuthenticated }) {
  const [sectionTab, setSectionTab] = useState("layanan");
  const [mode, setMode] = useState("customer-register");
  const [loginRole, setLoginRole] = useState("customer");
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
            placeholder="Cari layanan (Vanna Jek, Laundry, Zee Trika, Cleaning)..."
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
                  data-service-id={srv.id}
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

              
{mode === "login" && (
  <div
    data-testid="role-login-switcher"
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
      gap: "6px",
      margin: "8px 0 12px",
    }}
  >
    {[
      { key: "customer", label: "Pelanggan" },
      { key: "partner", label: "Mitra" },
      { key: "provider", label: "Penyedia" },
    ].map((item) => {
      const active = typeof loginRole !== "undefined" ? loginRole === item.key : item.key === "customer";
      return (
        <button
          key={item.key}
          type="button"
          onClick={() => {
            setMode("login"); try { sessionStorage.setItem("zv_forced_portal_role", "customer"); localStorage.setItem("zv_forced_portal_role", "customer"); } catch (_) {} try { sessionStorage.setItem("zv_pending_portal_role", "customer"); } catch (_) {} if (typeof setError === "function") setError(""); if (typeof setAuthError === "function") setAuthError("");
            if (typeof setLoginRole === "function") setLoginRole(item.key); try { sessionStorage.setItem("zv_forced_portal_role", item.key); localStorage.setItem("zv_forced_portal_role", item.key); } catch (_) {} try { sessionStorage.setItem("zv_pending_portal_role", item.key); } catch (_) {}
            if (typeof setError === "function") setError("");
            if (typeof setAuthError === "function") setAuthError("");
          }}
          style={{
            padding: "8px 6px",
            borderRadius: "10px",
            border: "1px solid #6d1d3a",
            background: active ? "#6d1d3a" : "#f8f4ef",
            color: active ? "#ffffff" : "#6d1d3a",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
            lineHeight: 1.2,
          }}
        >
          {item.label}
        </button>
      );
    })}
  </div>
)}
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "10px 12px", marginBottom: "10px", borderRadius: "10px", background: "#f8f4ef", border: "1px solid #eadfe4", fontSize: "12px", color: "#38222a" }}>
  <span>Layanan dipilih: <strong style={{ color: "#6d1730" }}>{activeServiceObj?.label || "Zee Trika"}</strong></span>
  <span style={{ fontSize: "11px", color: "#6d1730", fontWeight: 600 }}>Zona 1 Pandeglang</span>
</div>
<form onSubmitCapture={() => { try { const r = (typeof loginRole !== "undefined" && loginRole) ? loginRole : (mode === "provider-login" ? "provider" : (mode === "partner-login" ? "partner" : "customer")); try { const svc = activeServiceObj?.label || "Zee Trika"; sessionStorage.setItem("zv_selected_service", svc); localStorage.setItem("zv_selected_service", svc); } catch (_) {} sessionStorage.setItem("zv_forced_portal_role", r); localStorage.setItem("zv_forced_portal_role", r); } catch (_) {} }} className="zv-form-stack" onSubmit={submit}>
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
                    
{ (mode === "login" || mode === "partner-login") && (
  <div className="zv-login-role-bar" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
    <button type="button" onClick={() => { setMode("login"); try { sessionStorage.setItem("zv_forced_portal_role", "customer"); localStorage.setItem("zv_forced_portal_role", "customer"); } catch (_) {} try { sessionStorage.setItem("zv_pending_portal_role", "customer"); } catch (_) {} if (typeof setError === "function") setError(""); if (typeof setAuthError === "function") setAuthError(""); setLoginRole("customer"); }} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #6d1d3a", background: (mode === "login" && loginRole === "customer") ? "#6d1d3a" : "#ffffff", color: (mode === "login" && loginRole === "customer") ? "#ffffff" : "#6d1d3a", fontWeight: 600, cursor: "pointer" }}>
      Login Pelanggan
    </button>
    <button type="button" onClick={() => { setMode("partner-login"); try { sessionStorage.setItem("zv_forced_portal_role", "partner"); localStorage.setItem("zv_forced_portal_role", "partner"); } catch (_) {} try { sessionStorage.setItem("zv_pending_portal_role", "partner"); } catch (_) {} if (typeof setError === "function") setError(""); if (typeof setAuthError === "function") setAuthError(""); setLoginRole("partner"); }} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #6d1d3a", background: (mode === "partner-login" || (mode === "login" && loginRole === "partner")) ? "#6d1d3a" : "#ffffff", color: (mode === "partner-login" || (mode === "login" && loginRole === "partner")) ? "#ffffff" : "#6d1d3a", fontWeight: 600, cursor: "pointer" }}>
      Login Mitra
    </button>
    <button type="button" onClick={() => { setMode("login"); try { sessionStorage.setItem("zv_forced_portal_role", "customer"); localStorage.setItem("zv_forced_portal_role", "customer"); } catch (_) {} try { sessionStorage.setItem("zv_pending_portal_role", "customer"); } catch (_) {} if (typeof setError === "function") setError(""); if (typeof setAuthError === "function") setAuthError(""); setLoginRole("provider"); }} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #6d1d3a", background: (mode === "login" && loginRole === "provider") ? "#6d1d3a" : "#ffffff", color: (mode === "login" && loginRole === "provider") ? "#ffffff" : "#6d1d3a", fontWeight: 600, cursor: "pointer" }}>
      Penyedia Layanan / Admin
    </button>
  </div>
)}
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
                        <option value="jek">Vanna Jek</option>
                        <option value="ironing">Zee Trika</option>
                        <option value="cleaning">Zee Clean</option>
                        <option value="laundry">Zee House Laundry</option>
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

      {error && !String(error).includes("auth/invalid-email") && (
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
                    : mode === "partner-login" || (mode === "login" && loginRole === "partner")
                    ? "Masuk Mitra"
                    : mode === "login" && loginRole === "provider"
                    ? "Masuk Penyedia / Admin"
                    : mode === "login"
                    ? "Masuk Pelanggan"
                    : mode === "partner-application"
                    ? "Kirim Pengajuan Mitra"
                    : "Kirim Pendaftaran"}
                </button>
              </form>
            </section>
          </>
        ) : (
        <section className="zv-go-akun zv-go-fullpage" aria-label="Menu Akun Zeevanna Digital & Service">
                  <div className="zv-go-hero">
                    <div className="zv-go-profile-card">
                      <div className="zv-go-avatar" aria-hidden="true">ZV</div>
                      <div className="zv-go-id">
                        <div className="zv-go-name">Deska Wiata Praja S</div>
                        <div className="zv-go-sub">deskawiyatapraja@gmail.com • +62 856-9527-2863</div>
                        <span className="zv-go-tag">Zeevanna Digital &amp; Service</span>
                      </div>
                      <button type="button" className="zv-go-edit-btn" onClick={() => focusFormMode("login")} aria-label="Masuk atau edit profil">✎</button>
                    </div>
                    <div className="zv-go-chain-strip">
                      <span className="zv-go-chain-left">⛓️ <strong>Zeevanna Blockchain</strong> • Kurva Blok</span>
                      <span className="zv-go-chain-right">Verified ›</span>
                    </div>
                  </div>

                  <div className="zv-go-section-label">Preferensi</div>
                  <div className="zv-go-group">
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("login")}>
                      <span className="zv-go-ic">🔒</span>
                      <span className="zv-go-text"><strong>Keamanan akun</strong><small>Atur PIN &amp; verifikasi sesi</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("customer-register", "laundry")}>
                      <span className="zv-go-ic">💎</span>
                      <span className="zv-go-text"><strong>Zee House</strong><small>Paket rutin &amp; perawatan rumah</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("customer-register", "iron")}>
                      <span className="zv-go-ic">💳</span>
                      <span className="zv-go-text"><strong>Vanna Pay</strong><small>Saldo, QRIS, atau COD</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("customer-register", "cleaning")}>
                      <span className="zv-go-ic">👥</span>
                      <span className="zv-go-text"><strong>Zee Trika &amp; Keluarga <em className="zv-go-badge">Zona 1</em></strong><small>Zee Trika Zona 1 Pandeglang &amp; keluarga</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("customer-register", "jek")}>
                      <span className="zv-go-ic">📍</span>
                      <span className="zv-go-text"><strong>Vanna Go</strong><small>Titik jemput, rute &amp; alamat tersimpan</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                  </div>

                  <div className="zv-go-section-label">Lebih banyak dari Zeevanna</div>
                  <div className="zv-go-group">
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("customer-register", "other")}>
                      <span className="zv-go-ic">🏢</span>
                      <span className="zv-go-text"><strong>Profil bisnis</strong><small>Kebutuhan kantor &amp; instansi</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("partner-register", "jek")}>
                      <span className="zv-go-ic">🛵</span>
                      <span className="zv-go-text"><strong>Mitra Vanna Jek &amp; Zee Clean</strong><small>Pendaftaran mitra ojek &amp; kebersihan</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("customer-register")}>
                      <span className="zv-go-ic">🎟️</span>
                      <span className="zv-go-text"><strong>Zee Clean &amp; Voucher</strong><small>Layanan kebersihan &amp; promo referal</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                  </div>

                  <div className="zv-go-section-label">Lainnya</div>
                  <div className="zv-go-group">
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("login")}>
                      <span className="zv-go-ic">🎧</span>
                      <span className="zv-go-text"><strong>Bantuan &amp; laporan</strong><small>Pusat bantuan layanan</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                    <button type="button" className="zv-go-item" onClick={() => focusFormMode("login")}>
                      <span className="zv-go-ic">📄</span>
                      <span className="zv-go-text"><strong>Ketentuan &amp; Privasi</strong><small>Aturan &amp; perlindungan data</small></span>
                      <span className="zv-go-arr">›</span>
                    </button>
                  </div>

                  <div className="zv-go-ver">Versi aplikasi 5.85.1 • Zeevanna Digital &amp; Service</div>
                </section>
        )}

        <div style={{ margin: "18px 0" }}><iframe title="Ruang Santai & Live" src="/ruang-santai.html" style={{ width: "100%", height: "780px", border: "none", borderRadius: "24px", background: "#140309" }} /></div>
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
