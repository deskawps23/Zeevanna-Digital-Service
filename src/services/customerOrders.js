import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

const db = getFirestore();
const ORDERS_COLLECTION = "zeevanna_orders";
const WEBHOOK_URL = import.meta.env.VITE_ZEEVANNA_WEBHOOK_URL || "";

const TEST_ID_PATTERN = /^(ZV-TEST|ZV-CEK|ZV-AUDIT)/i;

export function isTestOrderRecord(item) {
  const idVal = String(item?.orderCode || item?.id || "").trim();
  const serviceVal = String(item?.service || item?.kebutuhanLayanan || "").toLowerCase();
  return TEST_ID_PATTERN.test(idVal) || serviceVal.includes("audit sistem");
}

export async function fetchCustomerOrders(user) {
  if (!user?.uid) return [];
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where("customerUid", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
      .filter((item) => !isTestOrderRecord(item));
  } catch (err) {
    console.warn("Gagal memuat pesanan Firestore:", err?.code || err?.message || err);
    return [];
  }
}

export async function createCustomerIronOrder(user, payload) {
  const orderCode = `ZV-${Math.floor(1050 + Math.random() * 890)}`;
  const record = {
    orderCode,
    customerUid: user?.uid || "",
    customerEmail: user?.email || "",
    customerName: payload.customerName || user?.displayName || "Pelanggan Zeevanna",
    phone: payload.phone || "",
    mode: "Pelanggan",
    serviceId: "iron",
    service: "Setrika (Jasa Setrika)",
    zone: "Pilot Zona 1 • Kabupaten Pandeglang",
    district: payload.district || "Kec. Pandeglang",
    address: payload.address || "",
    schedule: payload.schedule || "Besok Pagi (08:00 - 11:00)",
    status: "active",
    orderStatus: "Menunggu Konfirmasi",
    createdAt: serverTimestamp(),
  };

  let firestoreId = orderCode;
  if (user?.uid) {
    const docRef = await addDoc(collection(db, ORDERS_COLLECTION), record);
    firestoreId = docRef.id;
  }

  if (WEBHOOK_URL) {
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Zeevanna-Digital-Service",
          targetSheet: "Pesanan",
          ...record,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (webhookErr) {
      console.warn("Webhook Apps Script gagal dikirim:", webhookErr?.message || webhookErr);
    }
  }

  return {
    id: firestoreId,
    orderCode,
    service: `${record.service} (${record.zone})`,
    schedule: record.schedule,
    note: record.address || "Penjemputan standar Zona 1",
    status: record.orderStatus,
  };
}
