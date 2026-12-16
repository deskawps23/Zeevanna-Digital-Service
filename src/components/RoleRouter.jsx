import { useCallback, useEffect, useRef, useState } from "react";
import { auth, browserLocalPersistence, createUserWithEmailAndPassword, onAuthStateChanged, setPersistence, signInWithEmailAndPassword, signOut } from "../firebaseAuth.js";
import PublicLanding from "./PublicLanding.jsx";
import CustomerApp from "./CustomerApp.jsx";
import AdminApp from "./AdminApp.jsx";
import PartnerApp, { PartnerPendingScreen } from "./PartnerApp.jsx";
import AppFooter from "./AppFooter.jsx";
import { resolveUserRole } from "../services/roleProfile.js";
import "../styles/role-apps.css";

function AuthDialog({ open, onClose, onAuthed }) {
 const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
 if (!open) return null;
 const submit = async (event) => { event.preventDefault(); setBusy(true); setError(""); try { if (!auth) throw new Error("Firebase Authentication belum dikonfigurasi."); await setPersistence(auth, browserLocalPersistence); const result = await signInWithEmailAndPassword(auth, email.trim(), password); onAuthed(result.user); onClose(); } catch { setError("Email/password tidak sesuai atau Firebase Authentication tidak tersedia."); } finally { setBusy(false); } };
 return <div className="zv-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><section className="zv-dialog" role="dialog" aria-modal="true"><button className="zv-close" onClick={onClose} aria-label="Tutup">×</button><h2>Masuk</h2><form onSubmit={submit}><label className="zv-field">Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label><label className="zv-field">Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>{error && <p className="zv-form-error" role="alert">{error}</p>}<button className="zv-button full" disabled={busy}>{busy ? "Memeriksa…" : "Masuk"}</button></form></section></div>;
}
function SafeRoleScreen({ title, message, onLogout }) { return <div className="zv-safe-screen"><main><section className="zv-panel"><span className="zv-kicker">AKSES AMAN ZEEVANNA</span><h1>{title}</h1><p>{message}</p><button className="zv-button danger" onClick={onLogout}>Keluar</button></section></main><AppFooter /></div>; }
const getStoredIntendedRole = () => {
  try {
    if (typeof window !== "undefined" && window.__zvIntendedRole) {
      return String(window.__zvIntendedRole).trim().toLowerCase();
    }
    if (typeof globalThis !== "undefined" && globalThis.__zvIntendedRole) {
      return String(globalThis.__zvIntendedRole).trim().toLowerCase();
    }
    if (typeof sessionStorage !== "undefined") {
      const s = sessionStorage.getItem("zv_forced_portal_role");
      if (s) return String(s).trim().toLowerCase();
    }
    if (typeof localStorage !== "undefined") {
      const l = localStorage.getItem("zv_forced_portal_role");
      if (l) return String(l).trim().toLowerCase();
    }
  } catch (_) {}
  return "";
};

export default function RoleRouter() {
 const [user, setUser] = useState(null); const [authReady, setAuthReady] = useState(false); const [profileState, setProfileState] = useState({ state: "loading" }); const [authOpen, setAuthOpen] = useState(false); const userRef = useRef(null); const requestRef = useRef(null);
 const loadRole = useCallback(async (currentUser) => { userRef.current = currentUser; setUser(currentUser); if (!currentUser) { setProfileState({ state: "guest" }); return; } setProfileState({ state: "loading" }); const result = await resolveUserRole(currentUser); if (userRef.current?.uid === currentUser.uid) setProfileState(result); }, []);
 useEffect(() => { if (!auth) { setAuthReady(true); return undefined; } return onAuthStateChanged(auth, (next) => { setAuthReady(true); loadRole(next); }, () => { userRef.current = null; setUser(null); setProfileState({ state: "unavailable", reason: "Sesi Authentication tidak dapat diverifikasi." }); setAuthReady(true); }); }, [loadRole]);
 requestRef.current = (nextUser) => loadRole(nextUser);
 const logout = async () => { try { await signOut(auth); userRef.current = null; setUser(null); setProfileState({ state: "guest" }); } catch { setProfileState({ state: "unavailable", reason: "Logout belum berhasil. Coba lagi." }); } };
 if (!authReady) return <div className="zv-auth-loading" role="status">Memeriksa sesi Zeevanna…</div>;
 if (!user) return <><PublicLanding onAuthenticated={(next) => requestRef.current?.(next)} /><AuthDialog open={authOpen} onClose={() => setAuthOpen(false)} onAuthed={(next) => requestRef.current?.(next)} /></>;
 if (profileState.state === "loading") return <div className="zv-auth-loading" role="status">Memeriksa profil akses…</div>;
 if (profileState.state !== "ready") {
    const fallbackCustomer = {
      ...(profileState?.profile || {}),
      uid: user?.uid || profileState?.profile?.uid || "",
      email: user?.email || profileState?.profile?.email || "",
      role: "customer",
      accountStatus: "active"
    };
    return <CustomerApp user={user} profile={fallbackCustomer} logout={logout} onRefreshProfile={safeRefreshProfile} />;
  }
 const safeRefreshProfile = typeof onRefreshProfile === 'function' ? onRefreshProfile : () => {};
  const normRole = String(profileState?.role || (profileState?.profile?.role) || "").trim().toLowerCase();
  const normIntended = getStoredIntendedRole();
  const isPartner = ["partner", "mitra"].includes(normRole) || ["partner", "mitra"].includes(normIntended);
  const isAdmin = ["admin", "penyedia", "provider", "super_admin", "superadmin"].includes(normRole) || ["admin", "penyedia", "provider", "super_admin", "superadmin"].includes(normIntended);
  if (isPartner) return <PartnerApp user={user} profile={profileState?.profile} logout={logout} onLogout={logout} />;
 if (isAdmin) return <AdminApp user={user} profile={profileState?.profile} logout={logout} onLogout={logout} />;
 const defaultCustomer = {
    ...(profileState?.profile || {}),
    uid: user?.uid || profileState?.profile?.uid || "",
    email: user?.email || profileState?.profile?.email || "",
    role: "customer",
    accountStatus: "active"
  };
  return <CustomerApp user={user} profile={defaultCustomer} logout={logout} onLogout={logout} onRefreshProfile={safeRefreshProfile} />;
}
