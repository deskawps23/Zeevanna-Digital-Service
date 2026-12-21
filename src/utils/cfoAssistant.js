export const EXPENSE_BUCKET = {
  CAPEX: "capex",
  OPEX: "opex",
};

export function klasifikasikanPengeluaran({ kategori = "", nominal = 0, deskripsi = "" }) {
  const nilai = Math.max(0, Number(nominal) || 0);
  const teks = `${kategori} ${deskripsi}`.toLowerCase();

  const isCapex =
    teks.includes("perangkat") ||
    teks.includes("hardware") ||
    teks.includes("aset") ||
    teks.includes("lisensi jangka panjang") ||
    teks.includes("pembangunan sistem");

  return {
    bucket: isCapex ? EXPENSE_BUCKET.CAPEX : EXPENSE_BUCKET.OPEX,
    nominal: nilai,
  };
}

export function ringkasCashflowUtama(items = [], options = {}) {
  const controllerName = options.controllerName || "Deska Wiata Praja S";
  let kasMasuk = 0;
  let kasKeluarOpex = 0;
  let kasKeluarCapex = 0;

  for (const item of items) {
    const arah = item?.arah;
    const nominal = Math.max(0, Number(item?.nominal) || 0);

    if (arah === "masuk") {
      kasMasuk += nominal;
    } else if (arah === "keluar") {
      const { bucket } = klasifikasikanPengeluaran({
        kategori: item?.kategori,
        nominal,
        deskripsi: item?.deskripsi,
      });
      if (bucket === EXPENSE_BUCKET.CAPEX) {
        kasKeluarCapex += nominal;
      } else {
        kasKeluarOpex += nominal;
      }
    }
  }

  const totalKeluar = kasKeluarOpex + kasKeluarCapex;
  const arusKasBersih = kasMasuk - totalKeluar;

  return {
    pemegangKendali: controllerName,
    kasMasuk,
    kasKeluarOpex,
    kasKeluarCapex,
    totalKeluar,
    arusKasBersih,
  };
}
