import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Check, Minus, Plus, Clock, Loader2 } from 'lucide-react';
import {
  ZONA_1_PANDEGLANG_AREAS,
  formatRupiah,
} from '../data/zeevannaData';
import { submitZeevannaBooking } from '../lib/supabaseClient';
import type { BookingRecord } from '../types/zeevanna';

interface CustomerPageProps {
  bookings: BookingRecord[];
  onBookingCreated: (record: BookingRecord) => void;
}

function formatBookingTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getServiceLabel(category: BookingRecord['service_category']): string {
  return category === 'zeevanna_jek' ? 'Zeevanna Jek' : 'Setrika Uap';
}

export function CustomerPage({ bookings, onBookingCreated }: CustomerPageProps) {
  const [tab, setTab] = useState<'jek' | 'setrika'>('jek');

  // Zeevanna Jek calculator
  const [jekMode, setJekMode] = useState<'Ojek Penumpang' | 'Kirim Paket' | 'Titip Beli'>(
    'Ojek Penumpang'
  );
  const [distanceKm, setDistanceKm] = useState<number>(4);

  // Setrika Uap Pilot Zona 1 Pandeglang calculator
  const [zoneArea, setZoneArea] = useState<string>(ZONA_1_PANDEGLANG_AREAS[0]);
  const [weightKg, setWeightKg] = useState<number>(5);
  const [speed, setSpeed] = useState<'reguler' | 'kilat'>('reguler');
  const [usePickup, setUsePickup] = useState<boolean>(true);

  // Form state
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [latestReceipt, setLatestReceipt] = useState<BookingRecord | null>(null);
  const [saveWarning, setSaveWarning] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Pricing logic
  let estimatedTotal = 0;
  let summaryText = '';
  let extraNote = '';

  if (tab === 'jek') {
    const baseFare =
      jekMode === 'Ojek Penumpang' ? 6000 : jekMode === 'Kirim Paket' ? 8000 : 10000;
    const extraKm = Math.max(0, distanceKm - 3);
    const distanceFee = extraKm * 2500;
    estimatedTotal = baseFare + distanceFee;
    summaryText = `Zeevanna Jek — ${jekMode} (${distanceKm} km)`;
    extraNote =
      extraKm > 0
        ? `Dasar 1–3 km (${formatRupiah(baseFare)}) + ${extraKm} km tambahan (${formatRupiah(distanceFee)})`
        : `Tarif jarak dekat 1–3 km (${formatRupiah(baseFare)})`;
  } else {
    const ratePerKg = speed === 'reguler' ? 5000 : 8000;
    const laundrySubtotal = ratePerKg * weightKg;
    const pickupFee = usePickup && weightKg < 5 ? 4000 : 0;
    estimatedTotal = laundrySubtotal + pickupFee;
    const speedLabel = speed === 'reguler' ? 'Reguler 24 Jam' : 'Kilat Prioritas';
    summaryText = `Setrika Uap Zona 1 Pandeglang (${zoneArea} · ${weightKg} kg · ${speedLabel})`;
    extraNote =
      usePickup && weightKg >= 5
        ? 'Gratis antar-jemput Pilot Zona 1 (minimal 5 kg)'
        : pickupFee > 0
          ? `Termasuk biaya antar-jemput ${formatRupiah(pickupFee)} (< 5 kg)`
          : 'Antar langsung ke titik layanan Zona 1';
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = customerName.trim();
    const cleanPhone = whatsapp.replace(/[\s-]/g, '');
    const cleanAddress = address.trim();

    if (cleanName.length < 2) {
      setError('Masukkan nama pemesan minimal 2 karakter.');
      return;
    }
    if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(cleanPhone)) {
      setError('Masukkan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).');
      return;
    }
    if (cleanAddress.length < 6) {
      setError('Lengkapi alamat penjemputan atau rute tujuan Anda.');
      return;
    }

    setError('');
    setSaveWarning('');
    setSubmitting(true);

    const bookingCode = `ZVN-${Math.floor(100000 + Math.random() * 900000)}`;
    const serviceCategory: BookingRecord['service_category'] =
      tab === 'jek' ? 'zeevanna_jek' : 'setrika_uap';
    const fullAddressOrRoute =
      tab === 'setrika'
        ? `Kec. ${zoneArea} (${weightKg} kg, ${speed === 'reguler' ? 'Reguler' : 'Kilat'}) — ${cleanAddress}`
        : `${jekMode} — ${cleanAddress}`;

    try {
      const result = await submitZeevannaBooking({
        booking_code: bookingCode,
        customer_name: cleanName,
        whatsapp: cleanPhone,
        address_or_route: fullAddressOrRoute,
        service_category: serviceCategory,
        zone_area: 'Pilot Zona 1 Kab. Pandeglang',
        distance_km: tab === 'jek' ? distanceKm : 0,
        estimated_total: estimatedTotal,
        settlement_type: 'harian',
        status: 'active',
        notes: notes.trim() || undefined,
      });

      onBookingCreated(result.record);
      setLatestReceipt(result.record);
      if (result.warning) {
        setSaveWarning(result.warning);
      }
      setNotes('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async (rec: BookingRecord) => {
    const text = [
      `Halo Zeevanna Digital & Service, berikut ringkasan pesanan saya:`,
      `Kode Booking: ${rec.booking_code}`,
      `Layanan: ${getServiceLabel(rec.service_category)}`,
      `Zona: ${rec.zone_area}`,
      `Lokasi/Rute: ${rec.address_or_route}`,
      rec.distance_km > 0 ? `Jarak: ${rec.distance_km} km` : '',
      `Estimasi: ${formatRupiah(rec.estimated_total)}`,
      `Nama: ${rec.customer_name}`,
      `WhatsApp: ${rec.whatsapp}`,
      `Catatan: ${rec.notes || '-'}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(rec.booking_code);
      window.setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      setCopiedCode(null);
    }
  };


  
  const ambilLokasiGPS = (targetId: "zv-jemput-asal" | "zv-antar-tujuan") => {
    if (!navigator.geolocation) {
      alert("Browser tidak mendukung fitur lokasi.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const koordinat = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
        const input = document.getElementById(targetId) as HTMLInputElement | null;
        if (input) {
          input.value = koordinat;
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.dispatchEvent(new Event("change", { bubbles: true }));
        }
        const iframeEl = document.getElementById("zv-gmap-frame") as HTMLIFrameElement | null;
        if (iframeEl) {
          iframeEl.src = `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;
        }
      },
      () => alert("Izin lokasi ditolak atau gagal. Silakan ketik alamat manual.")
    );
  };


  const geocodeAlamat = async (alamat: string, targetId: "zv-jemput-asal" | "zv-antar-tujuan") => {
    if (!alamat.trim()) return;
    const q = alamat.toLowerCase().includes("pandeglang") ? alamat : `${alamat}, Pandeglang`;
    try {
      // Coba Photon dulu
      const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=1`);
      const data = await res.json();
      let coords = data?.features?.[0]?.geometry?.coordinates;
      // Fallback ke Nominatim jika Photon kosong
      if (!coords) {
        const res2 = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`, { headers: { Accept: "application/json" } });
        const rows = await res2.json();
        if (Array.isArray(rows) && rows[0]?.lat && rows[0]?.lon) {
          coords = [Number(rows[0].lon), Number(rows[0].lat)];
        }
      }
      if (coords) {
        const [lon, lat] = coords;
        const koordinat = `${Number(lat).toFixed(6)}, ${Number(lon).toFixed(6)}`;
        const input = document.getElementById(targetId) as HTMLInputElement | null;
        if (input) {
          input.value = koordinat;
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
        const iframeEl = document.getElementById("zv-gmap-frame") as HTMLIFrameElement | null;
        if (iframeEl) {
          iframeEl.src = `https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`;
        }
        const status = document.getElementById("zv-geo-status");
        if (status) status.textContent = `Koordinat ditemukan: ${koordinat}`;
      } else {
        const status = document.getElementById("zv-geo-status");
        if (status) status.textContent = `Lokasi "${alamat}" tidak ditemukan. Coba nama kecamatan/desa.`;
      }
    } catch {
      const status = document.getElementById("zv-geo-status");
      if (status) status.textContent = "Pencarian koordinat gagal.";
    }
  };

  const cariTujuan = async () => {
    const input = document.getElementById("zv-antar-tujuan") as HTMLInputElement | null;
    const alamat = (input?.value || "").trim();
    if (!alamat) return;
    const q = alamat.toLowerCase().includes("pandeglang") ? alamat : `${alamat}, Pandeglang`;
    let coords: [number, number] | null = null;
    try {
      const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=1`);
      const data = await res.json();
      const c = data?.features?.[0]?.geometry?.coordinates;
      if (c) coords = [c[0], c[1]];
    } catch {}
    if (!coords) {
      try {
        const res2 = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`, { headers: { Accept: "application/json" } });
        const rows = await res2.json();
        if (Array.isArray(rows) && rows[0]?.lat && rows[0]?.lon) {
          coords = [Number(rows[0].lon), Number(rows[0].lat)];
        }
      } catch {}
    }
    if (coords) {
      const [lon, lat] = coords;
      const koordinat = `${Number(lat).toFixed(6)}, ${Number(lon).toFixed(6)}`;
      if (input) {
        input.value = koordinat;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      const iframeEl = document.getElementById("zv-gmap-frame") as HTMLIFrameElement | null;
      if (iframeEl) {
        iframeEl.src = `https://www.openstreetmap.org/export/embed.html?bbox=${(lon-0.02).toFixed(4)}%2C${(lat-0.02).toFixed(4)}%2C${(lon+0.02).toFixed(4)}%2C${(lat+0.02).toFixed(4)}&layer=mapnik&marker=${lat.toFixed(6)}%2C${lon.toFixed(6)}`;
      }
    } else {
      alert(`Lokasi "${alamat}" tidak ditemukan. Coba nama kecamatan/desa.`);
    }
  };

const updateMapFromInputs = () => {
    const asal = (document.getElementById("zv-jemput-asal") as HTMLInputElement | null)?.value.trim() || "";
    const tujuan = (document.getElementById("zv-antar-tujuan") as HTMLInputElement | null)?.value.trim() || "";
    const iframeEl = document.getElementById("zv-gmap-frame") as HTMLIFrameElement | null;
    if (!iframeEl) return;
    const lokasi = tujuan || asal || "Kabupaten Pandeglang, Banten";
    const query = encodeURIComponent(lokasi.includes("Pandeglang") ? lokasi : `${lokasi}, Pandeglang`);
    iframeEl.src = `https://maps.google.com/maps?q=${query}&z=13&output=embed`;
  };

  return (
    <div className="py-12 lg:py-16 bg-[#1c050d]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#f48fb1] mb-2">
            Halaman Pelanggan · Kalkulator &amp; Pemesanan
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f8ecec]">
            Estimasi Tarif &amp; Kode Booking
          </h1>
          <p className="text-sm sm:text-base text-[#d6b6c0] mt-2 leading-relaxed">
            Hitung tarif berbasis jarak untuk{' '}
            <span className="text-[#f6e7cb] font-medium">Zeevanna Jek</span> (dengan settlement
            harian mitra) atau{' '}
            <span className="text-[#f6e7cb] font-medium">
              Setrika Uap Pilot Zona 1 Kabupaten Pandeglang
            </span>
            .
          </p>
        </div>

        {/* Service Tab */}
        <div
          role="tablist"
          aria-label="Pilih layanan kalkulator"
          className="inline-flex flex-wrap gap-1 p-1 bg-[#2f0916] border border-[#55162b] rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'jek'}
            onClick={() => {
              setTab('jek');
              setLatestReceipt(null);
              setSaveWarning('');
            }}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
              tab === 'jek'
                ? 'bg-[#c2185b] text-[#f8ecec]'
                : 'text-[#d6b6c0] hover:text-[#f8ecec]'
            }`}
          >
            Zeevanna Jek (Berbasis Jarak)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'setrika'}
            onClick={() => {
              setTab('setrika');
              setLatestReceipt(null);
              setSaveWarning('');
            }}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
              tab === 'setrika'
                ? 'bg-[#c2185b] text-[#f8ecec]'
                : 'text-[#d6b6c0] hover:text-[#f8ecec]'
            }`}
          >
            Setrika Uap · Pilot Zona 1 Pandeglang
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Calculator */}
          <div className="lg:col-span-6 bg-[#2f0916] border border-[#55162b] rounded-2xl p-6 sm:p-7 space-y-6">
            {tab === 'jek' ? (
              <>
                <div>
                  <label className="block text-sm font-semibold text-[#f8ecec] mb-2.5">
                    Pilih Jenis Layanan Jek
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'Ojek Penumpang', sub: 'Dasar Rp 6.000' },
                        { id: 'Kirim Paket', sub: 'Dasar Rp 8.000' },
                        { id: 'Titip Beli', sub: 'Dasar Rp 10.000' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setJekMode(item.id)}
                        className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                          jekMode === item.id
                            ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f8ecec]'
                            : 'bg-[#240611] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/50'
                        }`}
                      >
                        <div className="text-sm font-semibold">{item.id}</div>
                        <div className="text-xs text-[#f48fb1] font-mono tabular-nums mt-0.5">
                          {item.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="cust-jek-km" className="text-sm font-semibold text-[#f8ecec]">
                      Perkiraan Jarak Tempuh
                    </label>
                    <span className="font-mono text-sm font-semibold text-[#f6e7cb] tabular-nums">
                      {distanceKm} km
                    </span>
                  </div>
                  <input
                    id="cust-jek-km"
                    type="range"
                    min={1}
                    max={25}
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full accent-[#e11d48] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-[#d6b6c0] font-mono tabular-nums mt-1">
                    <span>1 km</span>
                    <span>12 km</span>
                    <span>25 km</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#240611] border border-[#55162b] text-xs text-[#d6b6c0] leading-relaxed">
                  Tarif Zeevanna Jek dihitung transparan berdasarkan jarak. Seluruh perjalanan
                  dicatat untuk{' '}
                  <span className="text-[#f6e7cb] font-medium">settlement harian</span> operasional
                  mitra.
                </div>
              </>
            ) : (
              <>
                <div>
                  <label
                    htmlFor="zona1-area"
                    className="block text-sm font-semibold text-[#f8ecec] mb-2"
                  >
                    Wilayah Pilot Zona 1 (Kabupaten Pandeglang)
                  </label>
                  <select
                    id="zona1-area"
                    value={zoneArea}
                    onChange={(e) => setZoneArea(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#240611] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
                  >
                    {ZONA_1_PANDEGLANG_AREAS.map((area) => (
                      <option key={area} value={area}>
                        Kec. {area}, Kab. Pandeglang
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#f8ecec] mb-2">
                      Perkiraan Berat Cucian
                    </label>
                    <div className="inline-flex items-center border border-[#55162b] bg-[#240611] rounded-lg">
                      <button
                        type="button"
                        aria-label="Kurangi berat"
                        onClick={() => setWeightKg((v) => Math.max(1, v - 1))}
                        className="w-11 h-11 inline-flex items-center justify-center text-[#f8ecec] hover:bg-[#3b0a1a] rounded-l-lg cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-16 text-center font-mono text-sm font-semibold text-[#f6e7cb] tabular-nums">
                        {weightKg} kg
                      </span>
                      <button
                        type="button"
                        aria-label="Tambah berat"
                        onClick={() => setWeightKg((v) => Math.min(40, v + 1))}
                        className="w-11 h-11 inline-flex items-center justify-center text-[#f8ecec] hover:bg-[#3b0a1a] rounded-r-lg cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="setrika-speed"
                      className="block text-sm font-semibold text-[#f8ecec] mb-2"
                    >
                      Kecepatan Layanan
                    </label>
                    <select
                      id="setrika-speed"
                      value={speed}
                      onChange={(e) => setSpeed(e.target.value as 'reguler' | 'kilat')}
                      className="w-full h-11 px-3 rounded-lg border border-[#55162b] bg-[#240611] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
                    >
                      <option value="reguler">Reguler 24 Jam (Rp 5.000/kg)</option>
                      <option value="kilat">Kilat Prioritas (Rp 8.000/kg)</option>
                    </select>
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={usePickup}
                    onChange={(e) => setUsePickup(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#e11d48] rounded cursor-pointer"
                  />
                  <span className="text-sm text-[#f8ecec]/90">
                    Antar-jemput di area Pilot Zona 1{' '}
                    <span className="text-[#d6b6c0]">
                      (Gratis untuk berat 5 kg ke atas; di bawah 5 kg Rp 4.000)
                    </span>
                  </span>
                </label>
              </>
            )}

            <div className="pt-5 border-t border-[#55162b] space-y-1.5">
              <div className="text-xs text-[#d6b6c0]">{extraNote}</div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-base font-semibold text-[#f8ecec]">Estimasi Total</span>
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#f6e7cb] font-mono tabular-nums">
                  {formatRupiah(estimatedTotal)}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Form or Receipt */}
          <div className="lg:col-span-6 bg-[#240611] border border-[#55162b] rounded-2xl p-6 sm:p-7">
            {!latestReceipt ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#f6e7cb]">
                    Form Pemesanan &amp; Kode Booking
                  </h2>
                  <p className="text-xs sm:text-sm text-[#d6b6c0] mt-0.5">{summaryText}</p>
                </div>

                <div>
                  <label htmlFor="bk-name" className="block text-sm font-medium text-[#f8ecec] mb-1.5">
                    Nama Pemesan
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Ibu Ratna / Mas Bagus"
                    className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                  />
                </div>

                <div>
                  <label htmlFor="bk-wa" className="block text-sm font-medium text-[#f8ecec] mb-1.5">
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    id="bk-wa"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] font-mono text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                  />
                </div>

                <div className="space-y-2.5">
              <div>
                <label className="block text-xs font-medium text-[#f5d0dc] mb-1">Titik Jemput (Asal)</label>
                <input
                  id="zv-jemput-asal"
                  onBlur={(e) => geocodeAlamat(e.target.value, "zv-jemput-asal")}
                  type="text"
                  placeholder="Contoh: Alun-alun Pandeglang / Cadasari"
                  onChange={(e) => {
                    updateMapFromInputs();
                    const tujuanEl = document.getElementById("zv-antar-tujuan") as HTMLInputElement | null;
                    const asal = e.target.value.trim();
                    const tujuan = (tujuanEl?.value || "").trim();
                    const combined = asal && tujuan ? `${asal} → ${tujuan}` : (asal || tujuan);
                    const targetInput = document.querySelector("input[name=\"address_or_route\"]") as HTMLInputElement | null;
                    if (targetInput) {
                      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
                      setter?.call(targetInput, combined);
                      targetInput.dispatchEvent(new Event("input", { bubbles: true }));
                      targetInput.dispatchEvent(new Event("change", { bubbles: true }));
                    }
                  }}
                  className="w-full rounded-lg bg-[#240611] border border-[#5b172f] px-3 py-2 text-xs text-white placeholder:text-[#c79eab]"
                />
                <button
                  type="button"
                  onClick={() => ambilLokasiGPS("zv-jemput-asal")}
                  className="mt-1 text-[11px] px-2 py-1 rounded bg-[#5c162e] hover:bg-[#751d3b] text-[#ffe4ed]"
                >
                  📍 Gunakan Lokasi Saya
                </button>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#f5d0dc] mb-1">Titik Antar (Tujuan)</label>
                <input
                  id="zv-antar-tujuan"
                  onBlur={(e) => geocodeAlamat(e.target.value, "zv-antar-tujuan")}
                  type="text"
                  placeholder="Contoh: Majasari, Pandeglang"
                  onChange={(e) => {
                    updateMapFromInputs();
                    const asalEl = document.getElementById("zv-jemput-asal") as HTMLInputElement | null;
                    const asal = (asalEl?.value || "").trim();
                    const tujuan = e.target.value.trim();
                    const combined = asal && tujuan ? `${asal} → ${tujuan}` : (asal || tujuan);
                    const targetInput = document.querySelector("input[name=\"address_or_route\"]") as HTMLInputElement | null;
                    if (targetInput) {
                      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
                      setter?.call(targetInput, combined);
                      targetInput.dispatchEvent(new Event("input", { bubbles: true }));
                      targetInput.dispatchEvent(new Event("change", { bubbles: true }));
                    }
                  }}
                  className="w-full rounded-lg bg-[#240611] border border-[#5b172f] px-3 py-2 text-xs text-white placeholder:text-[#c79eab]"
                />
                <button
                  type="button"
                  onClick={() => ambilLokasiGPS("zv-antar-tujuan")}
                  className="mt-1 text-[11px] px-2 py-1 rounded bg-[#5c162e] hover:bg-[#751d3b] text-[#ffe4ed]"
                >
                  📍 Gunakan Lokasi Saya
                </button>
                <button
                  type="button"
                  onClick={() => { cariTujuan(); }}
                  className="mt-1 ml-2 text-[11px] px-2 py-1 rounded bg-[#5c162e] hover:bg-[#751d3b] text-[#ffe4ed]"
                >
                  🔎 Cari Koordinat Tujuan
                </button>
              </div>
              <div className="pt-1 space-y-2">
                <div className="text-[11px] text-[#e7b8c8]">
                  Peta Kabupaten Pandeglang (Kaduhejo, Cadasari, Majasari, dll)
                </div>
                <iframe
                  id="zv-gmap-frame"
                  title="Peta Kabupaten Pandeglang"
                  src="https://maps.google.com/maps?q=Kabupaten%20Pandeglang,%20Banten&z=10&output=embed"
                  className="w-full h-52 rounded-lg border border-[#5b172f] bg-[#1a050c]"
                  loading="lazy"
                />
                <div className="flex justify-end text-[11px]">
                  <a
                    id="zv-gmap-link"
                    href="https://www.google.com/maps/place/Kabupaten+Pandeglang,+Banten"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#f5d0dc] underline"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </div>
            </div>

                {error && (
                  <p className="text-xs font-medium text-[#f48fb1]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] disabled:opacity-60 text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  {submitting ? 'Menyimpan Pesanan...' : 'Buat Kode Booking'}
                </button>
              </form>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#f48fb1] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#f6e7cb]">
                      Kode Booking Terbit
                    </h2>
                    <p className="text-sm text-[#d6b6c0]">
                      {latestReceipt.sync_source === 'supabase'
                        ? 'Pesanan tersimpan ke database Zeevanna (zeevanna_bookings).'
                        : 'Pesanan tersimpan aman di perangkat ini.'}
                    </p>
                  </div>
                </div>

                {saveWarning && (
                  <p className="text-xs text-[#f6e7cb] bg-[#2f0916] border border-[#e11d48]/50 rounded-lg px-3.5 py-2.5">
                    {saveWarning}
                  </p>
                )}

                <div className="bg-[#1c050d] border border-[#55162b] rounded-xl p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 pb-2 border-b border-[#55162b]">
                    <span className="text-[#d6b6c0]">Kode Booking</span>
                    <span className="font-mono font-bold text-[#f6e7cb] tabular-nums">
                      {latestReceipt.booking_code}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Layanan</span>
                    <span className="text-[#f8ecec] text-right font-medium">
                      {getServiceLabel(latestReceipt.service_category)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Zona</span>
                    <span className="text-[#f8ecec] text-right">{latestReceipt.zone_area}</span>
                  </div>
                  {latestReceipt.distance_km > 0 && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#d6b6c0]">Jarak</span>
                      <span className="font-mono text-[#f6e7cb] tabular-nums">
                        {latestReceipt.distance_km} km
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Estimasi</span>
                    <span className="font-mono font-semibold text-[#f48fb1] tabular-nums">
                      {formatRupiah(latestReceipt.estimated_total)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Lokasi / Rute</span>
                    <span className="text-[#f8ecec] text-right max-w-[60%]">
                      {latestReceipt.address_or_route}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 pt-2 border-t border-[#55162b] text-xs">
                    <span className="text-[#d6b6c0]">Settlement &amp; Status</span>
                    <span className="font-mono text-[#f6e7cb]">
                      {latestReceipt.settlement_type} · {latestReceipt.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(latestReceipt)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                  >
                    {copiedCode === latestReceipt.booking_code ? (
                      <>
                        <Check className="w-4 h-4" />
                        Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Salin Ringkasan
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLatestReceipt(null);
                      setSaveWarning('');
                    }}
                    className="px-4 py-2.5 rounded-lg border border-[#55162b] bg-[#3b0a1a] text-sm font-medium text-[#f6e7cb] hover:border-[#f48fb1]/60 transition-colors cursor-pointer"
                  >
                    Buat Pesanan Baru
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Riwayat Booking */}
        {bookings.length > 0 && (
          <div className="pt-4">
            <h2 className="font-display text-lg font-bold text-[#f6e7cb] mb-4">
              Riwayat Kode Booking
            </h2>
            <div className="bg-[#2f0916] border border-[#55162b] rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#3b0a1a] border-b border-[#55162b] text-xs font-semibold text-[#f6e7cb]">
                    <th className="py-3 px-5">Kode</th>
                    <th className="py-3 px-4">Layanan &amp; Rute</th>
                    <th className="py-3 px-4">Pemesan</th>
                    <th className="py-3 px-4 text-right">Estimasi</th>
                    <th className="py-3 px-4 whitespace-nowrap">Penyimpanan</th>
                    <th className="py-3 px-5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#55162b]/70">
                  {bookings.map((bk) => (
                    <tr key={bk.booking_code} className="hover:bg-[#3b0a1a]/50">
                      <td className="py-3.5 px-5 font-mono font-semibold text-[#f6e7cb] whitespace-nowrap tabular-nums">
                        {bk.booking_code}
                      </td>
                      <td className="py-3.5 px-4 text-[#f8ecec]">
                        <div className="font-medium">
                          {getServiceLabel(bk.service_category)}
                          {bk.distance_km > 0 ? ` · ${bk.distance_km} km` : ''}
                        </div>
                        <div className="text-xs text-[#d6b6c0] mt-0.5 max-w-md">
                          {bk.address_or_route}
                        </div>
                        <div className="text-xs text-[#a8828e] flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          <span>{formatBookingTimestamp(bk.created_at)}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[#d6b6c0] whitespace-nowrap">
                        {bk.customer_name}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold text-[#f48fb1] whitespace-nowrap tabular-nums">
                        {formatRupiah(bk.estimated_total)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#d6b6c0] whitespace-nowrap">
                        {bk.sync_source === 'supabase' ? 'Supabase' : 'Lokal'}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => handleCopy(bk)}
                          className="text-xs font-semibold text-[#f48fb1] hover:text-[#f8ecec] whitespace-nowrap cursor-pointer"
                        >
                          {copiedCode === bk.booking_code ? 'Disalin' : 'Salin'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
