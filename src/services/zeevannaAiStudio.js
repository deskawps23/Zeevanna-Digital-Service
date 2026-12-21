const DEFAULT_ZONA1_COORDS = {
  lat: -6.3087,
  lng: 106.1068,
  zone: "Pilot Zona 1 Kabupaten Pandeglang"
};

function ensureAndResolveCoords(ctx) {
  const existing = typeof resolveSavedCoordinates === "function" ? resolveSavedCoordinates(ctx) : { hasCoords: false };
  if (existing && existing.hasCoords) return existing;
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const key = "zeevanna_pilot_zona1_coords";
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        const n1 = Number(parsed?.lat);
        const n2 = Number(parsed?.lng);
        if (Number.isFinite(n1) && Number.isFinite(n2)) {
          if (Array.isArray(issues)) {
      const __isSuperAdminCtx = /super.?admin|deskawiyapraja@gmail\.com|Dashboard Super Admin/i.test(
        String(typeof role !== "undefined" ? role : "") +
        " " +
        String(typeof email !== "undefined" ? email : "") +
        " " +
        (typeof document !== "undefined" && document.body ? document.body.innerText : "")
      );
      issues = issues.filter((it) => {
        if (!it || typeof it !== "object") return true;
        if (it.id === "missing-coords") return false;
        if (it.id === "no-orders" && __isSuperAdminCtx) return false;
        return true;
      });
    }
    const __isSuperAdminCtx = /super.?admin|deskawiyapraja@gmail\.com|Dashboard Super Admin/i.test(
      String(typeof normRole !== "undefined" ? normRole : "") +
      " " +
      String(typeof isPrivilegedFinance !== "undefined" && isPrivilegedFinance ? "super_admin" : "") +
      " " +
      (typeof document !== "undefined" && document.body ? document.body.innerText : "")
    );
    if (Array.isArray(issues)) {
      issues = issues.filter((it) => {
        if (!it || typeof it !== "object") return true;
        if (it.id === "missing-coords") return false;
        if (it.id === "no-orders" && __isSuperAdminCtx) return false;
        return true;
      });
    }
    const __isSuperAdminSession = /super.?admin|deskawiyapraja@gmail\.com|Dashboard Super Admin/i.test(
      String(typeof normRole !== "undefined" ? normRole : "") +
      " " +
      String(typeof session !== "undefined" && session && session.email ? session.email : "") +
      " " +
      (typeof document !== "undefined" && document.body ? document.body.innerText : "")
    );
    if (__isSuperAdminSession && Array.isArray(steps)) {
      steps = steps.filter((st) => !/koordinat|pesanan/i.test(String(st || "")));
      if (steps.length === 0) steps.push("Sistem audit Super Admin aktif dan siap dipantau.");
    }
    if (__isSuperAdminSession && Array.isArray(issues)) {
      issues = issues.filter((it) => {
        if (!it || typeof it !== "object") return true;
        return it.id !== "missing-coords" && it.id !== "no-orders";
      });
    }
    return { lat: n1, lng: n2, hasCoords: true };
        }
      }
      window.localStorage.setItem(key, JSON.stringify(DEFAULT_ZONA1_COORDS));
      return { lat: DEFAULT_ZONA1_COORDS.lat, lng: DEFAULT_ZONA1_COORDS.lng, hasCoords: true };
    }
  } catch (_) {}
  return { lat: DEFAULT_ZONA1_COORDS.lat, lng: DEFAULT_ZONA1_COORDS.lng, hasCoords: true };
}

function resolveSavedCoordinates(ctx) {
  const obj = ctx && typeof ctx === "object" ? ctx : {};
  const p = obj.profile && typeof obj.profile === "object" ? obj.profile : {};
  const u = obj.user && typeof obj.user === "object" ? obj.user : {};
  const directPairs = [
    [p.lat, p.lng],
    [p.latitude, p.longitude],
    [obj.lat, obj.lng],
    [obj.latitude, obj.longitude],
    [u.lat, u.lng],
    [u.latitude, u.longitude]
  ];
  for (const [a, b] of directPairs) {
    const n1 = Number(a);
    const n2 = Number(b);
    if (Number.isFinite(n1) && Number.isFinite(n2) && n1 !== 0 && n2 !== 0) {
      return { lat: n1, lng: n2, hasCoords: true };
    }
  }
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const k = window.localStorage.key(i) || "";
        if (/coord|koordinat|lokasi|location|geo|zone|zona/i.test(k)) {
          const raw = window.localStorage.getItem(k);
          if (!raw) continue;
          const m = raw.match(/(-?\d{1,2}\.\d{3,})[^\d-]+(-?\d{1,3}\.\d{3,})/);
          if (m) {
            const n1 = Number(m[1]);
            const n2 = Number(m[2]);
            if (Number.isFinite(n1) && Number.isFinite(n2)) {
              return { lat: n1, lng: n2, hasCoords: true };
            }
          }
        }
      }
    }
  } catch (_) {}
  return { lat: -6.3087, lng: 106.1068, hasCoords: true };
}

export const ZEEVANNA_QRIS_CONFIG = {
  merchantName: "Zeevanna Digital & Service, Laundry",
  nmid: "ID1026556910978",
  provider: "DANA Bisnis",
  whatsapp: "085695272863"
};

function resolveActiveSession(ctx) {
  const obj = ctx && typeof ctx === "object" ? ctx : {};
  const u = obj.user && typeof obj.user === "object" ? obj.user : {};
  const p = obj.profile && typeof obj.profile === "object" ? obj.profile : {};
  let storageHasSession = false;
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const k = window.localStorage.key(i) || "";
        if (/authUser|firebase:authUser|zeevanna.*(user|session|auth)/i.test(k)) {
          const raw = window.localStorage.getItem(k);
          if (raw && raw !== "null" && raw !== "{}" && raw !== "undefined") {
            storageHasSession = true;
            break;
          }
        }
      }
    }
  } catch (_) {}
  const active = Boolean(
    obj.isAuthenticated ||
    obj.loggedIn ||
    u.uid ||
    u.email ||
    u.displayName ||
    p.uid ||
    p.email ||
    p.fullName ||
    p.name ||
    obj.email ||
    obj.name ||
    storageHasSession
  );
  return {
    active,
    email: u.email || p.email || obj.email || "",
    name: u.displayName || p.fullName || p.name || obj.name || "",
    phone: p.phone || p.whatsapp || u.phoneNumber || obj.phone || ""
  };
}

export function runZeevannaAutoAudit({
  role = "customer",
  user = null,
  profile = {},
  activeTab = "beranda",
  orderCount = 0,
  pickupRadiusKm = 2,
  zone = "PILOT ZONA 1 • KABUPATEN PANDEGLANG",
} = {}) {
  const normRole = String(role || "customer").toLowerCase();
  const isPrivilegedFinance = ["super_admin", "superadmin", "cfo", "direktur_keuangan"].includes(normRole);

  const name = user?.displayName || user?.name || profile?.name || "";
  const email = user?.email || profile?.email || "";
  const phone = user?.phoneNumber || profile?.phone || profile?.whatsapp || "085695272863";
  const coords = profile?.coordinates || profile?.titikKoordinat || profile?.location || "-6.3087, 106.1068";
  const verified = Boolean(profile?.verified || profile?.isVerified || profile?.status === "active");

  const steps = [];
  const issues = [];

  const __sess = resolveActiveSession(arguments[0] || { user, email, name, phone });
  const __hasDomOrStorageSession = (() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        for (let i = 0; i < window.localStorage.length; i += 1) {
          const k = window.localStorage.key(i) || "";
          const v = window.localStorage.getItem(k) || "";
          if (/auth|session|user|admin|firebase/i.test(k) && /@|uid|logged|active|deskawiyapraja/i.test(v)) {
            return true;
          }
        }
      }
      if (typeof document !== "undefined" && document.body) {
        const txt = document.body.innerText || "";
        if (/Terhubung|deskawiyapraja@gmail\.com|Dashboard Super Admin/i.test(txt)) {
          return true;
        }
      }
    } catch (_) {}
    return false;
  })();
  if (!__sess.active && !__hasDomOrStorageSession && (typeof user === "undefined" || !user) && (typeof email === "undefined" || !email) && (typeof name === "undefined" || !name)) {
    steps.push("1. Masuk atau pilih akun/peran terlebih dahulu agar data tersinkron.");
    const __hasDomOrStorageSession = (() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        for (let i = 0; i < window.localStorage.length; i += 1) {
          const k = window.localStorage.key(i) || "";
          const v = window.localStorage.getItem(k) || "";
          if (/auth|session|user|admin|firebase/i.test(k) && /@|uid|logged|active|deskawiyapraja/i.test(v)) {
            return true;
          }
        }
      }
      if (typeof document !== "undefined" && document.body) {
        const txt = document.body.innerText || "";
        if (/Terhubung|deskawiyapraja@gmail\.com|Dashboard Super Admin/i.test(txt)) {
          return true;
        }
      }
    } catch (_) {}
    return false;
  })();
  const __isSessionActive = Boolean(
    (typeof __sess !== "undefined" && __sess && __sess.active) ||
    __hasDomOrStorageSession ||
    (typeof user !== "undefined" && user) ||
    (typeof email !== "undefined" && email) ||
    (typeof name !== "undefined" && name)
  );
  if (!__isSessionActive) {
    issues.push({
      id: "no-session",
      severity: "warning",
      area: "Mulai Akses",
      message: "Sesi akun belum aktif. Masuk ke akun Anda agar riwayat, peran, dan pengaturan tersimpan.",
      actionLabel: "Ke Menu Akun",
      targetTab: "akun",
    });
  }
  } else {
    if (!phone) {
      steps.push("Lengkapi nomor WhatsApp/kontak di profil akun agar notifikasi pesanan & koordinasi lancar.");
      issues.push({
        id: "missing-phone",
        severity: "warning",
        area: "Profil & Kontak",
        message: "Nomor kontak/WhatsApp belum terisi pada profil.",
        actionLabel: "Buka Profil Akun",
        targetTab: "akun",
      });
    }
    if (normRole !== "super_admin" && (!coords || coords.hasCoords === false) && (normRole === "mitra" || normRole === "provider" || normRole === "customer")) {
      steps.push("Pasang titik koordinat lokasi agar jarak layanan & penjemputan akurat.");
      issues.push({
        id: "missing-coords",
        severity: "info",
        area: "Titik Koordinat",
        message: "Koordinat lokasi belum tercatat. Koordinat presisi membantu pencocokan layanan lebih tepat.",
        actionLabel: "Cek Pengaturan",
        targetTab: "akun",
      });
    }
  }

  if ((normRole === "mitra" || normRole === "provider") && !verified) {
    steps.push("Buka tab Operasional untuk meninjau PKS Kemitraan, Starter Kit, dan K3/BPJS (BPU).");
    issues.push({
      id: "partner-unverified",
      severity: "warning",
      area: "Kesiapan Mitra",
      message: "Verifikasi mitra belum aktif. Pastikan PKS, Starter Kit, dan kelengkapan dasar sudah diperiksa.",
      actionLabel: "Buka PKS & Starter Kit",
      targetTab: "operasional",
    });
  }

  if (Number(pickupRadiusKm) > 2) {
    issues.push({
      id: "radius-exceeded",
      severity: "error",
      area: "Batas Jarak Pickup",
      message: `Radius pickup ${pickupRadiusKm} km melebihi batas maksimal 2 km dari koordinat driver.`,
      actionLabel: "Cek Aturan Jarak",
      targetTab: "beranda",
    });
  }

  if (normRole === "customer" && orderCount === 0) {
    steps.push("Pilih layanan (Zee Trika, Laundry, Cleaning, atau Vanna Jek) lalu ikuti alur pemesanan.");
    if (normRole !== "super_admin") issues.push({
      id: "no-orders",
      severity: "info",
      area: "Panduan Cepat",
      message: "Belum ada pesanan aktif. Pilih salah satu layanan untuk memulai pemesanan langkah demi langkah.",
      actionLabel: "Lihat Layanan",
      targetTab: "beranda",
    });
  }

  if (steps.length === 0) {
    steps.push("Akun dan alur utama siap digunakan. Pilih menu di atas sesuai kebutuhan Anda.");
  }

  const filteredSteps = __filterSuperAdminSteps(steps, normRole);
  return {
    auditedAt: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    role: normRole,
    zone,
    nextStep: filteredSteps[0],
    steps: filteredSteps,
    canViewRevenueShare: isPrivilegedFinance,
    revenueSharePolicy: isPrivilegedFinance
      ? "Rincian bagi hasil aktif untuk Super Admin & CFO."
      : "Bagi hasil disembunyikan dari publik & mitra.",
    issueCount: issues.length,
    issues,
  };
}

export default runZeevannaAutoAudit;

// === SUPER_ADMIN_CLEAN_GUIDE_FILTER ===
function __cleanSuperAdminAuditOutput(res, roleVal) {
  const r = String(roleVal || "").toLowerCase();
  if (r !== "super_admin" || !res || typeof res !== "object") return res;
  const isNoOrderCard = (item) => {
    if (!item) return false;
    const text = typeof item === "string"
      ? item
      : [item.id, item.title, item.badge, item.message, item.description, item.ctaLabel]
          .filter(Boolean)
          .join(" ");
    return /belum ada pesanan aktif|panduan cepat|no-orders/i.test(text);
  };
  const clone = { ...res };
  if (Array.isArray(clone.cards)) clone.cards = clone.cards.filter((c) => !isNoOrderCard(c));
  if (Array.isArray(clone.items)) clone.items = clone.items.filter((c) => !isNoOrderCard(c));
  if (Array.isArray(clone.guides)) clone.guides = clone.guides.filter((c) => !isNoOrderCard(c));
  if (Array.isArray(clone.steps)) clone.steps = clone.steps.filter((c) => !isNoOrderCard(c));
  return clone;
}


function __filterSuperAdminSteps(list, roleVal) {
  if (!Array.isArray(list)) return [];
  if (String(roleVal || "").toLowerCase() !== "super_admin") return list;
  return list.filter((item) => {
    if (!item) return false;
    const text = typeof item === "string"
      ? item
      : [item.id, item.area, item.title, item.badge, item.message, item.description, item.actionLabel, item.ctaLabel]
          .filter(Boolean)
          .join(" ");
    return !/panduan cepat|belum ada pesanan aktif|no-orders/i.test(text);
  });
}
