export const PAYOUT_MODES = {
  HARIAN: "harian",
  PERIODE: "periode",
};

export const SERVICE_RULES = {
  "01-vanna-jek": {
    kode: "01",
    nama: "Vanna Jek",
    modelTarif: "jarak",
    tarifDasar: 8000,
    tarifPerKm: 2500,
    pencairan: PAYOUT_MODES.HARIAN,
  },
  "02-zee-trika": {
    kode: "02",
    nama: "Zee Trika",
    modelTarif: "tetap",
    tarifDasar: 15000,
    tarifPerKm: 0,
    pencairan: PAYOUT_MODES.PERIODE,
  },
  "03-bi-rapi": {
    kode: "03",
    nama: "BI RApi",
    modelTarif: "tetap",
    tarifDasar: 50000,
    tarifPerKm: 0,
    pencairan: PAYOUT_MODES.PERIODE,
  },
  "04-lainufa-radio": {
    kode: "04",
    nama: "Lainufa Radio",
    modelTarif: "tetap",
    tarifDasar: 0,
    tarifPerKm: 0,
    pencairan: PAYOUT_MODES.PERIODE,
  },
  "05-lari-sambil-belanja": {
    kode: "05",
    nama: "Lari Sambil Belanja",
    modelTarif: "jarak",
    tarifDasar: 10000,
    tarifPerKm: 2000,
    pencairan: PAYOUT_MODES.HARIAN,
  },
  "06-gasha-nitip": {
    kode: "06",
    nama: "Gasha nitip",
    modelTarif: "jarak",
    tarifDasar: 7000,
    tarifPerKm: 2000,
    pencairan: PAYOUT_MODES.HARIAN,
  },
  "07-iam-pay": {
    kode: "07",
    nama: "IAM Pay",
    modelTarif: "koneksi",
    tarifDasar: 0,
    tarifPerKm: 0,
    pencairan: PAYOUT_MODES.PERIODE,
    metodePembayaran: "QRIS Zeevanna Digital & Service",
  },
  "be-laundry": {
    kode: "PELENGKAP",
    nama: "Be Laundry (Jasa Laundry)",
    modelTarif: "tetap",
    tarifDasar: 12000,
    tarifPerKm: 0,
    pencairan: PAYOUT_MODES.PERIODE,
  },
};

const INTERNAL_ROLES = new Set(["super_admin", "cfo"]);

export function hitungTransaksiPublik({
  serviceId,
  jarakKm = 0,
  nominalKustom = null,
}) {
  const rule = SERVICE_RULES[serviceId] || SERVICE_RULES["01-vanna-jek"];
  const jarakAman = Math.max(0, Number(jarakKm) || 0);

  const totalTagihan =
    nominalKustom !== null && nominalKustom !== undefined
      ? Math.max(0, Number(nominalKustom) || 0)
      : rule.modelTarif === "jarak"
      ? rule.tarifDasar + Math.round(jarakAman * rule.tarifPerKm)
      : rule.tarifDasar;

  return {
    serviceId,
    namaLayanan: rule.nama,
    totalTagihan,
    jadwalPencairan: rule.pencairan,
    kanalPembayaran: "IAM Pay · QRIS Zeevanna Digital & Service",
    entitas: "Zeevanna Digital & Service",
  };
}

export function hitungAlokasiInternal(transaksi, role = "publik") {
  if (!INTERNAL_ROLES.has(role)) {
    return null;
  }

  const gross = Math.max(0, Number(transaksi?.totalTagihan) || 0);
  const porsiMitra = Math.round(gross * 0.75);
  const porsiOperasional = Math.round(gross * 0.15);
  const porsiBagiHasil = Math.max(0, gross - porsiMitra - porsiOperasional);

  return {
    gross,
    porsiMitra,
    porsiOperasional,
    porsiBagiHasil,
    jadwalPencairan: transaksi?.jadwalPencairan || PAYOUT_MODES.PERIODE,
  };
}
