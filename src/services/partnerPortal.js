import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

const db = getFirestore();
const PARTNERS_COLLECTION = "zeevanna_partners";
const ORDERS_COLLECTION = "zeevanna_orders";
const WEBHOOK_URL = import.meta.env.VITE_ZEEVANNA_WEBHOOK_URL || "";

const TEST_ID_PATTERN = /^(TM-TEST|DRV-TEST|ZV-TEST|ZV-CEK|ZV-AUDIT)/i;

export function isTestPartnerRecord(item) {
  const idVal = String(item?.partnerCode || item?.id || "").trim();
  const nameVal = String(item?.partnerName || item?.nama || "").toLowerCase();
  return (
    TEST_ID_PATTERN.test(idVal) ||
    nameVal.includes("uji mitra") ||
    nameVal.includes("uji pelanggan") ||
    nameVal.includes("uji coba")
  );
}

export function isTestOrderRequest(item) {
  const idVal = String(item?.orderCode || item?.id || "").trim();
  const serviceVal = String(item?.service || item?.kebutuhanLayanan || "").toLowerCase();
  const customerVal = String(item?.customerName || item?.nama || "").toLowerCase();
  return (
    TEST_ID_PATTERN.test(idVal) ||
    serviceVal.includes("audit sistem") ||
    customerVal.includes("uji coba") ||
    customerVal.includes("uji pelanggan")
  );
}

export async function fetchOpenCustomerRequests() {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where("status", "==", "active"),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
      .filter((item) => !isTestOrderRequest(item));
  } catch (err) {
    console.warn("Gagal memuat permintaan pelanggan:", err?.code || err?.message || err);
    return [];
  }
}

export async function updateOrderProgressByPartner(orderId, nextStatus, partnerUser) {
  if (!orderId) return;
  const orderRef = doc(db, ORDERS_COLLECTION, orderId);
  const patch = {
    orderStatus: nextStatus,
    assignedPartnerUid: partnerUser?.uid || "",
    assignedPartnerLabel: partnerUser?.displayName || partnerUser?.email || "Mitra Zona 1",
    updatedAt: serverTimestamp(),
  };

  await updateDoc(orderRef, patch);

  if (WEBHOOK_URL) {
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Zeevanna-Digital-Service",
          targetSheet: "Pesanan",
          recordType: "partner_order_update",
          docId: orderId,
          orderStatus: nextStatus,
          assignedPartnerLabel: patch.assignedPartnerLabel,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (webhookErr) {
      console.warn("Webhook update status mitra gagal:", webhookErr?.message || webhookErr);
    }
  }
}

export async function fetchPartnerApplications(user) {
  if (!user?.uid) return [];
  try {
    const q = query(
      collection(db, PARTNERS_COLLECTION),
      where("applicantUid", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
      .filter((item) => !isTestPartnerRecord(item));
  } catch (err) {
    console.warn("Gagal memuat pengajuan mitra:", err?.code || err?.message || err);
    return [];
  }
}

export async function submitPartnerApplication(user, payload) {
  const isJek = payload.roleType === "jek";
  const partnerCode = isJek
    ? `DRV-${Math.floor(100 + Math.random() * 899)}`
    : `MTR-${Math.floor(100 + Math.random() * 899)}`;

  const record = {
    partnerCode,
    applicantUid: user?.uid || "",
    applicantEmail: user?.email || "",
    partnerName: (payload.partnerName || "").trim(),
    phone: (payload.phone || "").trim(),
    roleType: payload.roleType || "ironing",
    roleLabel: isJek ? "Mitra Driver Vanna Jek" : "Mitra Zee Trika",
    expertise: isJek ? "Antar Jemput Jarak (Settlement Harian)" : "Setrika Pakaian Rapi",
    zone: "Zona 1 - Kabupaten Pandeglang",
    district: payload.district || "Kec. Pandeglang",
    address: (payload.address || "").trim(),
    vehicleType: isJek ? (payload.vehicleType || "").trim() : "",
    plateNumber: isJek ? (payload.plateNumber || "").trim().toUpperCase() : "",
    settlementScheme: isJek ? "Harian (Tarif Berbasis Jarak)" : "Terjadwal Operasional Zona 1",
    status: "active",
    verificationStatus: "Menunggu Verifikasi",
    createdAt: serverTimestamp(),
  };

  let firestoreId = partnerCode;
  if (user?.uid) {
    const docRef = await addDoc(collection(db, PARTNERS_COLLECTION), record);
    firestoreId = docRef.id;
  }

  if (WEBHOOK_URL) {
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Zeevanna-Digital-Service",
          targetSheet: isJek ? "Mitra_Driver" : "FormTimMitra",
          recordType: "partner_application",
          ...record,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (webhookErr) {
      console.warn("Webhook Apps Script mitra gagal dikirim:", webhookErr?.message || webhookErr);
    }
  }

  return {
    id: firestoreId,
    ...record,
  };
}

export const PRIVILEGED_PORTAL_EMAILS = ["deskawiyatapraja@gmail.com"];
export const isPrivilegedPortalEmail = (email) => PRIVILEGED_PORTAL_EMAILS.includes(String(email || "").trim().toLowerCase());
