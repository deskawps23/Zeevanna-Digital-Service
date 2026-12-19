import "./styles/role-apps.css";
import { useState } from "react";
import PartnerDashboard from "./components/PartnerDashboard.jsx";
import PortalLayananZeevanna from "./components/PortalLayananZeevanna";
import DeskawpsRadio from "./components/DeskawpsRadio";
import PromoInfoPanel from './components/PromoInfoPanel';
import RuangSantaiPlayer from './components/RuangSantaiPlayer';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import CustomerDashboard from "./components/CustomerDashboard.jsx";
import AsasIncPortal from "./components/AsasIncPortal.jsx";
import SuperAdminVerificationPanel from "./components/SuperAdminVerificationPanel.jsx";
import AppFooter from "./components/AppFooter.jsx";
import AdminAiStudio from "./components/AdminAiStudio";

const WHATSAPP_ADMIN = import.meta.env.VITE_WA_ADMIN || '6285695272863';
const WHATSAPP_TAMPIL = '0856-9527-2863';

const WA_REKRUTMEN = import.meta.env.VITE_WA_REKRUTMEN || '6281285526012';
const WA_REKRUTMEN_TAMPIL = '0812-8552-6012';

const WA_KASIR = import.meta.env.VITE_WA_KASIR || '6283819023700';
const WA_KASIR_TAMPIL = '0838-1902-3700';

const WA_KONTAK_ADMIN = import.meta.env.VITE_WA_KONTAK_ADMIN || '6285779308809';
const WA_KONTAK_ADMIN_TAMPIL = '0857-7930-8809';
const GAS_ENDPOINT = import.meta.env.VITE_GAS_ENDPOINT || '';

const LAYANAN_LIST = [
  {
    id: 'setrika',
    nama: 'Zee Trika',
    status: 'Aktif • Pilot Zona 1',
    tipe: 'aktif',
    ket: 'Rapi, higienis & tepat waktu',
    chips: [
      'Setrika Pakaian Harian',
      'Paket Setrika Mingguan',
      'Lipat Rapi + Gantung',
      'Penjemputan Pagi (08.00–11.00)',
    ],
  },
  {
    id: 'jek',
    nama: 'Vanna Jek',
    status: 'Ojek Online',
    tipe: 'pratinjau',
    ket: 'Pilih titik koordinat & tarif →',
    chips: [],
  },
  {
    id: 'cleaning',
    nama: 'Cleaning Service',
    status: 'Pratinjau',
    tipe: 'pratinjau',
    ket: 'Perawatan ruang & hunian',
    chips: [
      'Ruang Tamu & Kamar Tidur',
      'Dapur & Kamar Mandi',
      'Deep Clean Akhir Pekan',
    ],
  },
  {
    id: 'laundry',
    nama: 'Laundry',
    status: 'Pratinjau',
    tipe: 'pratinjau',
    ket: 'Cuci terkurasi & wangi premium',
    chips: [
      'Cuci Komplit Kiloan',
      'Bedcover & Selimut',
      'Layanan Ekspres',
    ],
  },
];

const JEK_MODES = [
  { id: 'ride', nama: 'Zeevanna Ride', ket: 'Ojek Penumpang', base: 8000, perKm: 2500 },
  { id: 'send', nama: 'Zeevanna Send', ket: 'Antar Paket', base: 9000, perKm: 2500 },
  { id: 'titip', nama: 'Zeevanna Titip', ket: 'Titip Belanja', base: 12000, perKm: 3000 },
];

const KECAMATAN_PANDEGLANG = [
  'Pandeglang',
  'Koroncong',
  'Karangtanjung',
  'Majasari',
  'Menes',
  'Angsana',
  'Cadasari',
  'Mandalawangi',
  'Labuan',
  'Saketi',
  'Banjar',
  'Wilayah Lain di Kab. Pandeglang',
];

const TITIK_POPULER = [
  { nama: 'Alun-Alun Pandeglang', koord: '-6.308400, 106.106700' },
  { nama: 'RSUD Berkah Pandeglang', koord: '-6.286900, 106.135500' },
  { nama: 'Kp. Mengger, Ciputri (Kaduhejo)', koord: '-6.340000, 106.120000' },
  { nama: 'Kp. Kaduhejo, Kaduhejo (Kaduhejo)', koord: '-6.335000, 106.125000' },
  { nama: 'Kp. Cadasari, Cadasari (Cadasari)', koord: '-6.285000, 106.135000' },
  { nama: 'Kp. Cadasari Ujung, Cadasari (Cadasari)', koord: '-6.275000, 106.140000' },
  { nama: 'Kp. Saketi, Saketi (Saketi)', koord: '-6.395000, 106.135000' },
  { nama: 'Kp. Saketi Ujung, Saketi (Saketi)', koord: '-6.410000, 106.140000' },
  { nama: 'Kp. Menes, Menes (Menes)', koord: '-6.385000, 106.115000' },
  { nama: 'Kp. Menes Ujung, Menes (Menes)', koord: '-6.400000, 106.110000' },
  { nama: 'Kp. Angsana, Angsana (Angsana)', koord: '-6.600000, 106.000000' },
  { nama: 'Kp. Pandeglang, Pandeglang (Pandeglang)', koord: '-6.315000, 106.105000' },
  { nama: 'Kp. Banjar, Banjar (Banjar)', koord: '-6.365000, 106.185000' },
  { nama: 'Kp. Sumur, Sumur (Sumur)', koord: '-6.655000, 105.575000' },
  { nama: 'Kec. Pandeglang • Zona 1', koord: '-6.309652, 106.106536' },
  { nama: 'Kec. Majasari • Zona 1', koord: '-6.325000, 106.115000' },
  { nama: 'Kec. Karang Tanjung • Zona 1', koord: '-6.295000, 106.095000' },
  { nama: 'Kec. Koroncong • Zona 1', koord: '-6.305000, 106.085000' },
  { nama: 'Kec. Cipeucang • Zona 1', koord: '-6.355000, 106.145000' },
  { nama: 'Kec. Mandalawangi • Zona 1', koord: '-6.375000, 106.165000' },
  { nama: 'Kec. Cimanuk • Zona 1', koord: '-6.350625, 106.043319' },
  { nama: 'Kec. Mekarjaya • Zona 1', koord: '-6.385000, 106.195000' },
  { nama: 'Kec. Cisata • Zona 2', koord: '-6.345000, 106.095000' },
  { nama: 'Kec. Cikedal • Zona 2', koord: '-6.365000, 106.075000' },
  { nama: 'Kec. Menes • Zona 2', koord: '-6.388573, 105.919668' },
  { nama: 'Kec. Saketi • Zona 2', koord: '-6.401866, 105.992741' },
  { nama: 'Kec. Jiput • Zona 2', koord: '-6.365000, 106.155000' },
  { nama: 'Kec. Pulosari • Zona 2', koord: '-6.325000, 106.075000' },
  { nama: 'Kec. Labuan • Zona 3', koord: '-6.393398, 105.829580' },
  { nama: 'Kec. Carita • Zona 3', koord: '-6.292197, 105.841374' },
  { nama: 'Kec. Pagelaran • Zona 3', koord: '-6.395000, 105.665000' },
  { nama: 'Kec. Patia • Zona 3', koord: '-6.405000, 105.685000' },
  { nama: 'Kec. Sukaresmi • Zona 3', koord: '-6.425000, 105.705000' },
  { nama: 'Kec. Panimbang • Zona 4', koord: '-6.499988, 105.788288' },
  { nama: 'Kec. Cimanggu • Zona 4', koord: '-6.625000, 105.615000' },
  { nama: 'Kec. Cibaliung • Zona 4', koord: '-6.733704, 105.748478' },
  { nama: 'Kec. Cigeulis • Zona 4', koord: '-6.620061, 105.668864' },
  { nama: 'Kec. Cibitung • Zona 4', koord: '-6.575000, 105.675000' },
  { nama: 'Kec. Sobang • Zona 4', koord: '-6.605000, 105.635000' },
  { nama: 'Kec. Sumur • Zona 4', koord: '-6.660526, 105.589415' },
  { nama: 'Kec. Munjul • Zona 5', koord: '-6.550000, 106.050000' },
  { nama: 'Kec. Bojong • Zona 5', koord: '-6.487092, 105.975583' },
  { nama: 'Kec. Picung • Zona 5', koord: '-6.500000, 106.100000' },
  { nama: 'Kec. Cikeusik • Zona 5', koord: '-6.729338, 105.875094' },
  { nama: 'Kec. Sindangresmi • Zona 5', koord: '-6.580000, 106.150000' },
];

const ROADMAP_STEPS = [
  { periode: 'Tahap Awal', entitas: 'PT Asas (Peleburan PT Pajero)' },
  { periode: 'Ekspansi Regional', entitas: 'ASAS, inc.' },
  { periode: 'Konsolidasi', entitas: 'ASAS Group' },
  { periode: 'Visi 2026–2041', entitas: 'ASAS Global World' },
];

const TATA_KELOLA = [
  { tier: 'Komisaris', peran: 'Komisaris Utama', nama: 'Alwan' },
  { tier: 'Komisaris', peran: 'Komisaris & Super Admin (deskawps)', nama: 'Deska Wiata Praja, S.' },
  { tier: 'Komisaris', peran: 'Komisaris Independen', nama: 'H. Ubad Subadri' },
  { tier: 'Direksi', peran: 'Presdir / CEO', nama: 'Deavy Mustaqim' },
  { tier: 'Direksi', peran: 'Direktur Keuangan (CFO)', nama: 'Agus Suryana' },
  { tier: 'Direksi', peran: 'Direktur Operasional', nama: 'H. Saudi' },
  { tier: 'Direksi', peran: 'Chief Facility Services Officer', nama: 'H. Anda' },
  { tier: 'Direksi', peran: 'Direktur HRD (CHRO)', nama: 'Odih Junaedi' },
];

function buatKodeReferensi(prefix = 'PDG') {
  return `ZV-${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function normalisasiWa(nomor) {
  const bersih = nomor.replace(/[^\d]/g, '');
  if (!bersih) return '';
  if (bersih.startsWith('0')) return `62${bersih.slice(1)}`;
  if (bersih.startsWith('62')) return bersih;
  return `62${bersih}`;
}

function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(angka);
}

function parseKoordinat(teks) {
  if (!teks) return null;
  const raw = decodeURIComponent(String(teks));
  const pinMatch = raw.match(/!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/);
  const match = pinMatch || raw.match(/(-?\d{1,2}\.\d+)\s*[, ]\s*(-?\d{1,3}\.\d+)/);
  if (!match) return null;
  const lat = parseFloat(match[1]);
  const lng = parseFloat(match[2]);
  // Batas wilayah operasional Kabupaten Pandeglang & sekitarnya
  if (lat < -6.95 || lat > -6.10 || lng < 105.10 || lng > 106.35) return null;
  return { lat, lng };
}

function hitungJarakKoordinat(p1, p2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(p2.lat - p1.lat);
  const dLng = toRad(p2.lng - p1.lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(p1.lat)) *
      Math.cos(toRad(p2.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const lurus = R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  const faktor = lurus < 3 ? 1.2 : lurus < 8 ? 1.35 : 1.4;
  const rute = Math.max(1, Math.round(lurus * faktor * 10) / 10);
  return { lurus: Math.round(lurus * 10) / 10, rute };
}

export default function App() {
  const [portalMode, setPortalMode] = useState("customer");

  
  useEffect(() => {
    const onOpenAsasEvent = () => setPortalMode("asas");
    window.addEventListener("zv:open-asas", onOpenAsasEvent);
    return () => window.removeEventListener("zv:open-asas", onOpenAsasEvent);
  }, []);
const activeUserEmail = String(user?.email || "").trim().toLowerCase();
  const isPrivilegedAdminEmail = activeUserEmail === "deskawiyatapraja@gmail.com";


  useEffect(() => {
    try {
      const forced = sessionStorage.getItem("zv_forced_portal_role") || localStorage.getItem("zv_forced_portal_role") || "";
      if (user && (forced === "partner" || forced === "provider")) {
        setPortalMode((prev) => (prev === forced ? prev : forced));
      }
    } catch (_) {}
  }, [user, portalMode]);


  useEffect(() => {
    try {
      const pendingRole = sessionStorage.getItem("zv_pending_portal_role");
      if (user && (pendingRole === "partner" || pendingRole === "provider")) {
        setPortalMode(pendingRole);
        sessionStorage.removeItem("zv_pending_portal_role");
      }
    } catch (_) {}
  }, [user]);

  const [showPartnerPortal, setShowPartnerPortal] = useState(false);
  const [showDeskawpsRadio, setShowDeskawpsRadio] = React.useState(false);
  const [tabAktif, setTabAktif] = useState('layanan-akses');
  const [layananId, setLayananId] = useState('setrika');
  const [nama, setNama] = useState('');
  const [kontak, setKontak] = useState('');
  const [kecamatan, setKecamatan] = useState('Pandeglang');
  const [alamatDetail, setAlamatDetail] = useState('');
  const [catatan, setCatatan] = useState('');
  const [galat, setGalat] = useState('');
  const [pratinjau, setPratinjau] = useState(null);

  // State Vanna Jek berbasis titik koordinat
  const [jekModeId, setJekModeId] = useState('ride');
  const [jekNama, setJekNama] = useState('');
  const [jekKontak, setJekKontak] = useState('');
  const [jekKoordJemput, setJekKoordJemput] = useState('');
  const [jekPatokanJemput, setJekPatokanJemput] = useState('');
  const [jekKoordTujuan, setJekKoordTujuan] = useState('');
  const [jekPatokanTujuan, setJekPatokanTujuan] = useState('');
  const [jekJarakManual, setJekJarakManual] = useState(3);
  const [jekCatatan, setJekCatatan] = useState('');
  const [jekGalat, setJekGalat] = useState('');
  const [jekPratinjau, setJekPratinjau] = useState(null);
  const [gpsLoading, setGpsLoading] = useState('');

  // State modal peta interaktif
  const [petaTarget, setPetaTarget] = useState(null);
  const [cariTitikPeta, setCariTitikPeta] = useState('');
  const [pinSementara, setPinSementara] = useState({ lat: -6.3084, lng: 106.1067 });
  const mapBoxRef = useRef(null);

  const [sedangKirim, setSedangKirim] = useState(false);
  const [statusKirim, setStatusKirim] = useState('');
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [minatVote, setMinatVote] = useState({
    cleaning: false,
    laundry: false,
    jek: false,
  });

  const layananAktif = useMemo(
    () => LAYANAN_LIST.find((l) => l.id === layananId) || LAYANAN_LIST[0],
    [layananId]
  );

  const jekModeAktif = useMemo(
    () => JEK_MODES.find((m) => m.id === jekModeId) || JEK_MODES[0],
    [jekModeId]
  );

  const koordJemputValid = useMemo(() => parseKoordinat(jekKoordJemput), [jekKoordJemput]);
  const koordTujuanValid = useMemo(() => parseKoordinat(jekKoordTujuan), [jekKoordTujuan]);

  const jarakOtomatis = useMemo(() => {
    if (!koordJemputValid || !koordTujuanValid) return null;
    return hitungJarakKoordinat(koordJemputValid, koordTujuanValid);
  }, [koordJemputValid, koordTujuanValid]);

  const jarakEfektif = jarakOtomatis ? jarakOtomatis.rute : jekJarakManual;

  const estimasiTarifJek = useMemo(() => {
    const ekstraKm = Math.max(0, Number(jarakEfektif) - 2);
    const mentah = jekModeAktif.base + ekstraKm * jekModeAktif.perKm;
    return Math.round(mentah / 500) * 500;
  }, [jarakEfektif, jekModeAktif]);

  useEffect(() => {
    setCariTitikPeta('');
    if (!petaTarget || !mapBoxRef.current || !window.L) return;
    const L = window.L;
    const parsed = parseKoordinat(petaTarget === 'jemput' ? jekKoordJemput : jekKoordTujuan);
    const startLat = parsed ? parsed.lat : -6.3084;
    const startLng = parsed ? parsed.lng : 106.1067;

    setPinSementara({ lat: startLat, lng: startLng });

    const map = L.map(mapBoxRef.current).setView([startLat, startLng], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    const marker = L.marker([startLat, startLng], { draggable: true }).addTo(map);
    marker.on('dragend', () => {
      const pos = marker.getLatLng();
      setPinSementara({
        lat: Number(pos.lat.toFixed(6)),
        lng: Number(pos.lng.toFixed(6)),
      });
    });

    map.on('click', (ev) => {
      marker.setLatLng(ev.latlng);
      setPinSementara({
        lat: Number(ev.latlng.lat.toFixed(6)),
        lng: Number(ev.latlng.lng.toFixed(6)),
      });
    });

    const timer = setTimeout(() => map.invalidateSize(), 220);
    return () => {
      clearTimeout(timer);
      map.remove();
    };
  }, [petaTarget]);

  const pilihLayananKartu = (id) => {
    if (id === 'jek') {
      setTabAktif('jek');
      return;
    }
    setLayananId(id);
  };

  const tambahCatatanCepat = (teks) => {
    setCatatan((prev) => {
      if (prev.includes(teks)) return prev;
      return prev ? `${prev}, ${teks}` : teks;
    });
  };

  const ambilGps = (target) => {
    setJekGalat('');
    if (!navigator.geolocation) {
      setJekGalat('Browser tidak mendukung GPS. Gunakan Pilih di Peta.');
      return;
    }
    setGpsLoading(target);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const hasil = `${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`;
        if (target === 'jemput') setJekKoordJemput(hasil);
        else setJekKoordTujuan(hasil);
        setGpsLoading('');
      },
      () => {
        setJekGalat('Izin GPS ditolak atau sinyal lemah. Silakan gunakan tombol Pilih di Peta.');
        setGpsLoading('');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const simpanTitikPeta = () => {
    const hasil = `${pinSementara.lat.toFixed(6)}, ${pinSementara.lng.toFixed(6)}`;
    if (petaTarget === 'jemput') setJekKoordJemput(hasil);
    else setJekKoordTujuan(hasil);
    setPetaTarget(null);
  };

  const handleBuatPratinjau = (e) => {
    e.preventDefault();
    setGalat('');
    setStatusKirim('');
    if (!nama.trim()) {
      setGalat('Mohon isi nama lengkap atau panggilan Anda.');
      return;
    }
    if (normalisasiWa(kontak).length < 10) {
      setGalat('Mohon masukkan nomor WhatsApp / kontak aktif yang valid.');
      return;
    }
    setPratinjau({
      referensi: buatKodeReferensi('PDG'),
      layanan: layananAktif.nama,
      tipeLayanan: layananAktif.status,
      nama: nama.trim(),
      kontak: kontak.trim(),
      kecamatan,
      alamatDetail: alamatDetail.trim() || '-',
      catatan: catatan.trim() || 'Sesuai standar operasional Zeevanna',
      zona: 'Pilot Zona 1 (Kab. Pandeglang)',
      status: 'active',
    });
  };

  const handleBuatPratinjauJek = (e) => {
    e.preventDefault();
    setJekGalat('');
    setStatusKirim('');
    if (!jekNama.trim()) {
      setJekGalat('Mohon isi nama penumpang / pemesan.');
      return;
    }
    if (normalisasiWa(jekKontak).length < 10) {
      setJekGalat('Mohon isi nomor WhatsApp aktif yang valid.');
      return;
    }
    if (!koordJemputValid || !koordTujuanValid) {
      setJekGalat('Mohon tentukan titik koordinat valid di wilayah Kab. Pandeglang (via GPS, Peta, atau tempel link Maps).');
      return;
    }
    if (jarakOtomatis && jarakOtomatis.lurus < 0.05) {
      setJekGalat('Titik penjemputan dan tujuan terlalu dekat atau sama. Silakan geser salah satu pin.');
      return;
    }
    const strJemput = `${koordJemputValid.lat.toFixed(6)},${koordJemputValid.lng.toFixed(6)}`;
    const strTujuan = `${koordTujuanValid.lat.toFixed(6)},${koordTujuanValid.lng.toFixed(6)}`;
    setJekPratinjau({
      referensi: buatKodeReferensi('JEK'),
      layanan: `Vanna Jek (${jekModeAktif.nama})`,
      nama: jekNama.trim(),
      kontak: jekKontak.trim(),
      koordJemput: strJemput,
      koordTujuan: strTujuan,
      patokanJemput: jekPatokanJemput.trim() || '-',
      patokanTujuan: jekPatokanTujuan.trim() || '-',
      kecamatan: `${strJemput} -> ${strTujuan}`,
      alamatDetail: `Jemput: ${jekPatokanJemput.trim() || strJemput} | Tujuan: ${jekPatokanTujuan.trim() || strTujuan}`,
      jarak: `${jarakEfektif} km`,
      estimasiTarif: formatRupiah(estimasiTarifJek),
      catatan: `${jarakEfektif} km | Est. ${formatRupiah(estimasiTarifJek)} | ${
        jekCatatan.trim() || 'Order Ojek Online Zeevanna'
      }`,
      zona: 'Vanna Jek • Koordinat Pandeglang',
      status: 'active',
    });
  };

  const kirimKeGas = async (payload) => {
    if (!payload) return;
    setSedangKirim(true);
    setStatusKirim("");
    try {
      const targetUrl = (import.meta.env.VITE_ZEEVANNA_ENDPOINT || (typeof GAS_ENDPOINT !== "undefined" ? GAS_ENDPOINT : "")).trim();
      if (!targetUrl) {
        setStatusKirim(
          `Pratinjau (${payload.referensi}) siap dengan status active (endpoint belum diatur). Lanjutkan pengiriman via tombol WhatsApp di bawah.`
        );
        return;
      }
      const normalizedPayload = {
        ...payload,
        id: payload.id || payload.referensi || `ZV-${Date.now()}`,
        nama: payload.nama || payload.namaPemesan || payload.pelanggan || "",
        kontak: payload.kontak || payload.noWa || payload.whatsapp || "",
        kecamatan: payload.kecamatan || "Kab. Pandeglang",
        alamat: payload.alamat || "",
        kebutuhan: payload.kebutuhan || payload.catatan || payload.layanan || "",
        jemput: payload.jemput || payload.koordJemput || "",
        tujuan: payload.tujuan || payload.koordTujuan || "",
        jarak: payload.jarak || "",
        estimasi: payload.estimasi || payload.estimasiTarif || "",
        status: "active",
      };
      await fetch(targetUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(normalizedPayload),
      });
      setStatusKirim(
        `Permintaan kirim (${normalizedPayload.id}) berstatus active telah dikirim ke endpoint. Konfirmasi juga via tombol WhatsApp di bawah.`
      );
    } catch {
      setStatusKirim("Koneksi server tertunda. Gunakan tombol WhatsApp di bawah.");
    } finally {
      setSedangKirim(false);
    }
  };

  const tautanWhatsApp = useMemo(() => {
    if (!pratinjau) return '#';
    const pesan = [
      '*ZEEVANNA DIGITAL & SERVICE*',
      `Ref: ${pratinjau.referensi}`,
      `Layanan: ${pratinjau.layanan} (${pratinjau.tipeLayanan})`,
      `Nama: ${pratinjau.nama}`,
      `Kontak: ${pratinjau.kontak}`,
      `Kecamatan: Kec. ${pratinjau.kecamatan}, Kab. Pandeglang`,
      `Alamat: ${pratinjau.alamatDetail}`,
      `Catatan: ${pratinjau.catatan}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;
  }, [pratinjau]);

  const tautanWaJek = useMemo(() => {
    if (!jekPratinjau) return '#';
    const pesan = [
      '*ORDER ZEEVANNA JEK (OJEK ONLINE)*',
      `Ref: ${jekPratinjau.referensi}`,
      `Mode: ${jekPratinjau.layanan}`,
      `Pemesan: ${jekPratinjau.nama} (${jekPratinjau.kontak})`,
      `Titik Jemput: ${jekPratinjau.koordJemput}`,
      `Maps Jemput: https://maps.google.com/?q=${jekPratinjau.koordJemput}`,
      `Titik Tujuan: ${jekPratinjau.koordTujuan}`,
      `Maps Tujuan: https://maps.google.com/?q=${jekPratinjau.koordTujuan}`,
      `Estimasi Jarak: ${jekPratinjau.jarak}`,
      `Estimasi Tarif: ${jekPratinjau.estimasiTarif}`,
      `Catatan: ${jekCatatan.trim() || '-'}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;
  }, [jekPratinjau, jekCatatan]);

  const tautanDaftarMitraJek = `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(
    '*PENDAFTARAN MITRA DRIVER ZEEVANNA JEK*\nNama:\nNo. WA:\nKecamatan Domisili (Pandeglang):\nJenis & Tahun Motor:'
  )}`;

  const LAGU_SANTAI = useMemo(
    () => [
      {
        id: 'senja-pandeglang',
        judul: 'Senja di Pandeglang',
        nuansa: 'Band bebas royalti • Teman menunggu',
        tempoMs: 520,
        akor: [
          [261.63, 329.63, 392.0, 493.88],
          [220.0, 261.63, 329.63, 392.0],
          [174.61, 220.0, 261.63, 349.23],
          [196.0, 246.94, 293.66, 392.0],
        ],
      },
      {
        id: 'akustik-lembut',
        judul: 'Akustik Ruang Santai',
        nuansa: 'Petikan lembut • Menenangkan pikiran',
        tempoMs: 440,
        akor: [
          [293.66, 369.99, 440.0, 587.33],
          [246.94, 293.66, 369.99, 493.88],
          [196.0, 246.94, 293.66, 392.0],
          [220.0, 277.18, 329.63, 440.0],
        ],
      },
      {
        id: 'kopi-hujan',
        judul: 'Kopi & Gerimis Sore',
        nuansa: 'Ambient tenang • Santai sambil menunggu',
        tempoMs: 640,
        akor: [
          [233.08, 293.66, 349.23, 440.0],
          [196.0, 233.08, 293.66, 392.0],
          [155.56, 196.0, 233.08, 311.13],
          [174.61, 220.0, 261.63, 349.23],
        ],
      },
    ],
    []
  );

  const [indeksLagu, setIndeksLagu] = useState(0);
  const [sedangPutar, setSedangPutar] = useState(false);
  const [bisuMusik, setBisuMusik] = useState(false);
  const bisuMusikRef = useRef(bisuMusik);
  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);
  const timerMusikRef = useRef(null);
  const langkahAkordRef = useRef(0);

  const laguAktif = LAGU_SANTAI[indeksLagu] || LAGU_SANTAI[0];

  const hentikanMusik = useCallback(() => {
    if (timerMusikRef.current) {
      clearInterval(timerMusikRef.current);
      timerMusikRef.current = null;
    }
    setSedangPutar(false);
  }, []);

  const bunyikanAkord = useCallback((frekuensiList, durasiDetik = 1.2) => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
      const masterGain = audioCtxRef.current.createGain();
      masterGain.gain.value = bisuMusikRef.current ? 0.0001 : 0.08;
      masterGain.connect(audioCtxRef.current.destination);
      gainNodeRef.current = masterGain;
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const totalDurasi = Math.max(0.45, durasiDetik);

    frekuensiList.forEach((freq, idx) => {
      const jedaPetik = idx * 0.035;
      const waktuMulai = now + jedaPetik;
      const waktuPuncak = Math.min(waktuMulai + 0.08, now + totalDurasi * 0.45);
      const waktuSelesai = Math.max(waktuPuncak + 0.05, now + totalDurasi);

      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, waktuMulai);

      noteGain.gain.setValueAtTime(0.0001, waktuMulai);
      noteGain.gain.exponentialRampToValueAtTime(0.18, waktuPuncak);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, waktuSelesai);

      osc.connect(noteGain);
      noteGain.connect(gainNodeRef.current);
      osc.start(waktuMulai);
      osc.stop(waktuSelesai + 0.02);
    });
  }, []);

  useEffect(() => {
    bisuMusikRef.current = bisuMusik;
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setTargetAtTime(bisuMusik ? 0.0001 : 0.08, audioCtxRef.current.currentTime, 0.04);
    }
  }, [bisuMusik]);

  useEffect(() => {
    if (timerMusikRef.current) {
      clearInterval(timerMusikRef.current);
      timerMusikRef.current = null;
    }
    if (!sedangPutar) return undefined;

    const intervalMs = laguAktif.tempoMs * 2;
    const durasiAkordDetik = (intervalMs / 1000) * 1.15;

    const mainkanBerikutnya = () => {
      const daftarAkord = laguAktif.akor;
      const akordSaatIni = daftarAkord[langkahAkordRef.current % daftarAkord.length];
      bunyikanAkord(akordSaatIni, durasiAkordDetik);
      langkahAkordRef.current += 1;
    };

    mainkanBerikutnya();
    timerMusikRef.current = setInterval(mainkanBerikutnya, intervalMs);

    return () => {
      if (timerMusikRef.current) {
        clearInterval(timerMusikRef.current);
        timerMusikRef.current = null;
      }
    };
  }, [sedangPutar, laguAktif, bunyikanAkord]);

  useEffect(() => {
    if (tabAktif !== 'ruang-santai' && sedangPutar) {
      hentikanMusik();
    }
  }, [tabAktif, sedangPutar, hentikanMusik]);

  useEffect(() => {
    return () => {
      if (timerMusikRef.current) clearInterval(timerMusikRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const togglePutarMusik = () => {
    if (sedangPutar) {
      hentikanMusik();
    } else {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
          audioCtxRef.current = new AudioContextClass();
          const masterGain = audioCtxRef.current.createGain();
          masterGain.gain.value = bisuMusikRef.current ? 0.0001 : 0.08;
          masterGain.connect(audioCtxRef.current.destination);
          gainNodeRef.current = masterGain;
        }
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume().catch(() => {});
        }
      }
      setSedangPutar(true);
    }
  };

  const gantiLaguSantai = (arah = 1) => {
    langkahAkordRef.current = 0;
    setIndeksLagu((prev) => (prev + arah + LAGU_SANTAI.length) % LAGU_SANTAI.length);
  };

  const toggleMinat = (kunci) => {
    setMinatVote((prev) => ({ ...prev, [kunci]: !prev[kunci] }));
  };
  const bukaFormDanScroll = (mode) => {
    const btns = Array.from(document.querySelectorAll("button,[role=\"tab\"],a"));
    const pat = mode === "mitra" ? /mitra|tim|gabung/i : /pelanggan|pesan|setrika|order/i;
    const tab = btns.find((el) => pat.test(el.textContent || "") && !el.closest("#zvn-layanan") && !el.closest("header"));
    if (tab) tab.click();
    setTimeout(() => {
      const forms = Array.from(document.querySelectorAll(".zv-shell form,form"));
      const target = (mode === "mitra"
        ? forms.find((f) => /mitra|tim|gabung|keahlian|pengalaman/i.test(f.textContent || ""))
        : forms.find((f) => /pelanggan|setrika|kecamatan|alamat|jemput/i.test(f.textContent || ""))) || forms[0] || document.querySelector(".zv-shell");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };


      return (
    <div className="zv-shell">
      <header className="zv-header">
        <div className="zv-brand">
          <img src="/images/logo-zv-zeevanna.svg" alt="Logo ZV Zeevanna" style={{ width: 42, height: 42, borderRadius: 11, objectFit: "cover", boxShadow: "0 4px 12px rgba(128,0,32,0.35)", flexShrink: 0 }} />
          <div>
            <div className="zv-brand-title">Zeevanna</div>
            <div className="zv-brand-sub">Digital & Service • Kab. Pandeglang, Banten</div>
          </div>
        </div>

        <button
          type="button"
          className="zv-menu-btn"
          aria-label="Informasi Ekosistem Zeevanna"
          onClick={() => setMenuTerbuka(true)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </header>

        <PortalLayananZeevanna
        onBukaFormPelanggan={() => bukaFormDanScroll("pelanggan")}
        onBukaFormMitra={() => bukaFormDanScroll("mitra")}
        onBukaRuangSantai={() => { setTabAktif("ruang-santai"); setTimeout(() => document.querySelector("main")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100); }}
      />
      

      <nav className="zv-tabs" aria-label="Navigasi Utama">
          <button
            type="button"
            className={`zv-tab ${tabAktif === 'layanan-akses' ? 'active' : ''}`}
            onClick={() => setTabAktif('layanan-akses')}
          >
            Layanan &amp; Akses
          </button>
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'kebutuhan' ? 'active' : ''}`}
          onClick={() => setTabAktif('kebutuhan')}
        >
          Kebutuhan
        </button>
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'jek' ? 'active' : ''}`}
          onClick={() => setTabAktif('jek')}
        >
          Vanna Jek
        </button>
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'ruang-santai' ? 'active' : ''}`}
          onClick={() => setTabAktif('ruang-santai')}
        >
          Ruang Santai
        </button>
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'tim-mitra' ? 'active' : ''}`}
          onClick={() => setTabAktif('tim-mitra')}
        >
          Tim & Mitra
        </button>
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'layanan-pelanggan' ? 'active' : ''}`}
          onClick={() => setTabAktif('layanan-pelanggan')}
        >
          Layanan Pelanggan
        </button>
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'compliance' ? 'active' : ''}`}
          onClick={() => setTabAktif('compliance')}
        >
          Compliance
        </button>
      </nav>

      <main className="zv-card">
                {tabAktif === 'layanan-akses' && (
          <div>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Halaman Utama</span>
              <span className="zv-badge-zone">Pilot Zona 1 Pandeglang</span>
            </div>
            <h1 className="zv-heading">Layanan &amp; Akses Zeevanna</h1>
            <p className="zv-lead">
              Pusat layanan publik dan akses cepat Zeevanna Digital &amp; Service di Kabupaten Pandeglang — mulai dari kebutuhan layanan harian, Vanna Jek, Ruang Santai, hingga akses Mitra &amp; Pengelola.
            </p>
            <div className="zv-info-block">
              <h4>Akses Cepat Layanan</h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
                <button type="button" className="zv-chip" onClick={() => setTabAktif('kebutuhan')}>Form Kebutuhan &amp; Layanan</button>
                <button type="button" className="zv-chip" onClick={() => setTabAktif('jek')}>Vanna Jek</button>
                <button type="button" className="zv-chip" onClick={() => setTabAktif('ruang-santai')}>Ruang Santai</button>
                <button type="button" className="zv-chip" onClick={() => setTabAktif('layanan-pelanggan')}>Layanan Pelanggan</button>
              </div>
            </div>
            <div className="zv-info-block">
              <h4>Akses Akun &amp; Mitra</h4>
              <p>Gunakan tombol menu di pojok atas atau panel mode untuk membuka menu Akun, masuk Mitra, atau Panel Verifikasi.</p>
            </div>
          </div>
        )}
        {tabAktif === 'kebutuhan' && (
          <form onSubmit={handleBuatPratinjau} noValidate>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">
                <span className="zv-dot-live" />
                Pilot Zona 1 • Zee Trika
              </span>
              <span className="zv-badge-zone">Kab. Pandeglang</span>
            </div>

            <h1 className="zv-heading">Kebutuhan Layanan Pelanggan</h1>
            <p className="zv-lead">
              Layanan terkurasi dari Kabupaten Pandeglang. Peluncuran publik awal
              berfokus pada <strong>Zee Trika</strong>, disertai pratinjau
              layanan lanjutan termasuk <strong>Vanna Jek</strong>.
            </p>

            <div className="zv-section-label">
              <span>Pilih Layanan</span>
              <span className="zv-section-hint">Ketuk Vanna Jek untuk rute ojek</span>
            </div>

            <div className="zv-service-grid">
              {LAYANAN_LIST.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`zv-service-item ${layananId === item.id ? 'selected' : ''}`}
                  onClick={() => pilihLayananKartu(item.id)}
                >
                  <span className={`zv-service-tag ${item.tipe}`}>{item.status}</span>
                  <div className="zv-service-name">{item.nama}</div>
                  <div className="zv-service-desc">{item.ket}</div>
                </button>
              ))}
            </div>

            <div className="zv-divider" />

            {galat && <div className="zv-error">{galat}</div>}

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-nama">
                Nama Lengkap / Panggilan <span className="zv-req">*</span>
              </label>
              <input
                id="zv-nama"
                className="zv-input"
                type="text"
                placeholder="Contoh: Rina Sari"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
            </div>

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-kontak">
                Nomor WhatsApp / Kontak <span className="zv-req">*</span>
              </label>
              <input
                id="zv-kontak"
                className="zv-input"
                type="tel"
                placeholder="Contoh: 0812xxxxxxxx"
                value={kontak}
                onChange={(e) => setKontak(e.target.value)}
              />
            </div>

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-kecamatan">
                Kecamatan (Kab. Pandeglang)
              </label>
              <select
                id="zv-kecamatan"
                className="zv-select"
                value={kecamatan}
                onChange={(e) => setKecamatan(e.target.value)}
              >
                {KECAMATAN_PANDEGLANG.map((kec) => (
                  <option key={kec} value={kec}>Kec. {kec}</option>
                ))}
              </select>
            </div>

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-alamat">
                Alamat / Patokan Lokasi
              </label>
              <input
                id="zv-alamat"
                className="zv-input"
                type="text"
                placeholder="Contoh: Jl. Raya Pandeglang, dekat Masjid..."
                value={alamatDetail}
                onChange={(e) => setAlamatDetail(e.target.value)}
              />
            </div>

            <div className="zv-field">
              <div className="zv-section-label">
                <span>Catatan Kebutuhan</span>
                <span className="zv-section-hint">Pilihan cepat:</span>
              </div>

              <div className="zv-chips">
                {layananAktif.chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="zv-chip"
                    onClick={() => tambahCatatanCepat(chip)}
                  >
                    + {chip}
                  </button>
                ))}
              </div>

              <textarea
                className="zv-textarea"
                placeholder="Tuliskan detail layanan, estimasi jumlah pakaian, jadwal penjemputan, atau catatan tambahan"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
              />
            </div>

            <button type="submit" className="zv-cta">
              Perbarui Pratinjau Kebutuhan
            </button>

            {pratinjau && (
              <div className="zv-preview-box" role="status">
                <div className="zv-preview-head">
                  <div className="zv-preview-title">Pratinjau Kebutuhan</div>
                  <span className="zv-ref-code">{pratinjau.referensi}</span>
                </div>

                <div className="zv-preview-rows">
                  <div className="zv-preview-row">
                    <span>Layanan</span>
                    <strong>{pratinjau.layanan}</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Pelanggan</span>
                    <strong>{pratinjau.nama} ({pratinjau.kontak})</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Wilayah</span>
                    <strong>Kec. {pratinjau.kecamatan}, Pandeglang</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Alamat</span>
                    <strong>{pratinjau.alamatDetail}</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Catatan</span>
                    <strong>{pratinjau.catatan}</strong>
                  </div>
                </div>

                <div className="zv-preview-actions">
                  {statusKirim && <div className="zv-status-msg">{statusKirim}</div>}
                  <button
                    type="button"
                    className="zv-cta-secondary"
                    onClick={() => kirimKeGas(pratinjau)}
                    disabled={sedangKirim}
                  >
                    {sedangKirim ? 'Menyimpan...' : 'Simpan ke Sistem Layanan Zeevanna'}
                  </button>
                  <a className="zv-cta-wa" href={tautanWhatsApp} target="_blank" rel="noreferrer">
                    Konfirmasi via WhatsApp ({WHATSAPP_TAMPIL})
                  </a>
                </div>
              </div>
            )}
          </form>
        )}
        {tabAktif === 'jek' && (
          <form onSubmit={handleBuatPratinjauJek} noValidate>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Ojek Online • Titik Koordinat</span>
              <span className="zv-badge-zone">Tarif Berbasis Jarak</span>
            </div>
            <h1 className="zv-heading">Vanna Jek Pandeglang</h1>
            <p className="zv-lead">
              Tentukan <strong>titik koordinat</strong> penjemputan dan tujuan via GPS, Peta, atau tempel koordinat Google Maps. Jarak dan tarif otomatis terhitung akurat.
            </p>
            <div className="zv-section-label"><span>Pilih Mode Vanna Jek</span></div>
            <div className="zv-jek-modes">
              {JEK_MODES.map((m) => (
                <button key={m.id} type="button" className={`zv-jek-mode ${jekModeId === m.id ? 'selected' : ''}`} onClick={() => setJekModeId(m.id)}>
                  <strong>{m.nama.replace('Zeevanna ', '')}</strong>
                  <span>{m.ket}</span>
                </button>
              ))}
            </div>
            {jekGalat && <div className="zv-error">{jekGalat}</div>}
            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-jek-nama">Nama Pemesan <span className="zv-req">*</span></label>
              <input id="zv-jek-nama" className="zv-input" type="text" placeholder="Contoh: Rina Sari" value={jekNama} onChange={(e) => setJekNama(e.target.value)} />
            </div>
            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-jek-wa">Nomor WhatsApp Aktif <span className="zv-req">*</span></label>
              <input id="zv-jek-wa" className="zv-input" type="tel" placeholder="Contoh: 0812xxxxxxxx" value={jekKontak} onChange={(e) => setJekKontak(e.target.value)} />
            </div>
            <div className="zv-route-card">
              <div className="zv-route-point"><span className="zv-dot-pickup" /><span>Koordinat Penjemputan <span className="zv-req">*</span></span></div>
              <div className="zv-coord-actions">
                <button type="button" className="zv-coord-btn" onClick={() => ambilGps('jemput')} disabled={gpsLoading === 'jemput'}>
                  {gpsLoading === 'jemput' ? 'Mengambil GPS...' : 'GPS Saya'}
                </button>
                <button type="button" className="zv-coord-btn" onClick={() => setPetaTarget('jemput')}>Pilih di Peta</button>
              </div>
              <div className="zv-field">
                <input className="zv-input" type="text" placeholder="Koordinat / Link Maps (mis. -6.3084, 106.1067)" value={jekKoordJemput} onChange={(e) => setJekKoordJemput(e.target.value)} />
                {koordJemputValid && <span className="zv-coord-badge">Titik Valid: {koordJemputValid.lat.toFixed(5)}, {koordJemputValid.lng.toFixed(5)}</span>}
              </div>
              <input className="zv-input" type="text" placeholder="Patokan detail (mis. Depan Gerbang / Rumah cat putih)" value={jekPatokanJemput} onChange={(e) => setJekPatokanJemput(e.target.value)} />
              <div className="zv-divider" />
              <div className="zv-route-point"><span className="zv-dot-drop" /><span>Koordinat Tujuan Antar <span className="zv-req">*</span></span></div>
              <div className="zv-coord-actions">
                <button type="button" className="zv-coord-btn" onClick={() => ambilGps('tujuan')} disabled={gpsLoading === 'tujuan'}>
                  {gpsLoading === 'tujuan' ? 'Mengambil GPS...' : 'GPS Tujuan'}
                </button>
                <button type="button" className="zv-coord-btn" onClick={() => setPetaTarget('tujuan')}>Pilih di Peta</button>
              </div>
              <div className="zv-field">
                <input className="zv-input" type="text" placeholder="Koordinat / Link Maps tujuan" value={jekKoordTujuan} onChange={(e) => setJekKoordTujuan(e.target.value)} />
                {koordTujuanValid && <span className="zv-coord-badge">Titik Valid: {koordTujuanValid.lat.toFixed(5)}, {koordTujuanValid.lng.toFixed(5)}</span>}
              </div>
              <input className="zv-input" type="text" placeholder="Patokan tujuan (mis. Pasar Koroncong / RSUD)" value={jekPatokanTujuan} onChange={(e) => setJekPatokanTujuan(e.target.value)} />
            </div>
            <div className="zv-fare-box">
              <div className="zv-fare-top">
                <div>
                  <div className="zv-section-label" style={{ marginBottom: 2 }}>
                    <span>{jarakOtomatis ? `Jarak Koordinat: ${jarakEfektif} km` : `Estimasi Jarak: ${jarakEfektif} km`}</span>
                  </div>
                  <div className="zv-fare-note">
                    {jarakOtomatis ? `Otomatis dari 2 titik (garis lurus ${jarakOtomatis.lurus} km)` : `${jekModeAktif.nama} • Isi 2 koordinat untuk hitung otomatis`}
                  </div>
                </div>
                <div className="zv-fare-price">{formatRupiah(estimasiTarifJek)}</div>
              </div>
              {!jarakOtomatis && <input className="zv-slider" type="range" min="1" max="30" step="1" value={jekJarakManual} onChange={(e) => setJekJarakManual(Number(e.target.value))} />}
              <div className="zv-fare-note">Estimasi pratinjau berbasis jarak • Settlement harian mitra.</div>
            </div>
            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-jek-catatan">Catatan Tambahan (Opsional)</label>
              <input id="zv-jek-catatan" className="zv-input" type="text" placeholder="Mis. bawa helm ekstra / barang pecah belah" value={jekCatatan} onChange={(e) => setJekCatatan(e.target.value)} />
            </div>
            <button type="submit" className="zv-cta">Buat Pratinjau Order Vanna Jek</button>
            {jekPratinjau && (
              <div className="zv-preview-box" role="status">
                <div className="zv-preview-head"><div className="zv-preview-title">Pratinjau Vanna Jek</div><span className="zv-ref-code">{jekPratinjau.referensi}</span></div>
                <div className="zv-preview-rows">
                  <div className="zv-preview-row"><span>Layanan</span><strong>{jekPratinjau.layanan}</strong></div>
                  <div className="zv-preview-row"><span>Jemput</span><strong>{jekPratinjau.koordJemput}</strong></div>
                  <div className="zv-preview-row"><span>Tujuan</span><strong>{jekPratinjau.koordTujuan}</strong></div>
                  <div className="zv-preview-row"><span>Jarak & Estimasi</span><strong>{jekPratinjau.jarak} • {jekPratinjau.estimasiTarif}</strong></div>
                </div>
                <div className="zv-preview-actions">
                  {statusKirim && <div className="zv-status-msg">{statusKirim}</div>}
                  <button type="button" className="zv-cta-secondary" onClick={() => kirimKeGas(jekPratinjau)} disabled={sedangKirim}>
                    {sedangKirim ? 'Menyimpan...' : 'Simpan Order ke Sistem Zeevanna'}
                  </button>
                  <a className="zv-cta-wa" href={tautanWaJek} target="_blank" rel="noreferrer">Pesan via WhatsApp ({WHATSAPP_TAMPIL})</a>
                </div>
              </div>
            )}
            <div className="zv-divider" />
            <div className="zv-info-block">
              <h4>Gabung Mitra Pengemudi Vanna Jek</h4>
              <p style={{ marginBottom: 10 }}>Area Kabupaten Pandeglang • Skema penyelesaian (settlement) harian demi menjaga keberlangsungan pendapatan mitra.</p>
              <a className="zv-cta-secondary" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }} href={tautanDaftarMitraJek} target="_blank" rel="noreferrer">
                Daftar Calon Mitra Driver via WhatsApp
              </a>
            </div>
          </form>
        )}
        {tabAktif === 'ruang-santai' && (
          <div>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Komunitas Pelanggan</span>
              <span className="zv-badge-zone">Zona 1 • Pandeglang</span>
            </div>
            <h1 className="zv-heading">Ruang Santai • Lainufa Radio</h1>
            <p className="zv-lead">Pusat informasi pembaruan layanan Zeevanna serta aspirasi prioritas layanan lanjutan bagi pelanggan di Kabupaten Pandeglang.</p>
              <DeskawpsRadio /><div className="zv-info-block">
              <h4>Prioritas Layanan Lanjutan (Dukung Pratinjau)</h4>
              <p>Tandai layanan yang paling Anda nantikan:</p>
              <div className="zv-poll-row">
                <div><strong>Vanna Jek</strong><div className="zv-gov-role">Ojek online berbasis koordinat & jarak</div></div>
                <button type="button" className={`zv-poll-btn ${minatVote.jek ? 'voted' : ''}`} onClick={() => toggleMinat('jek')}>{minatVote.jek ? '✓ Diminati' : '+ Minat'}</button>
              </div>
              <div className="zv-poll-row">
                <div><strong>Cleaning Service</strong><div className="zv-gov-role">Perawatan ruang & hunian</div></div>
                <button type="button" className={`zv-poll-btn ${minatVote.cleaning ? 'voted' : ''}`} onClick={() => toggleMinat('cleaning')}>{minatVote.cleaning ? '✓ Diminati' : '+ Minat'}</button>
              </div>
              <div className="zv-poll-row">
                <div><strong>Laundry</strong><div className="zv-gov-role">Cuci terkurasi & wangi</div></div>
                <button type="button" className={`zv-poll-btn ${minatVote.laundry ? 'voted' : ''}`} onClick={() => toggleMinat('laundry')}>{minatVote.laundry ? '✓ Diminati' : '+ Minat'}</button>
              </div>
            </div>
          </div>
        )}

        {tabAktif === 'tim-mitra' && (
          <div>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Tata Kelola Resmi</span>
              <span className="zv-badge-zone">Roadmap 2026–2041</span>
            </div>
            <h1 className="zv-heading">Tim, Tata Kelola & Mitra</h1>
            <p className="zv-lead">Dibangun dengan tata kelola korporasi yang akuntabel, pemisahan pembukuan operasional yang tegas, serta arah pertumbuhan terukur.</p>
            <div className="zv-section-label"><span>Roadmap Pertumbuhan 2026–2041</span></div>
            <div className="zv-roadmap">
              {ROADMAP_STEPS.map((step) => (
                <div key={step.entitas} className="zv-roadmap-step"><small>{step.periode}</small><strong>{step.entitas}</strong></div>
              ))}
            </div>
            <div className="zv-section-label"><span>Dewan Komisaris & Jajaran Direksi</span></div>
            <div className="zv-gov-grid">
              {TATA_KELOLA.map((org) => (
                <div key={org.nama} className="zv-gov-row">
                  <div><div className="zv-gov-role">{org.peran}</div><div className="zv-gov-name">{org.nama}</div></div>
                  <span className="zv-gov-tier">{org.tier}</span>
                </div>
              ))}
            </div>
            <div className="zv-divider" />
            <div className="zv-info-block">
              <h4>Kemitraan Vanna Jek</h4>
              <p>Menggunakan tarif berbasis jarak dan penyelesaian (settlement) harian demi menjaga keberlangsungan pendapatan mitra pengemudi.</p>
            </div>
          </div>
        )}
      </main>

      {petaTarget && (
        <div className="zv-drawer-backdrop" onClick={() => setPetaTarget(null)}>
          <div className="zv-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">{petaTarget === 'jemput' ? 'Pilih Titik Jemput' : 'Pilih Titik Tujuan'}</span>
              <button type="button" className="zv-chip" onClick={() => setPetaTarget(null)}>Tutup</button>
            </div>
            <input
              className="zv-input zv-map-search"
              type="text"
              placeholder="Cari kampung, desa, kecamatan, atau koordinat..."
              value={cariTitikPeta}
              onChange={(e) => setCariTitikPeta(e.target.value)}
            />
            <div className="zv-chips zv-map-chip-scroll">
              {TITIK_POPULER.filter((t) => {
                const q = cariTitikPeta.trim().toLowerCase();
                if (!q) return true;
                return t.nama.toLowerCase().includes(q) || t.koord.toLowerCase().includes(q);
              }).map((t) => (
                <button
                  key={t.nama}
                  type="button"
                  className="zv-chip"
                  onClick={() => {
                    if (petaTarget === 'jemput') setJekKoordJemput(t.koord);
                    else setJekKoordTujuan(t.koord);
                    setPetaTarget(null);
                  }}
                >
                  {t.nama}
                </button>
              ))}
            </div>
            {typeof window !== 'undefined' && !window.L && (
              <div className="zv-error">Peta sedang dimuat atau koneksi offline. Pilih titik cepat di atas atau tempel koordinat manual.</div>
            )}
            <div ref={mapBoxRef} className="zv-map-canvas" />
            <div className="zv-map-coords">Ketuk peta atau geser pin: {pinSementara.lat.toFixed(6)}, {pinSementara.lng.toFixed(6)}</div>
            <button type="button" className="zv-cta" onClick={simpanTitikPeta}>Gunakan Titik Koordinat Ini</button>
          </div>
        </div>
      )}

      {menuTerbuka && (
          <div className="zv-drawer-backdrop" onClick={() => setMenuTerbuka(false)}>
            <div className="zv-drawer" onClick={(e) => e.stopPropagation()}>
              <div className="zv-card-top">
                <span className="zv-badge-pilot">Menu Akun</span>
                <button type="button" className="zv-chip" onClick={() => setMenuTerbuka(false)}>Tutup</button>
              </div>
              <h2 className="zv-heading">{user?.email ? user.email : "Akun Zeevanna"}</h2>
              <p className="zv-lead">
                {user ? "Status sesi: Terhubung ke akun Zeevanna Digital & Service." : "Belum masuk akun. Kelola akses layanan, mitra, dan verifikasi di bawah ini."}
              </p>
              <div className="zv-info-block">
                <h4>Navigasi Akun &amp; Portal</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px" }}>
                  <button
                    type="button"
                    className="zv-chip"
                    onClick={() => {
                      if (typeof setPortalMode === "function") setPortalMode((m) => m === "partner" ? "customer" : "partner");
                      setMenuTerbuka(false);
                    }}
                  >
                    {typeof portalMode !== "undefined" && portalMode === "partner" ? "Kembali ke Mode Pelanggan" : "Buka Portal Mitra"}
                  </button>
                  <button
                    type="button"
                    className="zv-chip"
                    onClick={() => {
                      if (typeof setPortalMode === "function") setPortalMode((m) => m === "verify" ? "customer" : "verify");
                      setMenuTerbuka(false);
                    }}
                  >
                    {typeof portalMode !== "undefined" && portalMode === "verify" ? "Tutup Panel Verifikasi" : "Buka Panel Verifikasi"}
                  </button>
                  <button
                    type="button"
                    className="zv-chip"
                    onClick={() => {
                      setTabAktif("layanan-akses");
                      setMenuTerbuka(false);
                    }}
                  >
                    Ke Halaman Utama Layanan &amp; Akses
                  </button>
                </div>
              </div>
              <div className="zv-info-block">
                <h4>Kanal Bantuan</h4>
                <p>{typeof WHATSAPP_TAMPIL !== "undefined" ? WHATSAPP_TAMPIL : "Layanan Resmi Zeevanna"}</p>
              </div>
            </div>
          </div>
        )}
      {tabAktif === 'layanan-pelanggan' && (
        <div>
          <div className="zv-card-top">
            <span className="zv-badge-pilot">Pusat Bantuan</span>
            <span className="zv-badge-zone">Pilot Zona 1 Pandeglang</span>
          </div>
          <h1 className="zv-heading">Layanan Pelanggan</h1>

          <div className="zv-info-block">
            <h4>Informasi &amp; Bantuan Layanan</h4>
            <p>
              Layanan publik yang tampil saat ini fokus pada Zee Trika di Pilot Zona 1 Kabupaten Pandeglang, dilengkapi pratinjau layanan cleaning service, laundry, serta Vanna Jek (tarif berbasis jarak dan settlement harian).
            </p>
            <p>Kanal resmi: {WHATSAPP_TAMPIL}</p>
            <p>
              Rekrutmen: <strong>{WA_REKRUTMEN_TAMPIL}</strong> • Kasir: <strong>{WA_KASIR_TAMPIL}</strong> • Admin: <strong>{WA_KONTAK_ADMIN_TAMPIL}</strong>
            </p>
          </div>

          <div className="zv-info-block">
            <h4>Pengaduan</h4>
            <p>
              Sampaikan kendala layanan, pengiriman, atau kemitraan melalui kanal resmi {WHATSAPP_TAMPIL} dengan mencantumkan nomor referensi seperti <code>{buatKodeReferensi('PDG')}</code>.
            </p>
            <p>
              Untuk rujukan aturan dan ketentuan berlaku, buka tab <strong>Compliance</strong>.
            </p>
          </div>

          <div className="zv-info-block">
            <h4>FAQ (Pertanyaan Umum)</h4>
            <p>
              <strong>Wilayah layanan:</strong> Tahap awal berfokus di Zona 1 Kabupaten Pandeglang sebelum diperluas secara bertahap.
            </p>
            <p>
              <strong>Vanna Jek:</strong> Menggunakan skema tarif berbasis jarak dengan penyelesaian (settlement) harian.
            </p>
            <p>
              <strong>Penanganan keluhan:</strong> Sertakan detail lokasi, waktu kejadian, serta nomor kontak aktif agar proses verifikasi lebih cepat.
            </p>
          </div>
        </div>
      )}

      {tabAktif === 'compliance' && (
        <div>
          <div className="zv-card-top">
            <span className="zv-badge-pilot">Kepatuhan &amp; Tata Kelola</span>
            <span className="zv-badge-zone">Publik Terbatas</span>
          </div>
          <h1 className="zv-heading">Compliance</h1>

          <div className="zv-info-block">
            <p><strong>NIB (Nomor Induk Berusaha):</strong> 0201220008585 — Legalitas layanan Zeevanna digital &amp; service (terpisah dari ASAS group).</p>
            <h4>Dasar Hukum</h4>
            <p>
              Penyelenggaraan layanan, transaksi/sistem elektronik, perlindungan konsumen, serta tata kelola entitas usaha mengacu pada ketentuan peraturan perundang-undangan yang berlaku di Indonesia.
            </p>
          </div>

          <div className="zv-info-block">
            <h4>Tata Kelola &amp; Kebijakan</h4>
            <p>
              Struktur tata kelola menjalankan pemisahan peran Dewan Komisaris dan Direksi serta pencatatan administrasi yang tertib. Rincian persentase bagi hasil bersifat internal dan tidak ditampilkan ke publik (hanya untuk Super Admin dan CFO).
            </p>
          </div>

          <div className="zv-info-block">
            <h4>Lainnya (dll)</h4>
            <p>
              Pengembangan fitur dan cakupan wilayah dilakukan secara bertahap sesuai kesiapan operasional dan administrasi.
            </p>
          </div>
          <PromoInfoPanel />
        </div>
      )}
            <section id="segera-hadir" style={{margin:"18px 0",padding:"14px 16px",borderRadius:12,background:"#FBF2F4",border:"1px solid #DFCCD2"}}>
        <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.04em",color:"#7A1C33"}}>TAHAP PERSIAPAN • AKAN SEGERA BERJALAN</div>
        <h3 style={{margin:"4px 0 6px",fontSize:16,fontWeight:700,color:"#241218"}}>Layanan Belum Siap &amp; Akan Segera Berjalan</h3>
        <p style={{margin:"0 0 10px",fontSize:13,color:"#5D434B"}}>Saat ini layanan publik yang berjalan difokuskan pada <strong>Zee Trika (Pilot Zona 1 Kab. Pandeglang)</strong> dan <strong>Vanna Jek (Kab. Pandeglang, tarif per koordinat/jarak &amp; settlement harian)</strong>. Layanan berikut masih dalam persiapan dan akan dibuka bertahap:</p>
        <ul style={{margin:0,paddingLeft:18,fontSize:13,color:"#241218",lineHeight:1.6}}>
          <li><strong>Laundry</strong> — Masih dalam persiapan operasional (belum dibuka penuh). <button type="button" onClick={() => typeof toggleMinat === "function" ? toggleMinat("laundry") : null} style={{marginLeft:6,padding:"2px 8px",borderRadius:999,border:"1px solid #7A1C33",background:(typeof minatVote !== "undefined" && minatVote.laundry) ? "#7A1C33" : "#FFFFFF",color:(typeof minatVote !== "undefined" && minatVote.laundry) ? "#FFFFFF" : "#7A1C33",fontSize:11,fontWeight:600,cursor:"pointer"}}>{(typeof minatVote !== "undefined" && minatVote.laundry) ? "✓ Diminati" : "+ Minat"}</button></li>
          <li><strong>Cleaning Service</strong> — Masih dalam persiapan tim &amp; SOP (belum dibuka penuh). <button type="button" onClick={() => typeof toggleMinat === "function" ? toggleMinat("cleaning") : null} style={{marginLeft:6,padding:"2px 8px",borderRadius:999,border:"1px solid #7A1C33",background:(typeof minatVote !== "undefined" && minatVote.cleaning) ? "#7A1C33" : "#FFFFFF",color:(typeof minatVote !== "undefined" && minatVote.cleaning) ? "#FFFFFF" : "#7A1C33",fontSize:11,fontWeight:600,cursor:"pointer"}}>{(typeof minatVote !== "undefined" && minatVote.cleaning) ? "✓ Diminati" : "+ Minat"}</button></li>
          <li><strong>Layanan Lanjutan Lainnya (PPOB, Titip Beli &amp; Pendukung)</strong> — Disiapkan bertahap setelah Zona 1 stabil.</li>
        </ul>
      </section>
      </div>
  
      <div style={{ padding: "8px 16px", textAlign: "right" }}><button type="button" onClick={() => setPortalMode((m) => m === "partner" ? "customer" : "partner")}>{portalMode === "partner" ? "Kembali ke Pelanggan" : "Masuk Mitra"}</button><button type="button" style={{ marginLeft: "8px" }} onClick={() => setPortalMode((m) => m === "verify" ? "customer" : "verify")}>{portalMode === "verify" ? "Tutup Verifikasi" : "Panel Verifikasi"}</button></div>

            {portalMode !== "customer" && (
        <div
          className="zv-portal-overlay"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9990,
            overflowY: "auto",
            background: "#fff8f9",
            padding: "12px 12px 96px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              marginBottom: "12px",
              borderRadius: "12px",
              background: "#ffffff",
              border: "1px solid #e6cfd6",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <button
                type="button"
                onClick={() => setPortalMode("asas")}
                style={{
                  padding: "6px 10px",
                  borderRadius: "8px",
                  border: "1px solid #6d1d3a",
                  background: portalMode === "asas" ? "#6d1d3a" : "#ffffff",
                  color: portalMode === "asas" ? "#ffffff" : "#6d1d3a",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Portal ASAS, Inc.
              </button>
              <button
                type="button"
                onClick={() => setPortalMode("verify")}
                style={{
                  padding: "6px 10px",
                  borderRadius: "8px",
                  border: "1px solid #6d1d3a",
                  background: portalMode === "verify" ? "#6d1d3a" : "#ffffff",
                  color: portalMode === "verify" ? "#ffffff" : "#6d1d3a",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Super Admin (Approve &amp; Verifikasi)
              </button>
              <button
                type="button"
                onClick={() => setPortalMode("partner")}
                style={{
                  padding: "6px 10px",
                  borderRadius: "8px",
                  border: "1px solid #6d1d3a",
                  background: portalMode === "partner" ? "#6d1d3a" : "#ffffff",
                  color: portalMode === "partner" ? "#ffffff" : "#6d1d3a",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Portal Pengelola Unit
              </button>
<button
  type="button"
  onClick={() => setPortalMode("provider")}
  style={{
    padding: "6px 10px",
    borderRadius: "8px",
    border: "1px solid #6d1d3a",
    background: portalMode === "provider" ? "#6d1d3a" : "#ffffff",
    color: portalMode === "provider" ? "#ffffff" : "#6d1d3a",
    fontWeight: 600,
    cursor: "pointer",
  }}
>
  Penyedia Layanan
</button>
            </div>
            <button
              type="button"
              onClick={() => setPortalMode("customer")}
              style={{
                padding: "6px 12px",
                borderRadius: "8px",
                border: "1px solid #2a151e",
                background: "#2a151e",
                color: "#ffffff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Kembali ke Beranda
            </button>
          </div>

          {
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px", margin: "8px 16px" }}>
  <button type="button" onClick={() => setPortalMode("customer")} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #6d1d3a", background: portalMode === "customer" ? "#6d1d3a" : "#ffffff", color: portalMode === "customer" ? "#ffffff" : "#6d1d3a", fontWeight: 600, cursor: "pointer" }}>
    Ruang Pelanggan
  </button>
  <button type="button" onClick={() => setPortalMode("partner")} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #6d1d3a", background: portalMode === "partner" ? "#6d1d3a" : "#ffffff", color: portalMode === "partner" ? "#ffffff" : "#6d1d3a", fontWeight: 600, cursor: "pointer" }}>
    Ruang Mitra
  </button>
  <button type="button" onClick={() => setPortalMode("provider")} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #6e4b8b", background: portalMode === "provider" ? "#6e4b8b" : "#ffffff", color: portalMode === "provider" ? "#ffffff" : "#6e4b8b", fontWeight: 600, cursor: "pointer" }}>
    Ruang Penyedia Layanan
  </button>
</div>
{

      {portalMode === "partner" && (
  <main data-testid="workspace-partner-page" style={{ margin: "12px 16px", padding: "16px", borderRadius: "12px", border: "1.5px solid #6d1d3a", background: "#f8f4ef" }}>
    <div style={{ fontSize: "12px", fontWeight: 700, color: "#6d1d3a", textTransform: "uppercase" }}>Portal Mitra</div>
    <h2 style={{ margin: "4px 0 6px", color: "#6d1d3a", fontSize: "18px" }}>Halaman Mitra — Zeevanna Digital &amp; Service</h2>
    <p style={{ margin: "0 0 10px", fontSize: "13px" }}>Khusus operasional Mitra: pantau order lapangan, tarif per jarak Vanna Jek, dan settlement harian.</p>
    <button type="button" onClick={() => setPortalMode("customer")} style={{ padding: "6px 12px", borderRadius: "8px", border: "1px solid #6d1d3a", background: "#ffffff", color: "#6d1d3a", fontWeight: 600, cursor: "pointer" }}>
      Kembali ke Ruang Pelanggan
    </button>
  </main>
)}
{/* legacy-partner-block: 
  <section style={{ margin: "12px 16px", padding: "14px", borderRadius: "12px", border: "1px solid #6d1d3a", background: "#f8f4ef" }}>
    <div style={{ fontWeight: 700, color: "#6d1d3a", fontSize: "15px" }}>Halaman Mitra — Zeevanna Digital &amp; Service</div>
    <div style={{ fontSize: "13px", marginTop: "4px" }}>Kelola tugas lapangan, tarif per jarak Vanna Jek, dan rekap settlement harian.</div>
  </section>
)}
{portalMode === "partner" && (
            <PartnerDashboard onBack={() => setPortalMode("customer")} />
          )}
          {portalMode === "verify" && (
            <SuperAdminVerificationPanel
              user={user}
              onBack={() => setPortalMode("asas")}
            />
          )}
          {portalMode === "asas" && (
            <div>
              <AsasIncPortal
                onBack={() => setPortalMode("customer")}
                onOpenSuperAdmin={() => setPortalMode("verify")}
              />
              <div
                style={{
                  marginTop: "12px",
                  padding: "12px",
                  borderRadius: "12px",
                  background: "#ffffff",
                  border: "1px solid #e6cfd6",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                {/* === ISI SETELAH LOGIN (ZEEVANNA DIGITAL & SERVICE) === */}
        {(() => {
          const activeRole = String(
            userProfile?.role || profile?.role || currentRole || ""
          ).toLowerCase();
          const isFinanceAuthorized =
            activeRole === "super_admin" ||
            activeRole === "superadmin" ||
            activeRole === "cfo";

          return (
            <div
              className="zv-postlogin-shell"
              style={{
                marginTop: "14px",
                marginBottom: "14px",
                padding: "14px",
                borderRadius: "14px",
                background: "#fdf8f9",
                border: "1px solid #ead6de",
              }}
            >

      {isPrivilegedAdminEmail && (
        <div data-testid="privileged-portal-switcher" style={{ display: "flex", flexWrap: "wrap", gap: "6px", padding: "8px 10px", marginBottom: "10px", borderRadius: "12px", background: "#F9F6F2", border: "1px solid #E8B8C8" }}>
          {[
            { id: "customer", label: "Pelanggan" },
            { id: "partner", label: "Mitra (PKS & Starter Kit)" },
            { id: "provider", label: "Penyedia Layanan" },
            { id: "superadmin", label: "Super Admin" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                try {
                  sessionStorage.setItem("zv_forced_portal_role", item.id);
                  localStorage.setItem("zv_forced_portal_role", item.id);
                } catch (_) {}
                setPortalMode(item.id);
              }}
              style={{
                padding: "6px 10px",
                borderRadius: "8px",
                border: "1px solid #6D1D3A",
                background: portalMode === item.id ? "#6D1D3A" : "#F9F6F2",
                color: portalMode === item.id ? "#F9F6F2" : "#6D1D3A",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {portalMode === "partner" && (
        <div data-testid="partner-clean-view" style={{ display: "grid", gap: "10px", marginBottom: "12px", padding: "12px", borderRadius: "12px", background: "#F9F6F2", border: "1px solid #E8B8C8", color: "#2a151e" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <strong style={{ color: "#6D1D3A", fontSize: "15px" }}>Portal Mitra — PKS &amp; Starter Kit</strong>
            <button type="button" onClick={() => setPortalMode("customer")} style={{ padding: "5px 10px", borderRadius: "8px", border: "1px solid #6D1D3A", background: "#F9F6F2", color: "#6D1D3A", fontSize: "11.5px", fontWeight: 600, cursor: "pointer" }}>
              Ke Pelanggan
            </button>
          </div>
          <div style={{ padding: "10px", borderRadius: "10px", background: "#F8F4EF", border: "1px solid #E8B8C8" }}>
            <div style={{ fontWeight: 700, color: "#6D1D3A", marginBottom: "4px" }}>PKS (Perjanjian Kerja Sama)</div>
            <div style={{ fontSize: "12.5px", lineHeight: 1.5 }}>
              Ketentuan kemitraan Zeevanna Digital &amp; Service (pencatatan terpisah dari ASAS Group): standar layanan, Zee Trika (Pilot Zona 1 Kabupaten Pandeglang), tarif per jarak &amp; settlement harian Vanna Jek, serta pembagian hasil khusus Super Admin &amp; CFO.
            </div>
          </div>
          <div style={{ padding: "10px", borderRadius: "10px", background: "#F8F4EF", border: "1px solid #E8B8C8" }}>
            <div style={{ fontWeight: 700, color: "#6E4B8B", marginBottom: "4px" }}>Starter Kit Mitra</div>
            <div style={{ fontSize: "12.5px", lineHeight: 1.5 }}>
              Panduan &amp; perlengkapan awal Mitra: status akun <code>active</code>, SOP operasional Zee Trika, Zee Clean, Zee House, Vanna Laundry, Vanna Go, Vanna Pay, dan Vanna Jek, serta pelaporan harian.
            </div>
          </div>
        </div>
      )}

      {portalMode === "provider" && (
        <div data-testid="provider-clean-view" style={{ display: "grid", gap: "8px", marginBottom: "12px", padding: "12px", borderRadius: "12px", background: "#F9F6F2", border: "1px solid #6E4B8B", color: "#2a151e" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <strong style={{ color: "#6E4B8B", fontSize: "15px" }}>Portal Penyedia Layanan</strong>
            <button type="button" onClick={() => setPortalMode("customer")} style={{ padding: "5px 10px", borderRadius: "8px", border: "1px solid #6E4B8B", background: "#F9F6F2", color: "#6E4B8B", fontSize: "11.5px", fontWeight: 600, cursor: "pointer" }}>
              Ke Pelanggan
            </button>
          </div>
          <div style={{ fontSize: "12.5px", lineHeight: 1.5 }}>
            Kelola layanan Zee Trika (Pilot Zona 1 Kabupaten Pandeglang), Zee Clean, Zee House, Vanna Laundry, Vanna Go, Vanna Pay, dan Vanna Jek (tarif per jarak &amp; settlement harian), terpisah dari ASAS Group dan dengan pembagian hasil khusus Super Admin &amp; CFO.
          </div>
        </div>
      )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                  flexWrap: "wrap",
                  marginBottom: "10px",
                }}
              >
                <div>
                  <strong style={{ color: "#6d1d3a", fontSize: "14px" }}>
                    Ringkasan Isi Setelah Login
                  </strong>
                  <div style={{ fontSize: "12px", color: "#5c4750" }}>
                    Mode aktif: <strong>{portalMode || "customer"}</strong> • Status: <strong>active</strong>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    background: "#f4e3ea",
                    color: "#6d1d3a",
                    fontWeight: 600,
                  }}
                >
                  ZEE &amp; VANNA ECOSYSTEM
                </span>
              </div>

              {portalMode !== "partner" && portalMode !== "verify" && (
                <div style={{ fontSize: "12.5px", color: "#2a151e", lineHeight: 1.5 }}>
                  <div style={{ marginBottom: "6px" }}>
                    <strong>Layanan Zee:</strong> Zee Trika (Pilot Zona 1 Pandeglang), Zee Clean, Zee House
                  </div>
                  <div style={{ marginBottom: "8px" }}>
                    <strong>Layanan Vanna:</strong> Vanna Jek (tarif per jarak &amp; settlement harian), Vanna Go, Vanna Laundry, Vanna Pay
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={() => setPortalMode("partner")}
                      style={{
                        padding: "7px 12px",
                        borderRadius: "8px",
                        border: "1px solid #6d1d3a",
                        background: "#ffffff",
                        color: "#6d1d3a",
                        fontWeight: 600,
                        fontSize: "12px",
                        cursor: "pointer",
                      }}
                    >
                      Buka Workspace Mitra
                    </button>
                  </div>
                        <div style={{ marginTop: "10px" }}>
          <AdminAiStudio />
        </div>
</div>
              )}

              {portalMode === "partner" && (
                <div style={{ fontSize: "12.5px", color: "#2a151e", lineHeight: 1.5 }}>
                  <div style={{ marginBottom: "6px" }}>
                    <strong>Operasional Mitra:</strong> Pantau order terbuka Zee Trika, Zee Clean, Zee House, Vanna Laundry, Vanna Go, dan settlement harian Vanna Jek.
                  </div>
                  <div style={{ fontSize: "12px", color: "#5c4750" }}>
                    Gunakan panel mitra di atas untuk memperbarui status progres dan mengunggah foto bukti hasil.
                  </div>
                </div>
              )}

              {portalMode === "verify" && (
                <div style={{ fontSize: "12.5px", color: "#2a151e", lineHeight: 1.5 }}>
                  <div style={{ marginBottom: "6px" }}>
                    <strong>Kendali Pengelola:</strong> Verifikasi akun, status pilot Zona 1 Pandeglang, dan sinkronisasi data khusus Zeevanna Digital &amp; Service.
                  </div>
                  {isFinanceAuthorized ? (
                    <div
                      style={{
                        marginTop: "8px",
                        padding: "10px",
                        borderRadius: "10px",
                        background: "#f8eef2",
                        border: "1px dashed #6d1d3a",
                        fontSize: "12px",
                        color: "#6d1d3a",
                      }}
                    >
                      <strong>Akses Keuangan Terbatas (Super Admin &amp; CFO):</strong> Modul perhitungan bagi hasil (splitPayment) aktif dan hanya terbuka untuk Super Admin &amp; CFO.
                    </div>
                  ) : (
                    <div
                      style={{
                        marginTop: "8px",
                        padding: "8px 10px",
                        borderRadius: "8px",
                        background: "#f3eff1",
                        fontSize: "12px",
                        color: "#5c4750",
                      }}
                    >
                      Rincian pembagian hasil tidak ditampilkan ke publik maupun peran umum.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })()}

<div>
                  <strong style={{ color: "#2a151e" }}>
                    Akses Super Admin Lintas Platform
                  </strong>
                  <div style={{ fontSize: "12px", color: "#5c4750" }}>
                    Approval &amp; verifikasi akun pengelola (Zeevanna Digital &amp; Service, Agen Apeet, dan unit ASAS, Inc.)
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPortalMode("verify")}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#6d1d3a",
                    color: "#ffffff",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Buka Panel Verifikasi Super Admin
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      <AppFooter
        onOpenAgenApeet={() => setPortalMode("partner")}
        onOpenAsasPortal={() => setPortalMode("asas")}
        onOpenSuperAdmin={() => setPortalMode("verify")}
        onOpenZeevannaAdmin={() => setPortalMode("partner")}
      />
);
}
