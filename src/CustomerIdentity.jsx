import { useCallback, useEffect, useRef, useState } from "react";
import {
  auth,
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "./firebaseAuth.js";
import "./styles/customer-identity.css";

function authErrorMessage(error) {
  switch (error?.code) {
    case "auth/invalid-email": return "Format email belum benar. Periksa kembali alamat email Anda.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password": return "Email atau password tidak sesuai. Silakan periksa kembali.";
    case "auth/email-already-in-use": return "Email ini sudah terdaftar. Silakan masuk menggunakan akun Anda.";
    case "auth/weak-password": return "Password terlalu mudah ditebak. Gunakan minimal 6 karakter.";
    case "auth/too-many-requests": return "Terlalu banyak percobaan. Silakan tunggu sebentar lalu coba lagi.";
    case "auth/network-request-failed": return "Koneksi internet sedang bermasalah. Periksa koneksi lalu coba lagi.";
    case "auth/operation-not-allowed": return "Pendaftaran email/password belum diaktifkan di Firebase Console.";
    default: return "Proses belum berhasil. Periksa koneksi dan konfigurasi Firebase Authentication.";
  }
}

export default function CustomerIdentity() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [modal, setModal] = useState("");
  const [showOrders, setShowOrders] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const userRef = useRef(null);
  const requestAuthRef = useRef(null);

  useEffect(() => {
    if (!auth) {
      setReady(true);
      return undefined;
    }
    return onAuthStateChanged(auth, (nextUser) => {
      userRef.current = nextUser;
      setUser(nextUser);
      setReady(true);
    }, () => {
      userRef.current = null;
      setUser(null);
      setReady(true);
    });
  }, []);

  const openAuth = useCallback((mode = "login") => {
    setError("");
    setPassword("");
    setConfirmPassword("");
    setModal(mode);
  }, []);
  requestAuthRef.current = openAuth;

  // Help signed-in customers start a form with their Firebase profile identity.
  useEffect(() => {
    if (!user) return;
    const fillProfile = () => {
      const fields = [
        { selector: "#zv-nama, #zv-jek-nama, #pel-nama", value: user.displayName },
        { selector: 'input[type="email"], #zv-email, #pel-email', value: user.email },
      ];
      fields.forEach(({ selector, value }) => {
        if (!value) return;
        document.querySelectorAll(selector).forEach((input) => {
          if (input.value) return;
          const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
          setter?.call(input, value);
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.dispatchEvent(new Event("change", { bubbles: true }));
        });
      });
    };
    fillProfile();
    const observer = new MutationObserver(fillProfile);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [user]);

  // Authentication is required at confirmation, not for browsing or previewing.
  // The legacy Sheets endpoint is not owner-authenticated, so its system-write
  // button is deliberately disabled here rather than presenting a false save.
  useEffect(() => {
    const handleConfirmation = (event) => {
      const target = event.target instanceof Element ? event.target : event.target?.parentElement;
      const control = target?.closest("a, button");
      if (!control || !control.closest(".zv-preview-box")) return;
      const label = (control.textContent || "").trim();
      const isSystemWrite = control.tagName === "BUTTON" && /simpan.*(sistem|order ke)/i.test(label);
      const isWhatsAppConfirmation = control.tagName === "A" && /wa\.me\//i.test(control.href) && /konfirmasi|pesan via whatsapp/i.test(label);
      if (!isSystemWrite && !isWhatsAppConfirmation) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation?.();
      const currentUser = userRef.current;
      if (!currentUser) {
        requestAuthRef.current?.("login");
        return;
      }
      if (isSystemWrite) {
        const box = control.closest(".zv-preview-box");
        let notice = box.querySelector(".zv-owner-backend-notice");
        if (!notice) {
          notice = document.createElement("p");
          notice.className = "zv-owner-backend-notice";
          notice.setAttribute("role", "status");
          control.insertAdjacentElement("afterend", notice);
        }
        notice.textContent = "Pesanan belum disimpan. Penyimpanan pesanan belum dapat mengikat UID akun secara aman; gunakan konfirmasi WhatsApp atau hubungi layanan pelanggan.";
        return;
      }

      // WhatsApp remains a manual confirmation channel; include the verified
      // Firebase UID so the request can be associated with the signed-in customer.
      try {
        const url = new URL(control.href);
        const message = url.searchParams.get("text") || "";
        url.searchParams.set("text", `${message}\nUID Pelanggan Firebase: ${currentUser.uid}\nEmail akun: ${currentUser.email || "-"}`);
        window.open(url.toString(), "_blank", "noopener,noreferrer");
      } catch {
        window.open(control.href, "_blank", "noopener,noreferrer");
      }
    };
    document.addEventListener("click", handleConfirmation, true);
    return () => document.removeEventListener("click", handleConfirmation, true);
  }, []);

  const submitAuth = async (event) => {
    event.preventDefault();
    setError("");
    if (!auth) {
      setError("Firebase Authentication belum dikonfigurasi. Anda tetap dapat melihat layanan dan membuat pratinjau.");
      return;
    }
    if (modal === "register" && !name.trim()) {
      setError("Nama pelanggan perlu diisi.");
      return;
    }
    if (modal === "register" && password !== confirmPassword) {
      setError("Konfirmasi password belum sama.");
      return;
    }
    setBusy(true);
    try {
      await setPersistence(auth, browserLocalPersistence);
      if (modal === "register") {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(credential.user, { displayName: name.trim() });
        userRef.current = credential.user;
        setUser(credential.user);
      } else {
        const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
        userRef.current = credential.user;
        setUser(credential.user);
      }
      setModal("");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (authError) {
      setError(authErrorMessage(authError));
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      userRef.current = null;
      setUser(null);
      setShowOrders(false);
    } catch {
      setError("Logout belum berhasil. Periksa koneksi internet lalu coba lagi.");
      setModal("login");
    }
  };

  return (
    <>
      <div className="zv-customer-account" aria-label="Akun pelanggan">
        {!ready ? <span className="zv-customer-status">Memeriksa akun…</span> : user ? (
          <>
            <span className="zv-customer-status" title={user.email || "Akun pelanggan"}>
              <span className="zv-customer-dot" /> Sudah masuk{user.displayName ? ` • ${user.displayName}` : ""}
            </span>
            <button type="button" className="zv-customer-button zv-customer-secondary" onClick={() => setShowOrders(true)}>Pesanan Saya</button>
            <button type="button" className="zv-customer-button" onClick={logout}>Keluar</button>
          </>
        ) : (
          <>
            <span className="zv-customer-status">Mode tamu</span>
            <button type="button" className="zv-customer-button zv-customer-secondary" onClick={() => openAuth("login")}>Masuk</button>
            <button type="button" className="zv-customer-button" onClick={() => openAuth("register")}>Daftar</button>
          </>
        )}
      </div>

      {showOrders && (
        <div className="zv-customer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowOrders(false); }}>
          <section className="zv-customer-dialog" role="dialog" aria-modal="true" aria-labelledby="zv-orders-title">
            <button type="button" className="zv-customer-close" aria-label="Tutup" onClick={() => setShowOrders(false)}>×</button>
            <span className="zv-customer-eyebrow">AKUN PELANGGAN</span>
            <h2 id="zv-orders-title">Pesanan Saya</h2>
            <p>Belum ada riwayat yang dapat ditampilkan. Penyimpanan yang tersedia belum menyediakan daftar pesanan yang dapat difilter aman berdasarkan UID akun Anda.</p>
            <button type="button" className="zv-customer-button" onClick={() => setShowOrders(false)}>Kembali ke layanan</button>
          </section>
        </div>
      )}

      {modal && (
        <div className="zv-customer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(""); }}>
          <section className="zv-customer-dialog" role="dialog" aria-modal="true" aria-labelledby="zv-auth-title">
            <div className="zv-customer-dialog-heading">
              <div><span className="zv-customer-eyebrow">AKUN PELANGGAN ZEEVANNA</span><h2 id="zv-auth-title">{modal === "register" ? "Buat akun baru" : "Masuk ke akun pelanggan"}</h2></div>
              <button type="button" className="zv-customer-close" aria-label="Tutup" onClick={() => setModal("")}>×</button>
            </div>
            <p>Masuk untuk menggunakan identitas Firebase saat mengonfirmasi permintaan layanan.</p>
            <form onSubmit={submitAuth}>
              {modal === "register" && <label className="zv-customer-field">Nama pelanggan<input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={100} /></label>}
              <label className="zv-customer-field">Email<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
              <label className="zv-customer-field">Password<input type="password" autoComplete={modal === "register" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={6} required /></label>
              {modal === "register" && <label className="zv-customer-field">Konfirmasi password<input type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength={6} required /></label>}
              {error && <p className="zv-customer-error" role="alert">{error}</p>}
              <button className="zv-customer-button zv-customer-submit" type="submit" disabled={busy}>{busy ? "Memproses…" : modal === "register" ? "Daftar akun" : "Masuk"}</button>
            </form>
            <p className="zv-customer-switch">{modal === "register" ? "Sudah punya akun?" : "Belum punya akun?"} <button type="button" onClick={() => openAuth(modal === "register" ? "login" : "register")}>{modal === "register" ? "Masuk" : "Daftar"}</button></p>
          </section>
        </div>
      )}
    </>
  );
}
