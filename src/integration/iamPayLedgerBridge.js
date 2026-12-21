import { SecureMoneyLedger } from "../utils/secureMoneyLedger.js";
import { hitungTransaksiPublik, PAYOUT_MODES } from "../utils/moneyEngine.js";
import { ringkasCashflowUtama } from "../utils/cfoAssistant.js";

export class ZeevannaIamPayService {
  constructor(initialEntries = []) {
    this.ledger = new SecureMoneyLedger(initialEntries);
  }

  pratinjauTagihan({ serviceId, jarakKm = 0, nominalKustom = null }) {
    const tx = hitungTransaksiPublik({ serviceId, jarakKm, nominalKustom });
    return {
      ...tx,
      metodeResmi: "QRIS Zeevanna Digital & Service",
      kanal: "IAM Pay",
    };
  }

  async prosesPembayaranIamPay({
    idempotencyKey,
    serviceId,
    jarakKm = 0,
    nominalKustom = null,
    referensiQris = "",
    timestamp = new Date().toISOString(),
  }) {
    const hasil = await this.ledger.catatTransaksiAman({
      idempotencyKey,
      serviceId,
      jarakKm,
      nominalKustom,
      timestamp,
    });

    const entryPublik = {
      seq: hasil.entry.seq,
      idempotencyKey: hasil.entry.idempotencyKey,
      serviceId: hasil.entry.serviceId,
      namaLayanan: hasil.entry.namaLayanan,
      totalTagihan: hasil.entry.totalTagihan,
      jadwalPencairan: hasil.entry.jadwalPencairan,
      kanalPembayaran: hasil.entry.kanalPembayaran,
      referensiQris: referensiQris || `QRIS-ZDS-${hasil.entry.seq}`,
      entitas: "Zeevanna Digital & Service",
      status: hasil.entry.status,
      timestamp: hasil.entry.timestamp,
      entryHash: hasil.entry.entryHash,
    };

    return {
      duplicate: hasil.duplicate,
      transaksi: entryPublik,
    };
  }

  ringkasanAntreanPencairanHarian() {
    const harian = this.ledger.entries.filter(
      (item) => item.jadwalPencairan === PAYOUT_MODES.HARIAN
    );
    const totalHarian = harian.reduce(
      (acc, item) => acc + (Number(item.totalTagihan) || 0),
      0
    );
    return {
      jumlahTransaksiHarian: harian.length,
      totalNominalHarian: totalHarian,
      jadwal: PAYOUT_MODES.HARIAN,
    };
  }

  ringkasArusKasInternal(pengeluaranTambahan = [], controllerName = "Deska Wiata Praja S") {
    const arusMasuk = this.ledger.entries.map((item) => ({
      arah: "masuk",
      nominal: item.totalTagihan,
      kategori: "pendapatan_layanan",
      deskripsi: `${item.namaLayanan} via ${item.kanalPembayaran}`,
    }));
    return ringkasCashflowUtama([...arusMasuk, ...pengeluaranTambahan], {
      controllerName,
    });
  }

  async cekIntegritasLedger() {
    return this.ledger.verifikasiIntegritas();
  }
}
