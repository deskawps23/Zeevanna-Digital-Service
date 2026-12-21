import { hitungTransaksiPublik, PAYOUT_MODES } from "./moneyEngine.js";

const GENESIS_HASH = "0000000000000000000000000000000000000000000000000000000000000000";

function canonicalize(obj) {
  if (obj === null || typeof obj !== "object") return JSON.stringify(obj);
  if (Array.isArray(obj)) return `[${obj.map(canonicalize).join(",")}]`;
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalize(obj[k])}`).join(",")}}`;
}

export async function sha256Hex(inputText) {
  const data = new TextEncoder().encode(inputText);
  if (globalThis.crypto && globalThis.crypto.subtle) {
    const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  let h1 = 0x811c9dc5;
  for (let i = 0; i < data.length; i += 1) {
    h1 ^= data[i];
    h1 = Math.imul(h1, 0x01000193);
  }
  return (h1 >>> 0).toString(16).padStart(8, "0").repeat(8);
}

export class SecureMoneyLedger {
  constructor(initialEntries = []) {
    this.entries = Array.isArray(initialEntries) ? [...initialEntries] : [];
    this.seenIdempotencyKeys = new Set(
      this.entries.map((e) => e.idempotencyKey).filter(Boolean)
    );
  }

  getLatestHash() {
    if (this.entries.length === 0) return GENESIS_HASH;
    return this.entries[this.entries.length - 1].entryHash;
  }

  async catatTransaksiAman({
    idempotencyKey,
    serviceId,
    jarakKm = 0,
    nominalKustom = null,
    timestamp = new Date().toISOString(),
  }) {
    if (!idempotencyKey || typeof idempotencyKey !== "string") {
      throw new Error("Idempotency key wajib diisi untuk mencegah transaksi ganda.");
    }
    if (this.seenIdempotencyKeys.has(idempotencyKey)) {
      const existing = this.entries.find((e) => e.idempotencyKey === idempotencyKey);
      return { duplicate: true, entry: existing };
    }

    const baseTx = hitungTransaksiPublik({ serviceId, jarakKm, nominalKustom });
    if (baseTx.totalTagihan < 0 || !Number.isFinite(baseTx.totalTagihan)) {
      throw new Error("Nominal transaksi tidak valid.");
    }

    const prevHash = this.getLatestHash();
    const payload = {
      seq: this.entries.length + 1,
      idempotencyKey,
      serviceId: baseTx.serviceId,
      namaLayanan: baseTx.namaLayanan,
      totalTagihan: baseTx.totalTagihan,
      jadwalPencairan: baseTx.jadwalPencairan || PAYOUT_MODES.PERIODE,
      kanalPembayaran: baseTx.kanalPembayaran,
      entitas: baseTx.entitas,
      status: "tercatat",
      timestamp,
      prevHash,
    };

    const entryHash = await sha256Hex(canonicalize(payload));
    const entry = { ...payload, entryHash };

    this.entries.push(entry);
    this.seenIdempotencyKeys.add(idempotencyKey);
    return { duplicate: false, entry };
  }

  async verifikasiIntegritas() {
    let expectedPrev = GENESIS_HASH;
    for (let i = 0; i < this.entries.length; i += 1) {
      const item = this.entries[i];
      if (item.prevHash !== expectedPrev) {
        return { valid: false, brokenAtSeq: item.seq ?? i + 1, reason: "prevHash tidak cocok" };
      }
      const { entryHash, ...rest } = item;
      const recomputed = await sha256Hex(canonicalize(rest));
      if (recomputed !== entryHash) {
        return { valid: false, brokenAtSeq: item.seq ?? i + 1, reason: "data atau hash diubah" };
      }
      expectedPrev = entryHash;
    }
    return { valid: true, totalEntries: this.entries.length, headHash: expectedPrev };
  }
}
