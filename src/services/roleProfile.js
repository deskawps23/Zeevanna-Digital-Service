import { db } from "../firebaseAuth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

export function buildDefaultProfile(user, overrides = {}) {
  const rawName =
    overrides.displayName ??
    user?.displayName ??
    (user?.email ? user.email.split("@")[0] : "") ??
    "Pelanggan Zeevanna";
  const displayName = String(rawName).trim() || "Pelanggan Zeevanna";

  const email = String(user?.email || overrides.email || "").trim();
  const phone = String(overrides.phone ?? user?.phoneNumber ?? "").trim();

  return {
    role: "customer",
    displayName,
    email,
    phone,
    accountStatus: "active",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    partnerType: null,
    verificationStatus: null,
    operatingDistrict: null,
    vehicleSummary: null,
  };
}

export async function ensureUserProfile(db, user, overrides = {}) {
  if (!db || !user?.uid) {
    return {
      ok: false,
      state: "unavailable",
      reason: "Sesi autentikasi atau koneksi Firestore belum siap.",
      profile: null,
    };
  }

  const userRef = doc(db, "users", user.uid);

  try {
    let snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      const defaultProfile = buildDefaultProfile(user, overrides);
      await setDoc(userRef, defaultProfile, { merge: true });
      snapshot = await getDoc(userRef);
    }

    if (!snapshot.exists()) {
      console.error("[ensureUserProfile] Dokumen belum terbuat setelah setDoc:", {
        uid: user.uid,
      });
      return {
        ok: false,
        state: "unavailable",
        reason: "Profil akun belum tersedia di Firestore.",
        profile: null,
      };
    }

    return {
      ok: true,
      state: "ready",
      profile: snapshot.data(),
    };
  } catch (err) {
    console.error("[ensureUserProfile] Gagal menyusun/membaca profil Firestore:", {
      uid: user.uid,
      code: err?.code,
      message: err?.message,
      error: err,
    });
    return {
      ok: false,
      state: "unavailable",
      reason:
        err?.code === "permission-denied"
          ? "Akses tulis profil ditolak oleh aturan Firestore (validCustomerProfile)."
          : "Profil akun belum tersedia di Firestore.",
      error: err,
      profile: null,
    };
  }
}
export async function submitCustomerProfile(user, overrides = {}) {
  const merged = {
    role: "customer",
    accountStatus: "active",
    ...overrides,
  };
  return ensureUserProfile(db, user, merged);
}
export async function resolveUserRole(dbOrProfile, maybeUser, overrides = {}) {
  const merged = {
    role: "customer",
    accountStatus: "active",
    ...overrides,
  };

  let result;
  if (dbOrProfile && typeof dbOrProfile === "object" && !maybeUser) {
    if ("uid" in dbOrProfile) {
      result = await ensureUserProfile(db, dbOrProfile, merged);
    } else if ("role" in dbOrProfile || "profile" in dbOrProfile) {
      const rawProfile = dbOrProfile.profile ?? dbOrProfile;
      const rawRole = String(rawProfile?.role || "customer").trim().toLowerCase() || "customer";
      return {
        ok: true,
        state: "ready",
        role: rawRole,
        profile: {
          ...rawProfile,
          role: rawRole,
          accountStatus: rawProfile?.accountStatus || "active",
        },
      };
    }
  } else {
    result = await ensureUserProfile(dbOrProfile || db, maybeUser, merged);
  }

  if (result && typeof result === "object") {
    const resolvedRole = String(result.profile?.role || result.role || "customer").trim().toLowerCase() || "customer";
    return {
      ...result,
      role: resolvedRole,
      profile: result.profile
        ? {
            ...result.profile,
            role: resolvedRole,
            accountStatus: result.profile.accountStatus || "active",
          }
        : null,
    };
  }

  return {
    ok: false,
    state: "unavailable",
    role: "customer",
    profile: null,
  };
}
<<<<<<< HEAD
=======

export const PRIVILEGED_PORTAL_EMAILS = ["deskawiyatapraja@gmail.com"];
export const isPrivilegedPortalEmail = (email) => PRIVILEGED_PORTAL_EMAILS.includes(String(email || "").trim().toLowerCase());
>>>>>>> origin/main
