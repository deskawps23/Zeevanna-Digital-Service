import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

export const ROLE_BACKEND_VERIFIED = true;

export const ZEEVANNA_COLLECTIONS = Object.freeze({
  users: "users",
  partnerApplications: "partnerApplications",
  orders: "orders",
  tasks: "tasks",
  conversations: "conversations",
  messages: "messages",
  notifications: "notifications",
});

export const CHAT_CONTEXTS = Object.freeze(["support", "order", "task"]);

export const TASK_STATUSES = Object.freeze([
  "assigned",
  "accepted",
  "heading_to_pick_up",
  "picked_up",
  "in_service",
  "heading_to_delivery",
  "completed",
  "cancelled",
]);

function buildDefaultProfile(user) {
  return {
    role: "customer",
    displayName:
      user.displayName || (user.email ? user.email.split("@")[0] : "Pengguna Zeevanna"),
    email: user.email || "",
    phone: user.phoneNumber || "",
    accountStatus: "active",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    partnerType: null,
    verificationStatus: null,
    operatingDistrict: null,
    vehicleSummary: null,
  };
}

export async function ensureUserProfile(db, user) {
  if (!db || !user?.uid) {
    return {
      state: "unavailable",
      reason: "Profil akun belum tersedia di Firestore.",
    };
  }

  const userRef = doc(db, ZEEVANNA_COLLECTIONS.users, user.uid);

  try {
    let snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      await setDoc(userRef, buildDefaultProfile(user));
      snapshot = await getDoc(userRef);
    }

    if (!snapshot.exists()) {
      return {
        state: "unavailable",
        reason: "Profil akun belum tersedia di Firestore.",
      };
    }

    const profile = snapshot.data();
    const validRoles = ["customer", "partner", "admin"];

    if (!profile || !validRoles.includes(profile.role) || profile.accountStatus !== "active") {
      return {
        state: "unavailable",
        reason: "Profil role tidak valid atau akun tidak aktif.",
      };
    }

    if (
      profile.role === "partner" &&
      !["pending", "verified", "rejected"].includes(profile.verificationStatus)
    ) {
      return {
        state: "unavailable",
        reason: "Status verifikasi mitra tidak valid.",
      };
    }

    return {
      state: "ready",
      role: profile.role,
      profile,
    };
  } catch {
    return {
      state: "unavailable",
      reason: "Profil role tidak dapat dimuat. Akses personal dibatasi.",
    };
  }
}

export async function resolveUserRole(db, user) {
  return ensureUserProfile(db, user);
}

export async function submitCustomerProfile(user, { displayName, phone } = {}) {
  if (!ROLE_BACKEND_VERIFIED || !user?.uid) return { ok: false };
  try {
    return {
      ok: true,
      data: {
        role: "customer",
        displayName: displayName || user.displayName || "",
        email: user.email || "",
        phone: phone || "",
        accountStatus: "active",
        partnerType: null,
        verificationStatus: null,
        operatingDistrict: null,
        vehicleSummary: null,
      },
    };
  } catch {
    return { ok: false };
  }
}
