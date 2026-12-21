import type { CustomerServiceTab } from '../types/zeevanna';

export interface YouTubeChannelItem {
  id: string;
  videoId: string;
  title: string;
  channel: string;
  category: 'BGM Santai' | 'Akustik' | 'Jazz & Kopi' | 'Hujan & Fokus';
  durationNote: string;
  description: string;
}

export interface LiveSessionItem {
  id: string;
  shopName: string;
  hostLabel: string;
  title: string;
  zone: string;
  viewers: number;
  stage: 'active' | 'upcoming';
  image: string;
  imageAlt: string;
  featuredProduct: {
    name: string;
    price: number;
    unitNote: string;
    description: string;
    customerTab?: CustomerServiceTab;
    interestId?: string;
    interestLabel?: string;
  };
  starterComments: {
    id: string;
    author: string;
    text: string;
    time: string;
  }[];
}

export interface UmkmAdPackage {
  id: string;
  label: string;
  duration: string;
  fee: number;
  placement: string;
}

export type MarketplaceCategory =
  | 'Semua'
  | 'Mobilitas & Titip'
  | 'Perawatan & Rumah'
  | 'Kebugaran'
  | 'Digital'
  | 'Tahap Persiapan';

export interface MarketplaceItem {
  id: string;
  name: string;
  seller: string;
  category: Exclude<MarketplaceCategory, 'Semua'>;
  stage: 'active' | 'upcoming';
  price: number;
  priceUnit: string;
  zone: string;
  summary: string;
  image: string;
  imageAlt: string;
  customerTab?: CustomerServiceTab;
  interestId?: string;
  interestLabel?: string;
}

export const YOUTUBE_PLAYLIST: YouTubeChannelItem[] = [
  {
    id: 'yt-lofi-santai',
    videoId: 'jfKfPfyJRdk',
    title: 'Lo-Fi Beats Radio — Teman Santai & Kerja',
    channel: 'Lofi Girl',
    category: 'BGM Santai',
    durationNote: 'Siaran BGM',
    description: 'Musik lo-fi hangat tanpa lirik untuk menemani menunggu pesanan Zee Trika atau Vanna Jek.',
  },
  {
    id: 'yt-jazz-kopi',
    videoId: 'Dx5qFachd3A',
    title: 'Jazz Cafe Santai — BGM Kedai & Ruang Tunggu',
    channel: 'Cafe Music BGM',
    category: 'Jazz & Kopi',
    durationNote: 'BGM Panjang',
    description: 'Piano dan jazz lembut bernuansa hangat untuk suasana sore di Ruang Santai Zeevanna.',
  },
  {
    id: 'yt-chillhop',
    videoId: '5yx6BWlEVcY',
    title: 'Chillhop Beats — Santai Produktif Harian',
    channel: 'Chillhop Music',
    category: 'BGM Santai',
    durationNote: 'Siaran BGM',
    description: 'Ketukan santai stabil untuk fokus mengerjakan usaha, desain, atau administrasi UMKM.',
  },
  {
    id: 'yt-rain-piano',
    videoId: 'lTRiuFIWV54',
    title: 'Musik Instrumental Tenang — Fokus & Istirahat',
    channel: 'Lofi Girl Sessions',
    category: 'Hujan & Fokus',
    durationNote: '1 Jam Mix',
    description: 'Alunan melodi pelan yang cocok menemani istirahat sejenak setelah aktivitas padat.',
  },
  {
    id: 'yt-acoustic-coffee',
    videoId: 'lP26UCnoH9s',
    title: 'Morning Coffee Acoustic — Nuansa Pagi Hangat',
    channel: 'Cafe Music BGM',
    category: 'Akustik',
    durationNote: 'Akustik BGM',
    description: 'Gitar akustik ringan untuk mengawali jam operasional pagi 06.00 – 10.00 WIB.',
  },
];

export const LIVE_SESSIONS: LiveSessionItem[] = [
  {
    id: 'live-zee-trika',
    shopName: 'Lapak Zee Trika',
    hostLabel: 'Tim Pilot Zona 1',
    title: 'Promo Preset 5 kg & 10 kg Zee Trika · Gratis Jemput',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    viewers: 48,
    stage: 'active',
    image: '/src/assets/images/promo_setrika_zona1_1797726773365.jpg',
    imageAlt: 'Keranjang kemeja putih tulang dan pink muda bertanda Zeevanna untuk Zee Trika Zona 1',
    featuredProduct: {
      name: 'Paket Zee Trika 5 kg (Reguler)',
      price: 25000,
      unitNote: 'Rp 5.000/kg · Gratis Jemput Zona 1',
      description: 'Lipatan presisi, suhu aman untuk kemeja & pakaian harian. Settlement harian aktif.',
      customerTab: 'setrika',
    },
    starterComments: [
      { id: 'c1', author: 'Siti M.', text: 'Wilayah Majasari gratis jemput ya kak?', time: 'Baru saja' },
      { id: 'c2', author: 'Budi P.', text: 'Sudah coba paket 5 kg, rapi banget hasilnya.', time: '1 mnt lalu' },
    ],
  },
  {
    id: 'live-vanna-jek',
    shopName: 'Etalase Vanna Jek',
    hostLabel: 'Pos Pandeglang Kota',
    title: 'Vanna Jek (Ojol), Kurir Paket & Gasha Nitip Aktif',
    zone: 'Seluruh Kab. Pandeglang',
    viewers: 63,
    stage: 'active',
    image: '/src/assets/images/promo_zeevanna_jek_daily_1797726773074.jpg',
    imageAlt: 'Boks pengiriman burgundy bertuliskan Zeevanna di samping helm putih tulang',
    featuredProduct: {
      name: 'Vanna Jek — Ojek & Kirim Paket (1–3 km)',
      price: 6000,
      unitNote: 'Dasar 1–3 km · +Rp 2.500/km berikutnya',
      description: 'Aktif setiap hari 06.00 – 22.00 WIB dengan estimasi jarak transparan sejak awal.',
      customerTab: 'jek',
    },
    starterComments: [
      { id: 'c3', author: 'Raka D.', text: 'Kirim dokumen dari Kaduhejo ke kota cepat!', time: 'Baru saja' },
      { id: 'c4', author: 'Dina K.', text: 'Bisa langsung pakai tombol Lokasi Saya ya?', time: '2 mnt lalu' },
    ],
  },
  {
    id: 'live-pijat-birapi',
    shopName: 'Pojok Pijat & Bi RApi',
    hostLabel: 'Unit Kebugaran & Hunian',
    title: 'Jadwal Jasa Pijat & Housekeeping Bi RApi Hari Ini',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    viewers: 34,
    stage: 'active',
    image: '/src/assets/images/unit_pijat_aromaterapi_1797777733185.jpg',
    imageAlt: 'Ruang aromaterapi tenang dengan handuk gulung putih tulang dan plakat ZEEVANNA',
    featuredProduct: {
      name: 'Jasa Pijat Relaksasi (60 Menit)',
      price: 75000,
      unitNote: 'Tersedia 60 / 90 / 120 menit',
      description: 'Layanan relaksasi terjadwal untuk melepas lelah sepanjang jam operasional 06.00 – 22.00.',
      customerTab: 'pijat',
    },
    starterComments: [
      { id: 'c5', author: 'Hendra W.', text: 'Slot sore jam 16.00 masih tersedia?', time: '1 mnt lalu' },
    ],
  },
  {
    id: 'live-iampay',
    shopName: 'Gerai Iam Pay & Gasha',
    hostLabel: 'Layanan Digital Warga',
    title: 'Isi Token PLN, PDAM & Belanja Harian Praktis',
    zone: 'Portal Zeevanna',
    viewers: 27,
    stage: 'active',
    image: '/src/assets/images/unit_iampay_terminal_1797777752275.jpg',
    imageAlt: 'Terminal pembayaran burgundy matte dan struk rapi di depan plakat ZEEVANNA',
    featuredProduct: {
      name: 'Iam Pay Token Listrik PLN 50rb',
      price: 52500,
      unitNote: 'Nominal Rp 50.000 + admin Rp 2.500',
      description: 'Bukti kode booking ZVN terbit seketika dan tercatat rapi pada tab Notif & Profil.',
      customerTab: 'iampay',
    },
    starterComments: [
      { id: 'c6', author: 'Nia A.', text: 'Praktis sekali, biaya adminnya langsung jelas.', time: '3 mnt lalu' },
    ],
  },
  {
    id: 'live-belaundry',
    shopName: 'Pratinjau Be Laundry',
    hostLabel: 'Tahap Persiapan',
    title: 'Sneak Peek Jasa Laundry (Be Laundry) — Daftar Minat',
    zone: 'Perluasan Pilot Zona 1',
    viewers: 19,
    stage: 'upcoming',
    image: '/src/assets/images/unit_belaundry_prep_1797777753424.jpg',
    imageAlt: 'Mesin cuci putih tulang dan keranjang rotan rapi dengan plakat Zeevanna',
    featuredProduct: {
      name: 'Jasa Laundry (Be Laundry) — Segera Hadir',
      price: 0,
      unitNote: 'Tahap Persiapan · Daftar Minat Gratis',
      description: 'Paket cuci komplit, kering mesin, lipat, dan Zee Trika. Tandai minat untuk prioritas pembukaan.',
      interestId: 'be-laundry',
      interestLabel: 'Jasa Laundry (Be Laundry)',
    },
    starterComments: [
      { id: 'c7', author: 'Fajar R.', text: 'Ditunggu pembukaannya di Karangtanjung!', time: '2 mnt lalu' },
    ],
  },
];

export const UMKM_AD_PACKAGES: UmkmAdPackage[] = [
  {
    id: 'slot-harian',
    label: 'Slot Harian UMKM',
    duration: 'Tayang 1 Hari (06.00 – 22.00)',
    fee: 15000,
    placement: 'Banner feed Ruang Santai & ringkasan Notif',
  },
  {
    id: 'slot-mingguan',
    label: 'Slot Mingguan UMKM',
    duration: 'Tayang 7 Hari Aktif',
    fee: 75000,
    placement: 'Feed Ruang Santai + sorotan etalase Marketplace',
  },
  {
    id: 'slot-live',
    label: 'Slot Sorotan Live',
    duration: '1 Sesi Live Interaktif (60 Menit)',
    fee: 50000,
    placement: 'Produk sorotan pada modul Jualan Live Ruang Santai',
  },
  {
    id: 'slot-zona1',
    label: 'Slot Prioritas Zona 1',
    duration: 'Tayang 30 Hari Pilot Zona 1',
    fee: 225000,
    placement: 'Penempatan atas di Marketplace, Live & Feed Ruang Santai',
  },
];

export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'mkt-vanna-jek',
    name: 'Vanna Jek (Ojol) — Perjalanan Lokal',
    seller: 'Zeevanna Mobilitas',
    category: 'Mobilitas & Titip',
    stage: 'active',
    price: 6000,
    priceUnit: 'dasar 1–3 km',
    zone: 'Seluruh Kab. Pandeglang',
    summary: 'Ojek penumpang harian berbasis jarak (+Rp 2.500/km) dengan settlement harian tertib.',
    image: '/src/assets/images/service_zeevanna_jek_scooter_1797720565951.jpg',
    imageAlt: 'Skuter burgundy Zeevanna dengan boks kurir bertuliskan Zeevanna',
    customerTab: 'jek',
  },
  {
    id: 'mkt-zee-trika-5kg',
    name: 'Zee Trika (Setrika) — Paket 5 kg',
    seller: 'Zeevanna Perawatan',
    category: 'Perawatan & Rumah',
    stage: 'active',
    price: 25000,
    priceUnit: 'per 5 kg (Reguler)',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    summary: 'Gratis antar-jemput minimal 5 kg di Pandeglang Kota, Kaduhejo, Karangtanjung, Majasari, Cadasari.',
    image: '/src/assets/images/promo_setrika_zona1_1797726773365.jpg',
    imageAlt: 'Keranjang kemeja putih tulang dan pink muda bertanda Zeevanna untuk Zee Trika Zona 1',
    customerTab: 'setrika',
  },
  {
    id: 'mkt-zee-trika-10kg',
    name: 'Zee Trika (Setrika) — Paket Keluarga 10 kg',
    seller: 'Zeevanna Perawatan',
    category: 'Perawatan & Rumah',
    stage: 'active',
    price: 50000,
    priceUnit: 'per 10 kg (Reguler)',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    summary: 'Cocok untuk stok pakaian sepekan rumah tangga dengan lipatan rapi dan gratis antar-jemput.',
    image: '/src/assets/images/service_zeevanna_setrika_bone_1797720567746.jpg',
    imageAlt: 'Tumpukan kemeja putih tulang rapi dan perlengkapan setrika di depan plakat Zeevanna',
    customerTab: 'setrika',
  },
  {
    id: 'mkt-jasa-pijat',
    name: 'Jasa Pijat / Massage — Relaksasi 60 Menit',
    seller: 'Zeevanna Kebugaran',
    category: 'Kebugaran',
    stage: 'active',
    price: 75000,
    priceUnit: 'per sesi 60 mnt',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    summary: 'Pilihan Relaksasi, Tradisional, atau Refleksi dengan durasi 60, 90, hingga 120 menit.',
    image: '/src/assets/images/unit_pijat_aromaterapi_1797777733185.jpg',
    imageAlt: 'Ruang aromaterapi tenang dengan handuk gulung putih tulang dan plakat ZEEVANNA',
    customerTab: 'pijat',
  },
  {
    id: 'mkt-bi-rapi',
    name: 'Bi RApi (Housekeeping) — Rumah 2 Jam',
    seller: 'Zeevanna Hunian',
    category: 'Perawatan & Rumah',
    stage: 'active',
    price: 70000,
    priceUnit: '2 jam (Rp 35.000/jam)',
    zone: 'Pilot Zona 1 Kab. Pandeglang',
    summary: 'Perapihan rumah tinggal, kos/kamar, atau ruang usaha berbasis durasi jam transparan.',
    image: '/src/assets/images/unit_birapi_housekeeping_1797777733089.jpg',
    imageAlt: 'Perlengkapan kebersihan burgundy dan kain mikrofiber putih tulang bertanda Zeevanna',
    customerTab: 'birapi',
  },
  {
    id: 'mkt-lari-belanja',
    name: 'Lari Sambil Belanja — Jasa Antar Pasar',
    seller: 'Zeevanna Belanja',
    category: 'Mobilitas & Titip',
    stage: 'active',
    price: 10000,
    priceUnit: 'dasar 1–3 km',
    zone: 'Seluruh Kab. Pandeglang',
    summary: 'Bantu belanja kebutuhan pasar, warung, atau minimarket. Harga barang mengikuti nota asli toko.',
    image: '/src/assets/images/unit_belanja_gasha_1797777749538.jpg',
    imageAlt: 'Tas belanja burgundy bertuliskan Zeevanna berisi kantong belanjaan rapi',
    customerTab: 'belanja',
  },
  {
    id: 'mkt-gasha-nitip',
    name: 'Gasha Nitip — Titip Ambil Dokumen & Paket',
    seller: 'Zeevanna Titip',
    category: 'Mobilitas & Titip',
    stage: 'active',
    price: 8000,
    priceUnit: 'dasar 1–3 km',
    zone: 'Seluruh Kab. Pandeglang',
    summary: 'Titip ambil berkas, paket UMKM, atau kuliner lokal dengan bukti kode booking ZVN.',
    image: '/src/assets/images/promo_zeevanna_jek_daily_1797726773074.jpg',
    imageAlt: 'Boks pengiriman burgundy bertuliskan Zeevanna di samping helm putih tulang',
    customerTab: 'gasha',
  },
  {
    id: 'mkt-iam-pay',
    name: 'Iam Pay — Token Listrik PLN 50rb',
    seller: 'Zeevanna Digital',
    category: 'Digital',
    stage: 'active',
    price: 52500,
    priceUnit: 'nominal + admin Rp 2.500',
    zone: 'Portal Zeevanna',
    summary: 'Tersedia pula tagihan PDAM, pulsa, dan paket data warga dengan rincian admin jelas.',
    image: '/src/assets/images/unit_iampay_terminal_1797777752275.jpg',
    imageAlt: 'Terminal pembayaran burgundy matte dan struk rapi di depan plakat ZEEVANNA',
    customerTab: 'iampay',
  },
  {
    id: 'mkt-be-laundry',
    name: 'Jasa Laundry (Be Laundry) — Cuci Komplit',
    seller: 'Zeevanna Persiapan',
    category: 'Tahap Persiapan',
    stage: 'upcoming',
    price: 0,
    priceUnit: 'Segera Hadir · Minat Gratis',
    zone: 'Perluasan Pilot Zona 1',
    summary: 'Cuci komplit, pengeringan mesin, lipat rapi, dan Zee Trika. Tandai minat ke zeevanna_service_interests.',
    image: '/src/assets/images/unit_belaundry_prep_1797777753424.jpg',
    imageAlt: 'Mesin cuci putih tulang dan keranjang rotan rapi dengan plakat Zeevanna',
    interestId: 'be-laundry',
    interestLabel: 'Jasa Laundry (Be Laundry)',
  },
];
