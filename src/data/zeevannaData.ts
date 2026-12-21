import type {
  MitraTripLog,
  ServiceUnitRecord,
  UpcomingInterestOption,
} from '../types/zeevanna';

export interface GalleryCard {
  id: string;
  tag: string;
  assetPathHint: string;
  title: string;
  description: string;
  priceNote: string;
  image: string;
  imageAlt: string;
  targetPage: 'pelanggan' | 'ruang-santai' | 'mitra';
}

export const HERO_VISUAL = {
  image: '/src/assets/images/hero_zeevanna_storefront_1797720568230.jpg',
  alt: 'Gerai Zeevanna dengan papan identitas dinding bertuliskan Zeevanna bernuansa burgundy dan putih tulang tanpa sosok orang',
};

export const PROMO_GALLERY: GalleryCard[] = [
  {
    id: 'promo-setrika-zona1',
    tag: 'Promo Pilot Zona 1',
    assetPathHint: '/promo/setrika-zona1.jpg',
    title: 'Setrika Uap Rapi — Pilot Zona 1 Pandeglang',
    description:
      'Layanan setrika uap rapi dengan lipatan presisi untuk cucian rumah tangga. Gratis antar-jemput minimal 5 kg di area Pilot Zona 1 Kabupaten Pandeglang.',
    priceNote: 'Rp 5.000 / kg',
    image: '/src/assets/images/promo_setrika_zona1_1797726773365.jpg',
    imageAlt: 'Keranjang kemeja putih tulang dan pink muda bertanda Zeevanna untuk layanan setrika uap Zona 1',
    targetPage: 'pelanggan',
  },
  {
    id: 'promo-zeevanna-jek',
    tag: 'Promo Mobilitas Lokal',
    assetPathHint: '/promo/zeevanna-jek.jpg',
    title: 'Zeevanna Jek & Kurir Berbasis Jarak',
    description:
      'Tarif transparan sejak kilometer pertama untuk antar penumpang, dokumen, dan titip beli harian dengan pencatatan settlement harian yang tertib.',
    priceNote: 'Mulai Rp 6.000',
    image: '/src/assets/images/promo_zeevanna_jek_daily_1797726773074.jpg',
    imageAlt: 'Boks pengiriman burgundy bertuliskan Zeevanna di samping helm putih tulang tanpa foto orang',
    targetPage: 'pelanggan',
  },
];

export const SERVICE_GALLERY: GalleryCard[] = [
  {
    id: 'img-zeevanna-jek',
    tag: 'Unit Aktif',
    assetPathHint: '/images/zeevanna-jek.jpg',
    title: 'Zeevanna Jek & Kurir Lokal',
    description:
      'Ojek lokal, antar paket dokumen, dan titip beli harian dengan tarif berbasis jarak yang dihitung jelas sebelum perjalanan.',
    priceNote: 'Dasar 1–3 km · Rp 6.000',
    image: '/src/assets/images/service_zeevanna_jek_scooter_1797720565951.jpg',
    imageAlt: 'Skuter layanan Zeevanna Jek kosong berwarna burgundy dengan boks bertuliskan Zeevanna',
    targetPage: 'pelanggan',
  },
  {
    id: 'img-setrika-uap',
    tag: 'Pilot Zona 1 Pandeglang',
    assetPathHint: '/images/setrika-uap.jpg',
    title: 'Jasa Setrika Uap Rapi & Wangi',
    description:
      'Perawatan pakaian khusus setrika uap suhu terukur agar serat kain tetap halus, rapi, dan siap pakai untuk aktivitas harian.',
    priceNote: 'Rp 5.000 / kg · Reguler',
    image: '/src/assets/images/service_zeevanna_setrika_bone_1797720567746.jpg',
    imageAlt: 'Tumpukan kemeja putih tulang dan handuk rapi bersama setrika di depan plakat dinding Zeevanna',
    targetPage: 'pelanggan',
  },
  {
    id: 'img-digital-desk',
    tag: 'Tahap Persiapan',
    assetPathHint: '/images/digital-service.jpg',
    title: 'Zeevanna Digital & Ruang Santai',
    description:
      'Pengembangan layanan digital, administrasi warga, serta halaman Ruang Santai untuk menunggu layanan dengan tenang.',
    priceNote: 'Cek minat di Ruang Santai',
    image: '/src/assets/images/service_zeevanna_digital_wall_1797720567813.jpg',
    imageAlt: 'Meja layanan digital dengan dinding burgundy bertuliskan Zeevanna tanpa foto orang',
    targetPage: 'ruang-santai',
  },
];

export const ZONA_1_PANDEGLANG_AREAS = [
  'Pandeglang Kota',
  'Kaduhejo',
  'Karangtanjung',
  'Majasari',
  'Cadasari',
];

export const UPCOMING_INTERESTS: UpcomingInterestOption[] = [
  {
    id: 'cleaning-service',
    serviceLabel: 'Cleaning Service',
    title: 'Cleaning Service',
    summary: 'Layanan kebersihan rumah, ruangan kerja, dan sanitasi terjadwal di area Pilot Zona 1.',
    targetArea: 'Tahap pemetaan minat layanan lanjutan',
  },
  {
    id: 'laundry',
    serviceLabel: 'Laundry',
    title: 'Laundry',
    summary: 'Cuci, pengeringan mesin penuh, dan setrika uap dalam satu paket higienis.',
    targetArea: 'Pengembangan lanjutan dari Setrika Uap Zona 1',
  },
  {
    id: 'ppob-pendukung',
    serviceLabel: 'PPOB & Pendukung',
    title: 'PPOB & Pendukung',
    summary: 'Pembayaran tagihan harian, cetak dokumen antar-jemput, dan layanan pendukung warga.',
    targetArea: 'Tahap persiapan operasional',
  },
];

export const INITIAL_MITRA_LOGS: MitraTripLog[] = [
  {
    id: 'trp-101',
    date: '2026-12-19',
    route: 'Majasari → Pandeglang Kota',
    serviceMode: 'Ojek Penumpang',
    distanceKm: 4,
    grossAmount: 8500,
    status: 'Selesai Settlement',
  },
  {
    id: 'trp-102',
    date: '2026-12-19',
    route: 'Karangtanjung → Kaduhejo',
    serviceMode: 'Kirim Paket',
    distanceKm: 6,
    grossAmount: 15500,
    status: 'Terjadwal',
  },
];

export const INITIAL_SERVICE_UNITS: ServiceUnitRecord[] = [
  {
    id: 'unit-setrika-z1',
    name: 'Jasa Setrika Uap — Pilot Zona 1',
    category: 'Perawatan Pakaian',
    zone: 'Kabupaten Pandeglang (Zona 1)',
    hours: '07.00 – 20.00 WIB',
    note: 'Gratis antar-jemput minimal 5 kg. Pengerjaan reguler 24 jam atau kilat sesuai slot.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-zeevanna-jek',
    name: 'Zeevanna Jek & Kurir Lokal',
    category: 'Mobilitas & Pengantaran',
    zone: 'Pandeglang Kota & Sekitarnya',
    hours: '06.00 – 22.00 WIB',
    note: 'Tarif berbasis jarak dengan settlement harian mitra terpisah dari pembukuan ASAS Group.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-laundry-lanjutan',
    name: 'Laundry Kiloan & Satuan Komplit',
    category: 'Layanan Lanjutan',
    zone: 'Perluasan Pilot Zona 1',
    hours: 'Belum dibuka',
    note: 'Menunggu kesiapan mesin pengering dan pemetaan permintaan dari Ruang Santai.',
    status: 'Tahap Persiapan',
    stage: 'upcoming',
  },
  {
    id: 'unit-digital-ppob',
    name: 'Zeevanna Digital, Cetak & PPOB',
    category: 'Layanan Lanjutan',
    zone: 'Portal deskawpsid.web.app',
    hours: 'Menyesuaikan jadwal rilis',
    note: 'Menyiapkan alur antrean dokumen dan pencatatan transaksi mandiri.',
    status: 'Uji Coba Internal',
    stage: 'upcoming',
  },
  {
    no: 8,
    name: 'Jasa laundry (Be Laundry)',
    categoryLabel: 'Jasa Laundry',
    availability: 'Segera Hadir',
    coverageNote: 'Menyusul setelah tahap awal',
    summary: 'Layanan cuci dan perawatan pakaian Be Laundry yang akan menyusul secara bertahap.',
  },
];

export function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}

export interface SevenServiceItem {
  no: number;
  name: string;
  categoryLabel: string;
  availability: 'Aktif' | 'Segera Hadir';
  coverageNote: string;
  summary: string;
}

export const SEVEN_ZEEVANNA_SERVICES: SevenServiceItem[] = [
  {
    no: 1,
    name: 'Vanna Jek (Ojol)',
    categoryLabel: 'Ojol & Mobilitas Jarak',
    availability: 'Aktif',
    coverageNote: 'Seluruh Kab. Pandeglang · Tarif jarak & settlement harian',
    summary: 'Layanan ojol dan pengantaran harian dengan tarif berbasis jarak dan penyelesaian harian.',
  },
  {
    no: 2,
    name: 'Zee Trika (Jasa Setrika)',
    categoryLabel: 'Jasa Setrika',
    availability: 'Aktif',
    coverageNote: 'Pilot Zona 1 Kab. Pandeglang',
    summary: 'Layanan setrika rapi untuk area Pilot Zona 1 Kabupaten Pandeglang.',
  },
  {
    no: 3,
    name: 'BI RApi (Jasa Housekeeping)',
    categoryLabel: 'Jasa Housekeeping',
    availability: 'Segera Hadir',
    coverageNote: 'Menyusul setelah tahap awal',
    summary: 'Layanan kerapian rumah dan ruangan yang akan menyusul secara bertahap.',
  },
  {
    no: 4,
    name: 'Lainufa Radio (Ruang Santai)',
    categoryLabel: 'Ruang Santai · Audio & Siaran',
    availability: 'Segera Hadir',
    coverageNote: 'Menyusul bertahap di Ruang Santai',
    summary: 'Kanal audio dan siaran santai yang terintegrasi di dalam Ruang Santai.',
  },
  {
    no: 5,
    name: 'Lari Sambil Belanja',
    categoryLabel: 'Jualan online di Ruang Santai',
    availability: 'Segera Hadir',
    coverageNote: 'Menyusul di Ruang Santai',
    summary: 'Etalase belanja dan jualan online santai di dalam ekosistem Ruang Santai.',
  },
  {
    no: 6,
    name: 'Gasha nitip',
    categoryLabel: 'Jasa Iklan, UMKM & Jualan Online Mirip TikTok',
    availability: 'Segera Hadir',
    coverageNote: 'Menyusul di Ruang Santai',
    summary: 'Promosi UMKM, jasa nitip/iklan, dan jualan online bergaya feed interaktif mirip TikTok.',
  },
  {
    no: 7,
    name: 'Dirham Pay',
    categoryLabel: 'Pembayaran Digital',
    availability: 'Segera Hadir',
    coverageNote: 'Menyusul pada fase berikutnya',
    summary: 'Rencana dukungan pembayaran digital terstruktur untuk transaksi layanan.',
  },
  {
    no: 8,
    name: 'Jasa laundry (Be Laundry)',
    categoryLabel: 'Jasa Laundry',
    availability: 'Segera Hadir',
    coverageNote: 'Menyusul setelah tahap awal',
    summary: 'Layanan cuci dan perawatan pakaian Be Laundry yang akan menyusul secara bertahap.',
  },
];
