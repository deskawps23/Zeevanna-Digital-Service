const TEST_MARKERS = ["ZV-TEST", "ZV-CEK", "ZV-AUDIT", "TM-TEST", "UJI COBA", "UJI PELANGGAN", "UJI MITRA", "AUDIT SISTEM"];

export function isTestOrAuditRecord(row = {}) {
  const hay = [
    row.orderCode,
    row.id,
    row.partnerCode,
    row.customerName,
    row.partnerName,
    row.service,
    row.statusNote,
  ]
    .filter(Boolean)
    .join(" ")
    .toUpperCase();

  return TEST_MARKERS.some((marker) => hay.includes(marker));
}

export function filterCustomerOrders(rows = [], user = null) {
  return rows.filter((row) => {
    if (isTestOrAuditRecord(row)) return false;
    if (user?.uid && row.customerUid) {
      return row.customerUid === user.uid;
    }
    if (user?.email && row.customerEmail) {
      return String(row.customerEmail).toLowerCase() === String(user.email).toLowerCase();
    }
    return true;
  });
}

export function filterPartnerRequests(rows = []) {
  return rows.filter((row) => {
    if (isTestOrAuditRecord(row)) return false;
    const st = String(row.orderStatus || row.status || "").toLowerCase();
    return st !== "dibatalkan" && st !== "cancelled";
  });
}
