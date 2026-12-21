import type {
  CustomerServiceTab,
  MitraTripLog,
  NotificationItem,
  PageId,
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

export interface VideoScene {
  label: string;
  headline: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface BusinessUnitShowcase {
  id: string;
  name: string;
  category: string;
  stage: 'active' | 'upcoming';
  statusLabel: string;
  zone: string;
  hours: string;
  priceSummary: string;
  description: string;
  image: string;
  imageAlt: string;
  durationSec: 15;
  actionLabel: string;
  targetPage: PageId;
  customerTab?: CustomerServiceTab;
  scenes: [VideoScene, VideoScene, VideoScene];
}

export interface UmkmPreviewItem {
  id: string;
  unitId: string;
  title: string;
  tag: string;
  durationLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const HERO_VISUAL = {
  image: '/src/assets/images/hero_zeevanna_storefront_1797720568230.jpg',
  alt: 'Gerai Zeevanna dengan papan identitas dinding bertuliskan Zeevanna bernuansa burgundy dan putih tulang',
};

export const PROMO_GALLERY: GalleryCard[] = [
  {
    id: 'promo-setrika-zona1',
    tag: 'Promo Pilot Zona 1',
    assetPathHint: '/promo/setrika-zona1.jpg',
    title: 'Zee Trika (Setrika) — Pilot Zona 1 Pandeglang',
    description:
      'Layanan Zee Trika rapi dengan lipatan presisi untuk cucian rumah tangga. Gratis antar-jemput minimal 5 kg di area Pilot Zona 1 Kabupaten Pandeglang.',
    priceNote: 'Rp 5.000 / kg',
    image: '/src/assets/images/promo_setrika_zona1_1797726773365.jpg',
    imageAlt: 'Keranjang kemeja putih tulang dan pink muda bertanda Zeevanna untuk layanan Zee Trika Zona 1',
    targetPage: 'pelanggan',
  },
  {
    id: 'promo-zeevanna-jek',
    tag: 'Promo Mobilitas Lokal',
    assetPathHint: '/promo/zeevanna-jek.jpg',
    title: 'Vanna Jek & Kurir Berbasis Jarak',
    description:
      'Tarif transparan sejak kilometer pertama untuk antar penumpang, dokumen, dan titip beli harian dengan pencatatan settlement harian yang tertib.',
    priceNote: 'Mulai Rp 6.000',
    image: '/src/assets/images/promo_zeevanna_jek_daily_1797726773074.jpg',
    imageAlt: 'Boks pengiriman burgundy bertuliskan Zeevanna di samping helm putih tulang',
    targetPage: 'pelanggan',
  },
];

export const SERVICE_GALLERY: GalleryCard[] = [
  {
    id: 'img-zeevanna-jek',
    tag: 'Unit Aktif',
    assetPathHint: '/images/zeevanna-jek.jpg',
    title: 'Vanna Jek & Kurir Lokal',
    description:
      'Ojek lokal, antar paket dokumen, dan titip beli harian dengan tarif berbasis jarak yang dihitung jelas sebelum perjalanan.',
    priceNote: 'Dasar 1–3 km · Rp 6.000',
    image: '/src/assets/images/service_zeevanna_jek_scooter_1797720565951.jpg',
    imageAlt: 'Skuter layanan Vanna Jek kosong berwarna burgundy dengan boks bertuliskan Zeevanna',
    targetPage: 'pelanggan',
  },
  {
    id: 'img-setrika-uap',
    tag: 'Pilot Zona 1 Pandeglang',
    assetPathHint: '/images/setrika-uap.jpg',
    title: 'Zee Trika Rapi & Wangi',
    description:
      'Perawatan pakaian Zee Trika dengan suhu terukur agar serat kain tetap halus, rapi, dan siap pakai untuk aktivitas harian.',
    priceNote: 'Rp 5.000 / kg · Reguler',
    image: '/src/assets/images/service_zeevanna_setrika_bone_1797720567746.jpg',
    imageAlt: 'Tumpukan kemeja putih tulang dan handuk rapi bersama setrika di depan plakat dinding Zeevanna',
    targetPage: 'pelanggan',
  },
  {
    id: 'img-digital-desk',
    tag: 'Aktif · Portal Santai',
    assetPathHint: '/images/digital-service.jpg',
    title: 'Zeevanna Digital & Ruang Santai',
    description:
      'Layanan digital warga, informasi zona operasional, serta halaman Ruang Santai terpadu dengan audio dan radio.',
    priceNote: 'Buka Ruang Santai',
    image: '/src/assets/images/service_zeevanna_digital_wall_1797720567813.jpg',
    imageAlt: 'Meja layanan digital dengan dinding burgundy bertuliskan Zeevanna',
    targetPage: 'ruang-santai',
  },
];

export const BUSINESS_UNIT_SHOWCASE: BusinessUnitShowcase[] = [
  {
    id: 'unit-vanna-jek',
    name: 'Vanna Jek (Ojol)',
    category: 'Mobilitas & Pengantaran',
    stage: 'active',
    statusLabel: 'Aktif · Seluruh Kab. Pandeglang',
    zone: 'Seluruh Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    priceSummary: 'Mulai Rp 6.000 (1–3 km)',
    description:
      'Ojek penumpang, kirim paket dokumen, dan titip beli harian berbasis jarak dengan settlement harian yang tertib.',
    image: '/src/assets/images/service_zeevanna_jek_scooter_1797720565951.jpg',
    imageAlt: 'Skuter burgundy Zeevanna dengan boks kurir bertuliskan Zeevanna',
    durationSec: 15,
    actionLabel: 'Pesan Vanna Jek',
    targetPage: 'pelanggan',
    customerTab: 'jek',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: 'Pilih Mode & Jarak Jelas',
        caption: 'Atur rute ojek, paket, atau titip beli dari 1 km hingga 25 km dengan tarif transparan sejak awal.',
        image: '/src/assets/images/service_zeevanna_jek_scooter_1797720565951.jpg',
        imageAlt: 'Skuter layanan Vanna Jek Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: 'Boks Aman & Teridentifikasi',
        caption: 'Setiap perjalanan dan paket memakai perlengkapan resmi Zeevanna untuk area seluruh Kab. Pandeglang.',
        image: '/src/assets/images/promo_zeevanna_jek_daily_1797726773074.jpg',
        imageAlt: 'Boks pengiriman burgundy Zeevanna dan helm putih tulang',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Kode Booking & Settlement Harian',
        caption: 'Terbitkan kode ZVN instan, pantau status di Notif, dan pencatatan harian berjalan rapi 06.00 – 22.00.',
        image: '/src/assets/images/hero_zeevanna_storefront_1797720568230.jpg',
        imageAlt: 'Gerai utama Zeevanna Digital & Service',
      },
    ],
  },
  {
    id: 'unit-zee-trika',
    name: 'Zee Trika (Setrika)',
    category: 'Perawatan Pakaian',
    stage: 'active',
    statusLabel: 'Aktif · Pilot Zona 1',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    priceSummary: 'Rp 5.000 / kg · Preset 3–10 kg',
    description:
      'Perawatan setrika rapi dengan suhu terukur dan lipatan presisi. Gratis antar-jemput minimal 5 kg di Pilot Zona 1 Pandeglang.',
    image: '/src/assets/images/service_zeevanna_setrika_bone_1797720567746.jpg',
    imageAlt: 'Tumpukan kemeja putih tulang rapi dan perlengkapan setrika di depan plakat Zeevanna',
    durationSec: 15,
    actionLabel: 'Pesan Zee Trika',
    targetPage: 'pelanggan',
    customerTab: 'setrika',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: 'Pilih Berat 3, 5, 7, atau 10 kg',
        caption: 'Gunakan preset berat atau angka kg bebas untuk melihat rincian tarif dasar dan biaya per kg seketika.',
        image: '/src/assets/images/promo_setrika_zona1_1797726773365.jpg',
        imageAlt: 'Keranjang cucian rapi Zee Trika Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: 'Rapi Terukur & Wangi Bersih',
        caption: 'Pakaian ditangani Zee Trika dengan suhu aman menjaga tekstur kain tetap halus dan siap pakai.',
        image: '/src/assets/images/service_zeevanna_setrika_bone_1797720567746.jpg',
        imageAlt: 'Kemeja putih tulang rapi layanan Zee Trika Zeevanna',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Gratis Jemput ≥ 5 kg di Zona 1',
        caption: 'Melayani Pandeglang Kota, Kaduhejo, Karangtanjung, Majasari, dan Cadasari dengan tombol lokasi GPS.',
        image: '/src/assets/images/hero_zeevanna_storefront_1797720568230.jpg',
        imageAlt: 'Gerai Zeevanna Pilot Zona 1',
      },
    ],
  },
  {
    id: 'unit-jasa-pijat',
    name: 'Jasa Pijat / Massage',
    category: 'Kebugaran & Relaksasi',
    stage: 'active',
    statusLabel: 'Aktif',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    priceSummary: 'Mulai Rp 60.000 / 60 menit',
    description:
      'Pilihan pijat Relaksasi, Tradisional, dan Refleksi berdurasi 60, 90, atau 120 menit dengan tarif transparan.',
    image: '/src/assets/images/unit_pijat_aromaterapi_1797777733185.jpg',
    imageAlt: 'Ruang aromaterapi tenang dengan handuk gulung putih tulang dan plakat ZEEVANNA',
    durationSec: 15,
    actionLabel: 'Pesan Pijat',
    targetPage: 'pelanggan',
    customerTab: 'pijat',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: 'Suasana Tenang & Higienis',
        caption: 'Perlengkapan aromaterapi dan handuk bersih bernuansa putih tulang disiapkan rapi untuk kenyamanan Anda.',
        image: '/src/assets/images/unit_pijat_aromaterapi_1797777733185.jpg',
        imageAlt: 'Ruang aromaterapi Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: 'Tiga Pilihan Layanan Pijat',
        caption: 'Pilih Relaksasi, Tradisional, atau Refleksi dengan durasi 60, 90, hingga 120 menit sesuai kebutuhan tubuh.',
        image: '/src/assets/images/unit_pijat_aromaterapi_1797777733185.jpg',
        imageAlt: 'Handuk gulung dan diffuser Zeevanna',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Jadwal Fleksibel 06.00 – 22.00',
        caption: 'Gunakan fitur Lokasi Saya dan catatan preferensi jam agar layanan terjadwal tepat waktu.',
        image: '/src/assets/images/service_zeevanna_digital_wall_1797720567813.jpg',
        imageAlt: 'Meja layanan resmi Zeevanna',
      },
    ],
  },
  {
    id: 'unit-bi-rapi',
    name: 'Bi RApi (Housekeeping)',
    category: 'Kebersihan Rumah',
    stage: 'active',
    statusLabel: 'Aktif',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    priceSummary: 'Mulai Rp 30.000 / jam',
    description:
      'Layanan perapihan rumah, kamar kos, dan ruang usaha berbasis durasi jam kerja yang jelas tanpa biaya tersembunyi.',
    image: '/src/assets/images/unit_birapi_housekeeping_1797777733089.jpg',
    imageAlt: 'Perlengkapan kebersihan burgundy dan kain mikrofiber putih tulang bertanda Zeevanna',
    durationSec: 15,
    actionLabel: 'Pesan Bi RApi',
    targetPage: 'pelanggan',
    customerTab: 'birapi',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: 'Pilih Area & Durasi Jam',
        caption: 'Tersedia kategori Kos/Kamar, Rumah tinggal, dan Ruang Usaha mulai 2 hingga 4 jam kerja.',
        image: '/src/assets/images/unit_birapi_housekeeping_1797777733089.jpg',
        imageAlt: 'Peralatan kebersihan Bi RApi Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: 'Peralatan Tertata & Wangi',
        caption: 'Penataan rapi dengan kain mikrofiber bersih dan pembersih terpisah agar hunian terasa segar kembali.',
        image: '/src/assets/images/unit_birapi_housekeeping_1797777733089.jpg',
        imageAlt: 'Botol semprot burgundy dan kain bersih Zeevanna',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Transparan di Setiap Jam',
        caption: 'Total biaya langsung terhitung otomatis sebelum kode booking ZVN diterbitkan.',
        image: '/src/assets/images/service_zeevanna_setrika_bone_1797720567746.jpg',
        imageAlt: 'Penataan tekstil rapi Zeevanna',
      },
    ],
  },
  {
    id: 'unit-lainufa-radio',
    name: 'Lainufa Radio (Ruang Santai)',
    category: 'Hiburan & Audio',
    stage: 'active',
    statusLabel: 'Aktif · 14 Kanal Audio',
    zone: 'Portal Zeevanna',
    hours: 'Aktif Sepanjang Hari',
    priceSummary: 'Gratis di Ruang Santai',
    description:
      'Satu pemutar terpadu berisi 6 kanal suasana lembut dan 8 daftar stasiun radio Indonesia tanpa iframe ganda.',
    image: '/src/assets/images/unit_lainufa_radio_1797777735554.jpg',
    imageAlt: 'Mikrofon kondensor burgundy dan headphone putih tulang di studio ZEEVANNA',
    durationSec: 15,
    actionLabel: 'Buka Ruang Santai',
    targetPage: 'ruang-santai',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: '6 Kanal Suasana Hening',
        caption: 'Senja Hangat, Kopi Pagi, Hujan Ringan, Malam Kota, Ruang Kerja, dan Rehat Sejenak langsung aktif di browser.',
        image: '/src/assets/images/unit_lainufa_radio_1797777735554.jpg',
        imageAlt: 'Studio audio Lainufa Radio Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: '8 Kanal Radio Indonesia',
        caption: 'Terhubung dalam satu kontrol bersama I-Radio, Suara Giri, Wijaya FM, Retjo Buntung, V Radio, RRI Pro 3, dan SB FM.',
        image: '/src/assets/images/unit_lainufa_radio_1797777735554.jpg',
        imageAlt: 'Headphone dan mikrofon Zeevanna',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Feed UMKM & Minat Be Laundry',
        caption: 'Nikmati pratinjau layanan dan tandai minat Jasa Laundry (Be Laundry) dalam satu ruang yang tenang.',
        image: '/src/assets/images/service_zeevanna_digital_wall_1797720567813.jpg',
        imageAlt: 'Ruang digital Zeevanna',
      },
    ],
  },
  {
    id: 'unit-lari-belanja',
    name: 'Lari Sambil Belanja',
    category: 'Belanja Harian',
    stage: 'active',
    statusLabel: 'Aktif',
    zone: 'Seluruh Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    priceSummary: 'Dasar Rp 10.000 + jarak',
    description:
      'Bantu belanja kebutuhan pasar, warung, dan minimarket lokal dengan tarif antar transparan berbasis kilometer.',
    image: '/src/assets/images/unit_belanja_gasha_1797777749538.jpg',
    imageAlt: 'Tas belanja burgundy bertuliskan Zeevanna berisi kantong belanjaan rapi',
    durationSec: 15,
    actionLabel: 'Pesan Belanja',
    targetPage: 'pelanggan',
    customerTab: 'belanja',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: 'Tulis Daftar Belanja di Catatan',
        caption: 'Masukkan daftar belanja harian Anda secara jelas, lalu hitung jarak antar ke lokasi rumah.',
        image: '/src/assets/images/unit_belanja_gasha_1797777749538.jpg',
        imageAlt: 'Tas belanja dan kantong Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: 'Kemasan Rapi & Terpisah',
        caption: 'Pesanan pasar dan minimarket ditata aman di tas belanja resmi Zeevanna selama perjalanan.',
        image: '/src/assets/images/service_zeevanna_jek_scooter_1797720565951.jpg',
        imageAlt: 'Skuter pengiriman Zeevanna',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Tarif Antar Terpisah dari Nota',
        caption: 'Ongkos layanan tercatat jelas di kode booking; harga barang mengikuti nota asli toko.',
        image: '/src/assets/images/promo_zeevanna_jek_daily_1797726773074.jpg',
        imageAlt: 'Boks kurir Zeevanna',
      },
    ],
  },
  {
    id: 'unit-gasha-nitip',
    name: 'Gasha Nitip',
    category: 'Jasa Titip & Ambil',
    stage: 'active',
    statusLabel: 'Aktif',
    zone: 'Seluruh Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    priceSummary: 'Dasar Rp 8.000 + jarak',
    description:
      'Titip ambil barang, berkas penting, atau pesanan kuliner lokal sesuai rute jarak dengan konfirmasi kode booking.',
    image: '/src/assets/images/unit_belanja_gasha_1797777749538.jpg',
    imageAlt: 'Kotak paket putih tulang bertuliskan Zeevanna berdampingan dengan tas jinjing burgundy',
    durationSec: 15,
    actionLabel: 'Pesan Gasha Nitip',
    targetPage: 'pelanggan',
    customerTab: 'gasha',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: 'Titip Ambil Tanpa Repot',
        caption: 'Tentukan titik ambil dan tujuan pengantaran dengan dukungan GPS otomatis atau alamat manual.',
        image: '/src/assets/images/unit_belanja_gasha_1797777749538.jpg',
        imageAlt: 'Paket Gasha Nitip Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: 'Penanganan Aman di Rute Lokal',
        caption: 'Cocok untuk titip dokumen, paket UMKM, atau makanan dari sudut kota Pandeglang.',
        image: '/src/assets/images/promo_zeevanna_jek_daily_1797726773074.jpg',
        imageAlt: 'Boks kurir resmi Zeevanna',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Kode ZVN Tercatat Seketika',
        caption: 'Setiap pesanan Gasha Nitip masuk ke riwayat Profil dan pusat Notif untuk kemudahan pantau.',
        image: '/src/assets/images/hero_zeevanna_storefront_1797720568230.jpg',
        imageAlt: 'Gerai Zeevanna Digital & Service',
      },
    ],
  },
  {
    id: 'unit-iam-pay',
    name: 'Iam Pay',
    category: 'Pembayaran Digital',
    stage: 'active',
    statusLabel: 'Aktif',
    zone: 'Portal Zeevanna',
    hours: '06.00 – 22.00 WIB',
    priceSummary: 'Admin standar Rp 2.500',
    description:
      'Kemudahan pengisian token listrik PLN, tagihan PDAM, pulsa, paket data, dan pembayaran rutin warga dalam satu formulir.',
    image: '/src/assets/images/unit_iampay_terminal_1797777752275.jpg',
    imageAlt: 'Terminal pembayaran burgundy matte dan struk rapi di depan plakat ZEEVANNA',
    durationSec: 15,
    actionLabel: 'Buka Iam Pay',
    targetPage: 'pelanggan',
    customerTab: 'iampay',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: 'Pilih Jenis Tagihan Warga',
        caption: 'Tersedia Token PLN, PDAM, Pulsa & Data, hingga tagihan rutin lainnya dengan preset nominal cepat.',
        image: '/src/assets/images/unit_iampay_terminal_1797777752275.jpg',
        imageAlt: 'Terminal digital Iam Pay Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: 'Rincian Biaya Terlihat Jelas',
        caption: 'Nominal transaksi dan biaya layanan standar Rp 2.500 ditampilkan transparan sebelum kirim.',
        image: '/src/assets/images/service_zeevanna_digital_wall_1797720567813.jpg',
        imageAlt: 'Meja digital Zeevanna',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Bukti Kode Booking Instan',
        caption: 'Simpan kode ZVN sebagai bukti permintaan dan pantau konfirmasi langsung di tab Notif.',
        image: '/src/assets/images/unit_iampay_terminal_1797777752275.jpg',
        imageAlt: 'Struk pembayaran rapi Zeevanna',
      },
    ],
  },
  {
    id: 'unit-be-laundry',
    name: 'Jasa Laundry (Be Laundry)',
    category: 'Tahap Persiapan',
    stage: 'upcoming',
    statusLabel: 'Tahap Persiapan · Segera Hadir',
    zone: 'Perluasan Pilot Zona 1',
    hours: 'Segera Hadir',
    priceSummary: 'Pratinjau & daftar minat',
    description:
      'Satu-satunya unit yang sedang dalam tahap persiapan akhir: cuci komplit, kering mesin, lipat, dan Zee Trika terpadu.',
    image: '/src/assets/images/unit_belaundry_prep_1797777753424.jpg',
    imageAlt: 'Mesin cuci putih tulang dan keranjang rotan rapi dengan plakat Zeevanna',
    durationSec: 15,
    actionLabel: 'Tandai Minat',
    targetPage: 'ruang-santai',
    scenes: [
      {
        label: 'Adegan 1 · 00–05s',
        headline: 'Persiapan Ruang & Mesin',
        caption: 'Unit cuci komplit Be Laundry tengah disiapkan dengan standar bersih bernuansa putih tulang & burgundy.',
        image: '/src/assets/images/unit_belaundry_prep_1797777753424.jpg',
        imageAlt: 'Persiapan mesin cuci Be Laundry Zeevanna',
      },
      {
        label: 'Adegan 2 · 05–10s',
        headline: 'Paket Cuci–Kering–Lipat–Setrika',
        caption: 'Dirancang terintegrasi dengan layanan antar-jemput Pilot Zona 1 Kabupaten Pandeglang.',
        image: '/src/assets/images/promo_setrika_zona1_1797726773365.jpg',
        imageAlt: 'Keranjang pakaian rapi Zeevanna',
      },
      {
        label: 'Adegan 3 · 10–15s',
        headline: 'Tandai Minat di Ruang Santai',
        caption: 'Bantu pemetaan jadwal pembukaan dengan mencatat minat Anda ke zeevanna_service_interests.',
        image: '/src/assets/images/unit_belaundry_prep_1797777753424.jpg',
        imageAlt: 'Keranjang cucian dan mesin Be Laundry Zeevanna',
      },
    ],
  },
];

export const UMKM_PREVIEW_FEED: UmkmPreviewItem[] = [
  {
    id: 'feed-vanna-jek',
    unitId: 'unit-vanna-jek',
    title: 'Alur Cepat Vanna Jek (Ojol) 15 Detik',
    tag: 'Video Konsep · Mobilitas',
    durationLabel: '00:15',
    summary: 'Cara memilih rute berbasis jarak, lokasi GPS otomatis, dan terbit kode booking harian.',
    image: '/src/assets/images/promo_zeevanna_jek_daily_1797726773074.jpg',
    imageAlt: 'Boks kurir Vanna Jek Zeevanna',
  },
  {
    id: 'feed-zee-trika',
    unitId: 'unit-zee-trika',
    title: 'Preset 3 / 5 / 7 / 10 kg Zee Trika',
    tag: 'Video Konsep · Pilot Zona 1',
    durationLabel: '00:15',
    summary: 'Hitung ongkos Zee Trika transparan dengan gratis antar-jemput minimal 5 kg di Zona 1.',
    image: '/src/assets/images/promo_setrika_zona1_1797726773365.jpg',
    imageAlt: 'Keranjang pakaian Zee Trika Zeevanna',
  },
  {
    id: 'feed-pijat',
    unitId: 'unit-jasa-pijat',
    title: 'Relaksasi Tenang Jasa Pijat / Massage',
    tag: 'Video Konsep · Kebugaran',
    durationLabel: '00:15',
    summary: 'Pilihan durasi 60, 90, hingga 120 menit untuk layanan pijat relaksasi, tradisional, dan refleksi.',
    image: '/src/assets/images/unit_pijat_aromaterapi_1797777733185.jpg',
    imageAlt: 'Ruang aromaterapi resmi Zeevanna',
  },
  {
    id: 'feed-birapi',
    unitId: 'unit-bi-rapi',
    title: 'Hunian Tertata Bersama Bi RApi',
    tag: 'Video Konsep · Housekeeping',
    durationLabel: '00:15',
    summary: 'Tarif per jam jelas untuk kos, rumah tinggal, dan ruang usaha lokal Pandeglang.',
    image: '/src/assets/images/unit_birapi_housekeeping_1797777733089.jpg',
    imageAlt: 'Perlengkapan kebersihan Bi RApi Zeevanna',
  },
  {
    id: 'feed-iampay',
    unitId: 'unit-iam-pay',
    title: 'Bayar Rutin Praktis via Iam Pay',
    tag: 'Video Konsep · Digital',
    durationLabel: '00:15',
    summary: 'Ringkasan alur token PLN, PDAM, dan pulsa dengan biaya standar terlihat jelas.',
    image: '/src/assets/images/unit_iampay_terminal_1797777752275.jpg',
    imageAlt: 'Terminal pembayaran Iam Pay Zeevanna',
  },
  {
    id: 'feed-belaundry',
    unitId: 'unit-be-laundry',
    title: 'Pratinjau Pembukaan Be Laundry',
    tag: 'Tahap Persiapan · Segera Hadir',
    durationLabel: '00:15',
    summary: 'Lihat konsep ruang cuci bersih kami dan tandai minat agar diprioritaskan saat rilis.',
    image: '/src/assets/images/unit_belaundry_prep_1797777753424.jpg',
    imageAlt: 'Persiapan mesin cuci Be Laundry Zeevanna',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-ops-hours',
    title: 'Jam Operasional Aktif 06.00 – 22.00 WIB',
    message:
      'Seluruh 8 layanan aktif Zeevanna Digital & Service siap menerima pesanan di Pilot Zona 1 Kabupaten Pandeglang dengan settlement harian.',
    category: 'operasional',
    createdAt: '2026-12-20T06:00:00.000Z',
    read: false,
    targetPage: 'pelanggan',
  },
  {
    id: 'notif-be-laundry',
    title: 'Jasa Laundry (Be Laundry) — Tahap Persiapan',
    message:
      'Saat ini Be Laundry adalah satu-satunya layanan yang masih disiapkan. Anda dapat menandai minat di halaman Ruang Santai.',
    category: 'minat',
    createdAt: '2026-12-20T06:05:00.000Z',
    read: false,
    targetPage: 'ruang-santai',
  },
  {
    id: 'notif-zone-gps',
    title: 'Tips Lokasi Otomatis GPS',
    message:
      'Gunakan tombol "Gunakan Lokasi Saya" di kalkulator Beranda atau Halaman Pelanggan untuk mengisi titik jemput lebih cepat.',
    category: 'lokasi',
    createdAt: '2026-12-20T06:10:00.000Z',
    read: true,
    targetPage: 'utama',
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
    id: 'be-laundry',
    serviceLabel: 'Jasa Laundry (Be Laundry)',
    title: 'Jasa Laundry (Be Laundry)',
    summary:
      'Layanan cuci komplit, pengeringan mesin penuh, lipat rapi, dan Zee Trika dalam satu paket higienis. Saat ini dalam tahap persiapan akhir sebelum pembukaan.',
    targetArea: 'Tahap Persiapan · Segera Hadir (Pilot Zona 1)',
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
    id: 'unit-vanna-jek',
    name: 'Vanna Jek (Ojol)',
    category: 'Mobilitas & Pengantaran',
    zone: 'Seluruh Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    note: 'Ojek lokal, antar paket, dan kurir berbasis jarak dengan settlement harian mitra terpisah dari pembukuan ASAS Group.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-zee-trika',
    name: 'Zee Trika (Setrika)',
    category: 'Perawatan Pakaian',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    note: 'Gratis antar-jemput minimal 5 kg di Pilot Zona 1. Preset paket 3/5/7/10 kg tersedia.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-jasa-pijat',
    name: 'Jasa Pijat / Massage',
    category: 'Kebugaran & Relaksasi',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    note: 'Pijat relaksasi, tradisional, dan refleksi terjadwal dengan estimasi durasi transparan.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-bi-rapi',
    name: 'Bi RApi (Housekeeping)',
    category: 'Kebersihan Rumah',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    note: 'Layanan rapi-rapi rumah, kos, dan ruang usaha berdasarkan durasi jam kerja.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-lainufa-radio',
    name: 'Lainufa Radio (Ruang Santai)',
    category: 'Hiburan & Audio',
    zone: 'Portal Zeevanna',
    hours: '24 Jam / Aktif',
    note: 'Pemutar audio suasana dan daftar radio siaran terpadu di halaman Ruang Santai.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-lari-belanja',
    name: 'Lari Sambil Belanja',
    category: 'Belanja Harian',
    zone: 'Seluruh Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    note: 'Bantu belanja kebutuhan pasar, warung, dan minimarket dengan tarif jarak jelas.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-gasha-nitip',
    name: 'Gasha Nitip',
    category: 'Jasa Titip & Ambil',
    zone: 'Seluruh Kab. Pandeglang',
    hours: '06.00 – 22.00 WIB',
    note: 'Titip ambil barang, dokumen, atau pesanan makanan lokal sesuai rute jarak.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-iam-pay',
    name: 'Iam Pay',
    category: 'Pembayaran Digital',
    zone: 'Portal Zeevanna',
    hours: '06.00 – 22.00 WIB',
    note: 'Layanan token listrik, tagihan air, pulsa, data, dan pembayaran pendukung warga.',
    status: 'Aktif',
    stage: 'active',
  },
  {
    id: 'unit-be-laundry',
    name: 'Jasa Laundry (Be Laundry)',
    category: 'Tahap Persiapan',
    zone: 'Perluasan Pilot Zona 1',
    hours: 'Segera Hadir',
    note: 'Menunggu penyelesaian kesiapan mesin dan pemetaan minat pelanggan di Ruang Santai.',
    status: 'Tahap Persiapan',
    stage: 'upcoming',
  },
];

export function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}
