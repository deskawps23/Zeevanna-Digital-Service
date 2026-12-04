import { doc, getDoc, serverTimestamp, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { db, getIdTokenResult } from "../firebaseAuth.js";

// Must only be enabled after restrictive Firestore Rules for user role documents
// have been deployed and reviewed. Default is fail-closed.
const ROLE_BACKEND_VERIFIED = import.meta.env.VITE_ROLE_BACKEND_VERIFIED === "true";

export async function resolveUserRole(user) {
  if (!user?.uid) return { state: "unavailable", reason: "Sesi Firebase tidak valid." };

  const tokenResult = await getIdTokenResult(user);
  if (tokenResult?.claims?.role === "admin") {
    return {
      state: "ready",
      role: "admin",
      profile: {
        role: "admin",
        accountStatus: "active",
        authority: "firebase-claim",
      },
    };
  }
  if (!ROLE_BACKEND_VERIFIED || !db) return { state: "unavailable", reason: "Backend profil role belum diverifikasi. Aplikasi personal tetap terkunci." };
  try {
    const snapshot = await getDoc(doc(db, "users", user.uid));
    if (!snapshot.exists()) return { state: "unavailable", reason: "Profil akun belum tersedia di Firestore." };
    const profile = snapshot.data();
    if (!profile || !["customer", "partner", "admin"].includes(profile.role) || profile.accountStatus !== "active") return { state: "unavailable", reason: "Profil role tidak valid atau akun tidak aktif." };
    if (profile.role === "partner" && !["pending", "verified", "rejected"].includes(profile.verificationStatus)) return { state: "unavailable", reason: "Status verifikasi mitra tidak valid." };
    return { state: "ready", role: profile.role, profile };
  } catch {
    return { state: "unavailable", reason: "Profil role tidak dapat dimuat. Akses personal dibatasi." };
  }
}

// Safe customer-only profile initialization. No client-supplied role is accepted.
export async function submitCustomerProfile(user, { displayName, phone }) {
  if (!ROLE_BACKEND_VERIFIED || !db || !user?.uid) return { ok: false };
  try {
    await setDoc(doc(db, "users", user.uid), {
      role: "customer",
      displayName,
      email: user.email || "",
      phone,
      accountStatus: "active",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      partnerType: null,
      verificationStatus: null,
      operatingDistrict: null,
      vehicleSummary: null,
    });
    return { ok: true };
  } catch { return { ok: false }; }
}

// Phase 1 data contracts only. No task, order, notification, or chat writes.
export const ZEEVANNA_COLLECTIONS = Object.freeze({
  users: "users", partnerApplications: "partnerApplications", orders: "orders",
  tasks: "tasks", conversations: "conversations", messages: "messages", notifications: "notifications",
});
export const CHAT_CONTEXTS = Object.freeze(["support", "order", "task"]);
export const TASK_STATUSES = Object.freeze(["assigned", "accepted", "heading_to_pickup", "picked_up", "in_service", "heading_to_delivery", "completed", "cancelled"]);
