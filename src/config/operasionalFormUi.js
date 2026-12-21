export const BATAS_JEMPUT_JEK_KM = 2;

export const SAFETY_KIT_ZONA_1 = [
  "Sarung tangan & masker higienis",
  "Tas/plastik pelindung pakaian setrika",
  "Helm standar & atribut identitas petugas/mitra",
  "Kotak P3K ringkas & nomor darurat zona"
];

// Sesuaikan nilai lat/lng berikut dengan titik koordinat aktual di lapangan
export const KOORDINAT_TITIK_ZONA_1 = {
  pandeglang: {
    kode: "pdk-01",
    label: "Titik Koordinat Pandeglang",
    lat: -6.3085,
    lng: 106.1068
  },
  cadasari: {
    kode: "cds-01",
    label: "Titik Koordinat Cadasari",
    lat: -6.2564,
    lng: 106.1186
  },
  koroncong: {
    kode: "krc-01",
    label: "Titik Koordinat Koroncong",
    lat: -6.2792,
    lng: 106.0914
  },
  kaduhejo: {
    kode: "kdh-01",
    label: "Titik Koordinat Kaduhejo",
    lat: -6.3295,
    lng: 106.0792
  }
};

// Kompatibilitas ke belakang untuk kode lama yang membaca string patokan
export const PATOKAN_TITIK_ZONA_1 = Object.fromEntries(
  Object.entries(KOORDINAT_TITIK_ZONA_1).map(([key, item]) => [
    key,
    `${item.label} (${item.lat}, ${item.lng})`
  ])
);

export const ATURAN_OPERASIONAL_AWAL = {
  wajibDaftarMitra: true,
  statusAktif: "active",
  settlementJek: "harian",
  jarakJemputMaksKm: BATAS_JEMPUT_JEK_KM,
  jarakAntarBebas: true,
  perlindungan: {
    bpjsKesehatan: "mandiri_dianjurkan_aktif",
    bpjsKetenagakerjaan: "bpu_bertahap_sesuai_kesepakatan",
    asuransiTambahan: "opsional_bertahap_anti_rugi"
  },
  visibilitasBagiHasil: ["super_admin", "cfo"]
};

export function hitungEstimasiOperasional({
  kecamatan = "pandeglang",
  layanan = "setrika",
  jarakJemputKm = 1.5,
  jarakAntarKm = 3,
  jarakKm
} = {}) {
  const key = String(kecamatan || "pandeglang").toLowerCase();
  const titikKoordinat =
    KOORDINAT_TITIK_ZONA_1[key] || KOORDINAT_TITIK_ZONA_1.pandeglang;

  const jemputKm = Math.max(0.1, Number(jarakJemputKm) || 1.5);
  const antarKm = Math.max(1, Number(jarakAntarKm ?? jarakKm) || 3);
  const jemputValid = jemputKm <= BATAS_JEMPUT_JEK_KM;

  const cakupanWilayah =
    layanan === "jek"
      ? "Seluruh Kab. Pandeglang (jemput maks. 2 km, antar bebas)"
<<<<<<< HEAD
      : "Pilot Zona 1 Kab. Pandeglang (Jasa Setrika)";
=======
      : "Pilot Zona 1 Kab. Pandeglang (Zee Trika)";
>>>>>>> origin/main

  const estimasiMenit =
    layanan === "jek"
      ? Math.max(8, Math.round(jemputKm * 3 + antarKm * 3.5))
      : Math.max(20, Math.round(antarKm * 8 + 15));

  const tarifJekHarian =
    antarKm <= 2 ? 10000 : 10000 + (antarKm - 2) * 3500;

  // Data internal: hanya dipakai modul Super Admin / CFO, tidak untuk render publik
  const bagiHasilInternal = {
    perluValidasiCfo: true,
    selisihTarget: 0
  };

  return {
    patokan: `${titikKoordinat.label} (${titikKoordinat.lat}, ${titikKoordinat.lng})`,
    titikKoordinat,
    cakupanWilayah,
    jarakKm: antarKm,
    jarakJemputKm: jemputKm,
    jarakAntarKm: antarKm,
    jemputValid,
    estimasiMenit,
    infoTarif:
      layanan === "jek"
        ? `Estimasi tarif jarak: Rp ${tarifJekHarian.toLocaleString("id-ID")} (settlement harian)`
<<<<<<< HEAD
        : "Pilot Zona 1 Kab. Pandeglang • Jasa Setrika aktif publik",
=======
        : "Pilot Zona 1 Kab. Pandeglang • Zee Trika aktif publik",
>>>>>>> origin/main
    bagiHasilInternal
  };
}

// Alias agar pemanggil lama tidak langsung putus saat transisi
export const hitungEstimasiZona1 = hitungEstimasiOperasional;
