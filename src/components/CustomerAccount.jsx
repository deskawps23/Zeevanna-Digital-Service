import { useEffect, useState } from "react";
import {
  auth,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  browserLocalPersistence,
} from "../firebaseAuth.js";
import "../styles/customer-account.css";

const pesanError = (error) => {
  switch (error?.code) {
    case "auth/invalid-email":
      return "Format email belum benar. Periksa kembali alamat email Anda.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email atau password tidak sesuai. Silakan periksa kembali.";
    case "auth/email-already-in-use":
      return "Email ini sudah terdaftar. Silakan masuk menggunakan akun Anda.";
    case "auth/weak-password":
      return "Password terlalu mudah ditebak. Gunakan minimal 6 karakter.";
    case "auth/too-many-requests":
      return "Terlalu banyak percobaan. Silakan tunggu sebentar lalu coba lagi.";
    case "auth/network-request-failed":
      return "Koneksi internet sedang bermasalah. Periksa koneksi lalu coba lagi.";
    case "auth/operation-not-allowed":
      return "Pendaftaran email/password belum diaktifkan di Firebase Console.";
    case "auth/user-disabled":
      return "Akun ini sedang dinonaktifkan. Silakan hubungi layanan pelanggan.";
    default:
      return "Maaf, proses belum berhasil. Silakan coba kembali beberapa saat lagi.";
  }
};

export default function CustomerAccount() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!auth) {
      setReady(true);
      return undefined;
    }

    try {
      return onAuthStateChanged(
        auth,
        (currentUser) => {
          setUser(currentUser);
          setReady(true);
        },
        () => {
          // Auth failure must not hide or replace the Zeevanna portal.
          setUser(null);
          setReady(true);
        }
      );
    } catch {
      setUser(null);
      setReady(true);
      return undefined;
    }
  }, []);

  const bukaModal = (nextMode) => {
    setMode(nextMode);
    setError("");
    setPassword("");
    setConfirmPassword("");
    setOpen(true);
  };

  const tutupModal = () => {
    setOpen(false);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!auth) {
      setError("Konfigurasi Firebase Authentication belum lengkap. Portal layanan Zeevanna tetap dapat digunakan.");
      return;
    }
    if (mode === "register" && !name.trim()) {
      setError("Nama pelanggan perlu diisi.");
      return;
    }
    if (mode === "register" && password !== confirmPassword) {
      setError("Konfirmasi password belum sama. Silakan periksa kembali.");
      return;
    }

    setBusy(true);
    try {
      await setPersistence(auth, browserLocalPersistence);
      if (mode === "register") {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(credential.user, { displayName: name.trim() });
        setUser(credential.user);
      } else {
        const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
        setUser(credential.user);
      }
      tutupModal();
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (authError) {
      setError(pesanError(authError));
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      setUser(null);
    } catch {
      setError("Logout belum berhasil. Periksa koneksi internet lalu coba lagi.");
      setOpen(true);
    }
  };

  return (
    <>
      <div className="zv-account-bar" aria-label="Akun pelanggan">
        {ready && user ? (
          <>
            <span className="zv-account-identity" title={user.email || "Akun pelanggan"}>
              <span className="zv-account-avatar" aria-hidden="true">{(user.displayName || user.email || "P").charAt(0).toUpperCase()}</span>
              <span className="zv-account-name">{user.displayName || user.email}</span>
            </span>
            <button type="button" className="zv-account-button zv-account-logout" onClick={handleLogout}>Keluar</button>
<<<<<<< HEAD
          </>
=======
>>>>>>> origin/main
        ) : (
          <>
            <button type="button" className="zv-account-button zv-account-login" onClick={() => bukaModal("login")}>Masuk</button>
            <button type="button" className="zv-account-button zv-account-register" onClick={() => bukaModal("register")}>Daftar</button>
<<<<<<< HEAD
          </>
=======
>>>>>>> origin/main
        )}
      </div>

      {open && (
        <div className="zv-auth-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) tutupModal(); }}>
          <section className="zv-auth-modal" role="dialog" aria-modal="true" aria-labelledby="zv-auth-title">
            <div className="zv-auth-heading-row">
              <div>
                <span className="zv-auth-eyebrow">AKUN PELANGGAN ZEEVANNA</span>
                <h2 id="zv-auth-title">{mode === "register" ? "Buat akun baru" : "Selamat datang kembali"}</h2>
              </div>
              <button type="button" className="zv-auth-close" aria-label="Tutup" onClick={tutupModal}>×</button>
            </div>
            <p className="zv-auth-description">{mode === "register" ? "Daftar untuk mengenali akun pelanggan Anda." : "Masuk menggunakan email dan password akun Anda."}</p>
            <form onSubmit={handleSubmit}>
              {mode === "register" && (
                <label className="zv-auth-field">Nama pelanggan
                  <input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama lengkap atau panggilan" required maxLength={100} />
                </label>
              )}
              <label className="zv-auth-field">Email
                <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" required />
              </label>
              <label className="zv-auth-field">Password
                <input type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === "register" ? "Minimal 6 karakter" : "Masukkan password"} minLength={mode === "register" ? 6 : undefined} required />
              </label>
              {mode === "register" && (
                <label className="zv-auth-field">Konfirmasi password
                  <input type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Ulangi password" minLength={6} required />
                </label>
              )}
              {error && <div className="zv-auth-error" role="alert">{error}</div>}
              <button className="zv-auth-submit" type="submit" disabled={busy}>{busy ? "Memproses…" : mode === "register" ? "Daftar akun" : "Masuk"}</button>
            </form>
            <div className="zv-auth-switch">
              {mode === "register" ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
              <button type="button" onClick={() => { setMode(mode === "register" ? "login" : "register"); setError(""); }}> {mode === "register" ? "Masuk" : "Daftar sekarang"}</button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
<<<<<<< HEAD
=======

</>
</>
>>>>>>> origin/main
