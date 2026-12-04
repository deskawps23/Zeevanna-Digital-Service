import { useEffect, useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, setPersistence, browserLocalPersistence, auth } from "../firebaseAuth.js";
import { submitCustomerProfile } from "../services/roleProfile.js";
import "../styles/role-apps.css";

const SERVICES = [
  { title: "Jasa Setrika", status: "Aktif • Pilot Zona 1", description: "Jasa setrika rapi di Kabupaten Pandeglang.", price: "Rp 5.000/kg", active: true },
  { title: "Zeevanna Jek", status: "Pratinjau", description: "Informasi layanan perjalanan lokal berbasis jarak.", price: "Pratinjau tarif", active: false },
  { title: "Laundry & Cleaning", status: "Persiapan", description: "Belum tersedia untuk pemesanan.", price: "Belum aktif", active: false },
];

export default function PublicLanding({ onAuthenticated }) {
  const [dialog, setDialog] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "", district: "", partnerType: "jek", vehicleType: "", vehicleBrand: "", plateNumber: "", notes: "", consent: false });
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));

  useEffect(() => {
    if (!dialog) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousTouchAction = document.body.style.touchAction;
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.touchAction = previousTouchAction;
    };
  }, [dialog]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!auth) return setError("Firebase Authentication belum tersedia. Silakan coba lagi nanti.");
    if (dialog === "customer-register" && form.password !== form.confirm) return setError("Konfirmasi password belum sama.");
    if (dialog === "partner-application") {
      if (!form.consent) return setError("Persetujuan penggunaan data diperlukan.");
      setError("Pendaftaran mitra belum dikirim. Backend aplikasi mitra dan aturan Firestore aman belum tersedia.");
      return;
    }
    setBusy(true);
    try {
      await setPersistence(auth, browserLocalPersistence);
      if (dialog === "login") {
        const credential = await signInWithEmailAndPassword(auth, form.email.trim(), form.password);
        onAuthenticated(credential.user);
      } else {
        const credential = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);
        const profileResult = await submitCustomerProfile(credential.user, { displayName: form.name.trim(), phone: form.phone.trim() });
        if (!profileResult.ok) {
          setError("Akun Firebase telah dibuat, tetapi profil pelanggan belum disimpan karena backend role belum diverifikasi. Akses aplikasi dibatasi sampai profil aman tersedia.");
          onAuthenticated(credential.user);
        } else {
          onAuthenticated(credential.user);
        }
      }
      setDialog("");
    } catch (authError) {
      setError(authError.code === "auth/email-already-in-use" ? "Email telah digunakan. Silakan masuk." : authError.code === "auth/invalid-credential" ? "Email atau password tidak sesuai." : "Proses belum berhasil. Periksa input dan koneksi Firebase.");
    } finally { setBusy(false); }
  };

  return <div className="zv-public">
    <header className="zv-public-header"><a className="zv-public-brand" href="#home"><img src="/images/logo-zv-zeevanna.svg" alt="" /><span><b>Zeevanna</b><small>Digital & Service • Pandeglang</small></span></a><div className="zv-public-actions"><button className="zv-button light" onClick={() => { setDialog("login"); setError(""); }}>Masuk</button><button className="zv-button" onClick={() => { setDialog("customer-register"); setError(""); }}>Daftar Pelanggan</button></div></header>
    <main className="zv-public-main" id="home">
      <section className="zv-public-hero"><span className="zv-kicker">PILOT ZONA 1 • KABUPATEN PANDEGLANG</span><div className="zv-hero-badge" aria-label="Zeevanna Digital & Service">✦ Zeevanna Digital &amp; Service</div><h1>Layanan lokal, terasa lebih dekat.</h1><p>Jelajahi layanan Zeevanna di Kabupaten Pandeglang. Jasa Setrika menjadi fokus layanan aktif di Pilot Zona 1.</p><div className="zv-public-actions"><button className="zv-button" onClick={() => { setDialog("customer-register"); setError(""); }}>Daftar Pelanggan</button><button className="zv-button outline" onClick={() => { setDialog("partner-application"); setError(""); }}>Daftar Mitra</button></div></section>
      <section className="zv-public-services"><div className="zv-section-heading"><span className="zv-kicker">KATALOG LAYANAN</span><h2>Layanan & informasi</h2><p>Status layanan ditampilkan sesuai kesiapan operasionalnya.</p></div><div className="zv-service-grid">{SERVICES.map((service) => <article className="zv-service-card" key={service.title}><span className={`zv-service-status ${service.active ? "active" : "preview"}`}>{service.status}</span><h3>{service.title}</h3><p>{service.description}</p><strong>{service.price}</strong>{service.active && <button className="zv-button light" onClick={() => { setDialog("login"); setError("Masuk untuk membuka area pelanggan dan mengisi form layanan."); }}>Masuk untuk memesan</button>}</article>)}</div></section>
      <section className="zv-partner-invite"><div><span className="zv-kicker">KEMITRAAN ZEEVANNA</span><h2>Ingin bergabung sebagai mitra?</h2><p>Ajukan minat kemitraan. Akses operasional hanya diberikan setelah verifikasi.</p></div><button className="zv-button outline" onClick={() => { setDialog("partner-application"); setError(""); }}>Daftar Mitra</button></section>
    </main>
    <footer className="zv-public-footer">Zeevanna Digital &amp; Service • Kabupaten Pandeglang</footer>
    {dialog && <div className="zv-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialog(""); }}><section className="zv-dialog" role="dialog" aria-modal="true"><button className="zv-close" onClick={() => setDialog("")} aria-label="Tutup">×</button><span className="zv-kicker">AKUN ZEEVANNA</span><h2>{dialog === "login" ? "Masuk" : dialog === "customer-register" ? "Daftar Pelanggan" : "Pengajuan Mitra"}</h2><p>{dialog === "partner-application" ? "Form ini belum dikirim ke server; pengajuan menunggu kesiapan backend dan security rules." : "Gunakan Firebase Authentication untuk melanjutkan."}</p><form onSubmit={submit}>
      {dialog === "customer-register" && <><Field label="Nama" value={form.name} onChange={set("name")} required /><Field label="WhatsApp" type="tel" value={form.phone} onChange={set("phone")} required /></>}
      {dialog === "partner-application" && <><Field label="Nama" value={form.name} onChange={set("name")} required /><Field label="WhatsApp" type="tel" value={form.phone} onChange={set("phone")} required /><Field label="Email (opsional)" type="email" value={form.email} onChange={set("email")} /><Field label="Kecamatan" value={form.district} onChange={set("district")} required /><label className="zv-field">Jenis mitra<select value={form.partnerType} onChange={set("partnerType")}><option value="jek">Zeevanna Jek</option><option value="ironing">Setrika</option><option value="operational">Operasional</option></select></label>{form.partnerType === "jek" && <><Field label="Jenis kendaraan" value={form.vehicleType} onChange={set("vehicleType")} required /><Field label="Merek kendaraan" value={form.vehicleBrand} onChange={set("vehicleBrand")} /><Field label="Nomor kendaraan" value={form.plateNumber} onChange={set("plateNumber")} required /></>}<label className="zv-field">Catatan<textarea value={form.notes} onChange={set("notes")} /></label><label className="zv-consent"><input type="checkbox" checked={form.consent} onChange={set("consent")} /> Saya menyetujui data digunakan untuk meninjau pengajuan mitra.</label></>}
      {dialog !== "partner-application" && <><Field label="Email" type="email" value={form.email} onChange={set("email")} required /><Field label="Password" type="password" value={form.password} onChange={set("password")} required minLength={6} />{dialog === "customer-register" && <Field label="Konfirmasi password" type="password" value={form.confirm} onChange={set("confirm")} required minLength={6} />}</>}
      {error && <p className="zv-form-error" role="alert">{error}</p>}<button className="zv-button full" disabled={busy}>{busy ? "Memproses…" : dialog === "login" ? "Masuk" : dialog === "partner-application" ? "Kirim pengajuan" : "Buat akun pelanggan"}</button>
      </form><div className="zv-dialog-switch">{dialog !== "login" && <button onClick={() => { setDialog("login"); setError(""); }}>Sudah punya akun? Masuk</button>}{dialog === "login" && <button onClick={() => { setDialog("customer-register"); setError(""); }}>Daftar Pelanggan</button>}</div></section></div>}
  </div>;
}
function Field({ label, type = "text", value, onChange, ...props }) { return <label className="zv-field">{label}<input type={type} value={value} onChange={onChange} {...props} /></label>; }
