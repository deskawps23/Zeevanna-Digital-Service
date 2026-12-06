import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

export function buildDefaultProfile(user, overrides = {}) {
  return {
    uid: user.uid,
    role: "customer",
    accountStatus: "active",
    displayName: overrides.displayName ?? user.displayName ?? "",
    email: user.email ?? "",
    phone: overrides.phone ?? "",
    partnerType: null,
    verificationStatus: null,
    operatingDistrict: null,
    vehicleSummary: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

export async function ensureUserProfile(db, user, overrides = {}) {
  if (!user?.uid) {
    return {
      ok: false,
      state: "unavailable",
      reason: "Sesi pengguna tidak valid.",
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
    };
  }
}
