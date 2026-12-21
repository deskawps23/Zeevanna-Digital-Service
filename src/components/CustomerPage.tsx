import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Minus,
  Plus,
  Clock,
  Loader2,
  MapPin,
  LocateFixed,
  ArrowUpRight,
} from 'lucide-react';
import {
  ZONA_1_PANDEGLANG_AREAS,
  formatRupiah,
} from '../data/zeevannaData';
import { submitZeevannaBooking } from '../lib/supabaseClient';
import type { BookingRecord, CustomerServiceTab } from '../types/zeevanna';

const WEIGHT_PRESETS = [3, 5, 7, 10] as const;

const ACTIVE_ORDER_TABS: {
  id: CustomerServiceTab;
  label: string;
  shortNote: string;
  dbCategory: BookingRecord['service_category'];
}[] = [
  { id: 'jek', label: 'Vanna Jek (Ojol)', shortNote: 'Aktif · Seluruh Pandeglang', dbCategory: 'zeevanna_jek' },
  { id: 'setrika', label: 'Zee Trika (Setrika)', shortNote: 'Aktif · Pilot Zona 1', dbCategory: 'setrika_uap' },
  { id: 'pijat', label: 'Jasa Pijat / Massage', shortNote: 'Aktif', dbCategory: 'setrika_uap' },
  { id: 'birapi', label: 'Bi RApi (Housekeeping)', shortNote: 'Aktif', dbCategory: 'setrika_uap' },
  { id: 'belanja', label: 'Lari Sambil Belanja', shortNote: 'Aktif', dbCategory: 'zeevanna_jek' },
  { id: 'gasha', label: 'Gasha Nitip', shortNote: 'Aktif', dbCategory: 'zeevanna_jek' },
  { id: 'iampay', label: 'Iam Pay', shortNote: 'Aktif', dbCategory: 'setrika_uap' },
];

interface CustomerPageProps {
  bookings: BookingRecord[];
  initialTab?: CustomerServiceTab;
  onBookingCreated: (record: BookingRecord) => void;
  onOpenBeLaundryPreview?: () => void;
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

function getServiceLabel(rec: BookingRecord): string {
  const prefix = rec.address_or_route.split('—')[0]?.trim();
  if (prefix) return prefix;
  return rec.service_category === 'zeevanna_jek'
    ? 'Vanna Jek (Ojol)'
    : 'Zee Trika (Setrika)';
}

export function CustomerPage({
  bookings,
  initialTab = 'jek',
  onBookingCreated,
  onOpenBeLaundryPreview,
}: CustomerPageProps) {
  const [tab, setTab] = useState<CustomerServiceTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // Vanna Jek / Belanja / Gasha distance state
  const [jekMode, setJekMode] = useState<'Ojek Penumpang' | 'Kirim Paket' | 'Titip Beli'>(
    'Ojek Penumpang'
  );
  const [distanceKm, setDistanceKm] = useState<number>(4);

  // Zee Trika (Setrika) state
  const [zoneArea, setZoneArea] = useState<string>(ZONA_1_PANDEGLANG_AREAS[0]);
  const [weightKg, setWeightKg] = useState<number>(5);
  const [speed, setSpeed] = useState<'reguler' | 'kilat'>('reguler');
  const [usePickup, setUsePickup] = useState<boolean>(true);

  // Jasa Pijat / Massage state
  const [massageType, setMassageType] = useState<'Relaksasi' | 'Tradisional' | 'Refleksi'>(
    'Relaksasi'
  );
  const [massageMinutes, setMassageMinutes] = useState<60 | 90 | 120>(60);

  // Bi RApi (Housekeeping) state
  const [houseArea, setHouseArea] = useState<'Rumah' | 'Kos / Kamar' | 'Ruang Usaha'>('Rumah');
  const [houseHours, setHouseHours] = useState<2 | 3 | 4>(2);

  // Iam Pay state
  const [payType, setPayType] = useState<
    'Token Listrik PLN' | 'Tagihan PDAM' | 'Pulsa & Paket Data' | 'Tagihan Lainnya'
  >('Token Listrik PLN');
  const [payNominal, setPayNominal] = useState<number>(50000);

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

  // Geolocation state
  const [locating, setLocating] = useState(false);
  const [locationNotice, setLocationNotice] = useState<{
    type: 'ok' | 'fallback';
    text: string;
  } | null>(null);

  const safeDistanceKm = Number.isFinite(distanceKm) ? Math.max(1, Math.min(25, distanceKm)) : 1;
  const safeWeightKg = Number.isFinite(weightKg) ? Math.max(1, Math.min(100, weightKg)) : 1;
  const safePayNominal = Number.isFinite(payNominal) ? Math.max(10000, payNominal) : 10000;

  // Real-time transparent breakdown per active service
  const isDistanceService = tab === 'jek' || tab === 'belanja' || tab === 'gasha';
  const baseFareDistance =
    tab === 'belanja'
      ? 10000
      : tab === 'gasha'
        ? 8000
        : jekMode === 'Ojek Penumpang'
          ? 6000
          : jekMode === 'Kirim Paket'
            ? 8000
            : 10000;
  const extraKm = Math.max(0, safeDistanceKm - 3);
  const extraDistanceFee = extraKm * 2500;

  const ratePerKg = speed === 'reguler' ? 5000 : 8000;
  const weightSubtotal = Math.round(ratePerKg * safeWeightKg);
  const basePickupFee = usePickup && safeWeightKg < 5 ? 4000 : 0;

  const massageBase =
    massageType === 'Refleksi' ? 60000 : massageType === 'Relaksasi' ? 75000 : 80000;
  const massageExtra = massageMinutes === 60 ? 0 : massageMinutes === 90 ? 35000 : 65000;

  const houseBasePerHour = houseArea === 'Kos / Kamar' ? 30000 : houseArea === 'Rumah' ? 35000 : 45000;
  const houseTotal = houseBasePerHour * houseHours;

  const payAdminFee = 2500;
  const payTotal = safePayNominal + payAdminFee;

  let estimatedTotal = 0;
  let summaryPrefix = '';
  let summaryText = '';

  if (isDistanceService) {
    estimatedTotal = baseFareDistance + extraDistanceFee;
    summaryPrefix =
      tab === 'belanja'
        ? `Lari Sambil Belanja (${safeDistanceKm} km)`
        : tab === 'gasha'
          ? `Gasha Nitip (${safeDistanceKm} km)`
          : `Vanna Jek — ${jekMode} (${safeDistanceKm} km)`;
    summaryText = summaryPrefix;
  } else if (tab === 'setrika') {
    estimatedTotal = weightSubtotal + basePickupFee;
    summaryPrefix = `Zee Trika (Setrika) · Kec. ${zoneArea} · ${safeWeightKg} kg · ${
      speed === 'reguler' ? 'Reguler' : 'Kilat'
    }`;
    summaryText = summaryPrefix;
  } else if (tab === 'pijat') {
    estimatedTotal = massageBase + massageExtra;
    summaryPrefix = `Jasa Pijat / Massage — ${massageType} (${massageMinutes} menit)`;
    summaryText = summaryPrefix;
  } else if (tab === 'birapi') {
    estimatedTotal = houseTotal;
    summaryPrefix = `Bi RApi (Housekeeping) — ${houseArea} (${houseHours} jam)`;
    summaryText = summaryPrefix;
  } else {
    estimatedTotal = payTotal;
    summaryPrefix = `Iam Pay — ${payType} (${formatRupiah(safePayNominal)})`;
    summaryText = summaryPrefix;
  }

  const activeTabMeta =
    ACTIVE_ORDER_TABS.find((t) => t.id === tab) ?? ACTIVE_ORDER_TABS[0];

  const handleUseMyLocation = () => {
    if (locating) return;
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationNotice({
        type: 'fallback',
        text: 'Perangkat/browser belum mendukung GPS otomatis. Silakan ketik alamat penjemputan secara manual.',
      });
      return;
    }

    setLocating(true);
    setLocationNotice(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(5);
        const lng = position.coords.longitude.toFixed(5);
        const gpsText = `Koordinat GPS: ${lat}, ${lng}`;
        setAddress((prev) => {
          const trimmed = prev.trim();
          if (!trimmed) return gpsText;
          if (/Koordinat GPS:\s*-?\d+\.\d+,\s*-?\d+\.\d+/i.test(trimmed)) {
            return trimmed.replace(/Koordinat GPS:\s*-?\d+\.\d+,\s*-?\d+\.\d+/i, gpsText);
          }
          return `${trimmed} (${gpsText})`;
        });
        setLocationNotice({
          type: 'ok',
          text: `Lokasi otomatis terdeteksi (${lat}, ${lng}). Anda dapat menambahkan patokan rumah/tujuan jika perlu.`,
        });
        setLocating(false);
      },
      (geoErr) => {
        const reason =
          geoErr.code === geoErr.PERMISSION_DENIED
            ? 'Izin lokasi ditolak.'
            : geoErr.code === geoErr.TIMEOUT
              ? 'Waktu deteksi GPS habis.'
              : 'Sinyal lokasi tidak tersedia.';
        setLocationNotice({
          type: 'fallback',
          text: `${reason} Silakan isi alamat penjemputan atau rute tujuan secara manual.`,
        });
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  };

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
      setError(
        tab === 'iampay'
          ? 'Masukkan nomor meter/ID pelanggan atau alamat konfirmasi Anda.'
          : 'Lengkapi alamat penjemputan atau gunakan tombol Gunakan Lokasi Saya.'
      );
      return;
    }

    setError('');
    setSaveWarning('');
    setSubmitting(true);

    const bookingCode = `ZVN-${Math.floor(100000 + Math.random() * 900000)}`;
    const fullAddressOrRoute = `${summaryPrefix} — ${cleanAddress}`;

    try {
      const result = await submitZeevannaBooking({
        booking_code: bookingCode,
        customer_name: cleanName,
        whatsapp: cleanPhone,
        address_or_route: fullAddressOrRoute,
        service_category: activeTabMeta.dbCategory,
        zone_area: 'Pilot Zona 1 Kab. Pandeglang',
        distance_km: isDistanceService ? safeDistanceKm : 0,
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
      `Layanan: ${getServiceLabel(rec)}`,
      `Zona: ${rec.zone_area} (Operasional 06.00 – 22.00)`,
      `Detail/Lokasi: ${rec.address_or_route}`,
      rec.distance_km > 0 ? `Jarak: ${rec.distance_km} km` : '',
      `Estimasi Total: ${formatRupiah(rec.estimated_total)}`,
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

  return (
    <div className="py-12 lg:py-16 bg-[#1c050d]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header + Status Zona */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#f48fb1] mb-2">
              Halaman Pelanggan · Pemesanan Layanan Aktif
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f8ecec]">
              Estimasi Tarif &amp; Kode Booking
            </h1>
            <p className="text-sm sm:text-base text-[#d6b6c0] mt-2 leading-relaxed">
              Seluruh 7 layanan pemesanan di bawah berstatus{' '}
              <strong className="text-[#f6e7cb]">Aktif</strong> (bersama{' '}
              <strong className="text-[#f6e7cb]">Lainufa Radio</strong> di Ruang Santai). Pilih
              layanan Anda dan dapatkan estimasi total serta kode booking instan.
            </p>
          </div>

          <div className="rounded-xl border border-[#55162b] bg-[#2f0916] px-4 py-3 text-xs flex items-start gap-2.5 shrink-0">
            <MapPin className="w-4 h-4 text-[#f48fb1] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="font-semibold text-[#f6e7cb]">
                Pilot Zona 1 Kab. Pandeglang
              </div>
              <div className="text-[#d6b6c0] font-mono tabular-nums mt-0.5">
                Operasional 06.00 – 22.00 WIB
              </div>
            </div>
          </div>
        </div>

        {/* Service Selector Tabs (7 layanan aktif siap pesan) */}
        <div
          role="tablist"
          aria-label="Pilih layanan aktif"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2"
        >
          {ACTIVE_ORDER_TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTab(item.id);
                  setLatestReceipt(null);
                  setSaveWarning('');
                }}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                    : 'bg-[#2f0916] border-[#55162b] text-[#f8ecec] hover:border-[#f48fb1]/60'
                }`}
              >
                <div className="text-xs font-bold leading-snug">{item.label}</div>
                <div
                  className={`text-[10px] mt-0.5 ${
                    active ? 'text-[#f8ecec]/90' : 'text-[#f48fb1]'
                  }`}
                >
                  {item.shortNote}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Calculator */}
          <div className="lg:col-span-6 bg-[#2f0916] border border-[#55162b] rounded-2xl p-6 sm:p-7 space-y-6">
            {isDistanceService && (
              <>
                {tab === 'jek' && (
                  <div>
                    <label className="block text-sm font-semibold text-[#f8ecec] mb-2.5">
                      Pilih Jenis Layanan Vanna Jek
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
                )}

                <div>
                  <div className="flex items-center justify-between gap-4 mb-2.5">
                    <label htmlFor="cust-jek-km" className="text-sm font-semibold text-[#f8ecec]">
                      Jarak Tempuh (km)
                    </label>
                    <div className="inline-flex items-center gap-1.5">
                      <input
                        id="cust-jek-km-num"
                        type="number"
                        min={1}
                        max={25}
                        step={1}
                        value={safeDistanceKm}
                        onChange={(e) => setDistanceKm(Number(e.target.value) || 1)}
                        aria-label="Masukkan jarak dalam kilometer"
                        className="w-16 h-9 px-2 text-center rounded-lg border border-[#55162b] bg-[#240611] font-mono text-sm font-semibold text-[#f6e7cb] tabular-nums focus:outline-2 focus:outline-[#f48fb1]"
                      />
                      <span className="text-xs font-mono text-[#d6b6c0]">km</span>
                    </div>
                  </div>
                  <input
                    id="cust-jek-km"
                    type="range"
                    min={1}
                    max={25}
                    value={safeDistanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full accent-[#e11d48] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-[#d6b6c0] font-mono tabular-nums mt-1">
                    <span>1 km</span>
                    <span>12 km</span>
                    <span>25 km</span>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#55162b] space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Tarif dasar (1–3 km)</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(baseFareDistance)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">
                      Biaya jarak tambahan ({extraKm} km × Rp 2.500)
                    </span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(extraDistanceFee)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#55162b]/80">
                    <span className="text-base font-semibold text-[#f8ecec]">Estimasi Total</span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#f6e7cb] font-mono tabular-nums">
                      {formatRupiah(estimatedTotal)}
                    </span>
                  </div>
                  {tab !== 'jek' && (
                    <p className="text-xs text-[#d6b6c0] pt-1">
                      Belum termasuk harga barang belanjaan/titipan di lokasi.
                    </p>
                  )}
                </div>
              </>
            )}

            {tab === 'setrika' && (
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

                <div>
                  <label className="block text-sm font-semibold text-[#f8ecec] mb-2.5">
                    Preset Berat Paket
                  </label>
                  <div className="grid grid-cols-4 gap-2.5">
                    {WEIGHT_PRESETS.map((preset) => {
                      const active = safeWeightKg === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setWeightKg(preset)}
                          className={`py-2.5 px-2 rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                              : 'bg-[#240611] border-[#55162b] text-[#f6e7cb] hover:border-[#f48fb1]/60'
                          }`}
                        >
                          {preset} kg
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="weight-input-kg"
                      className="block text-sm font-semibold text-[#f8ecec] mb-2"
                    >
                      Input Berat (kg)
                    </label>
                    <div className="inline-flex items-center border border-[#55162b] bg-[#240611] rounded-lg w-full">
                      <button
                        type="button"
                        aria-label="Kurangi berat"
                        onClick={() => setWeightKg((v) => Math.max(1, v - 1))}
                        className="w-11 h-11 inline-flex items-center justify-center text-[#f8ecec] hover:bg-[#3b0a1a] rounded-l-lg cursor-pointer shrink-0"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        id="weight-input-kg"
                        type="number"
                        min={1}
                        max={100}
                        step={0.5}
                        value={safeWeightKg}
                        onChange={(e) => setWeightKg(Number(e.target.value) || 1)}
                        className="flex-1 min-w-0 h-11 text-center bg-transparent font-mono text-sm font-semibold text-[#f6e7cb] tabular-nums focus:outline-none"
                      />
                      <span className="pr-1 text-xs font-mono text-[#d6b6c0] shrink-0">kg</span>
                      <button
                        type="button"
                        aria-label="Tambah berat"
                        onClick={() => setWeightKg((v) => Math.min(100, v + 1))}
                        className="w-11 h-11 inline-flex items-center justify-center text-[#f8ecec] hover:bg-[#3b0a1a] rounded-r-lg cursor-pointer shrink-0"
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
                    <span className="text-[#d6b6c0]">(Gratis ≥ 5 kg; &lt; 5 kg Rp 4.000)</span>
                  </span>
                </label>

                <div className="pt-5 border-t border-[#55162b] space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Biaya per kg</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(ratePerKg)} / kg
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">
                      Subtotal berat ({safeWeightKg} kg × {formatRupiah(ratePerKg)})
                    </span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(weightSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Tarif dasar antar-jemput Zona 1</span>
                    <span className="font-mono text-[#f48fb1] tabular-nums">
                      {basePickupFee === 0 ? 'Gratis (Rp 0)' : formatRupiah(basePickupFee)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#55162b]/80">
                    <span className="text-base font-semibold text-[#f8ecec]">Estimasi Total</span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#f6e7cb] font-mono tabular-nums">
                      {formatRupiah(estimatedTotal)}
                    </span>
                  </div>
                </div>
              </>
            )}

            {tab === 'pijat' && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-[#f8ecec] mb-2.5">
                    Pilih Jenis Jasa Pijat / Massage
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'Relaksasi', sub: 'Dasar Rp 75.000' },
                        { id: 'Tradisional', sub: 'Dasar Rp 80.000' },
                        { id: 'Refleksi', sub: 'Dasar Rp 60.000' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMassageType(item.id)}
                        className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                          massageType === item.id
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
                  <label className="block text-sm font-semibold text-[#f8ecec] mb-2.5">
                    Pilih Durasi Sesi
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {([60, 90, 120] as const).map((min) => (
                      <button
                        key={min}
                        type="button"
                        onClick={() => setMassageMinutes(min)}
                        className={`py-2.5 rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                          massageMinutes === min
                            ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                            : 'bg-[#240611] border-[#55162b] text-[#f6e7cb] hover:border-[#f48fb1]/60'
                        }`}
                      >
                        {min} Menit
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#55162b] space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Tarif dasar 60 menit ({massageType})</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(massageBase)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Tambahan durasi</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(massageExtra)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#55162b]/80">
                    <span className="text-base font-semibold text-[#f8ecec]">Estimasi Total</span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#f6e7cb] font-mono tabular-nums">
                      {formatRupiah(estimatedTotal)}
                    </span>
                  </div>
                </div>
              </>
            )}

            {tab === 'birapi' && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-[#f8ecec] mb-2.5">
                    Jenis Ruang Housekeeping
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'Kos / Kamar', sub: 'Rp 30.000/jam' },
                        { id: 'Rumah', sub: 'Rp 35.000/jam' },
                        { id: 'Ruang Usaha', sub: 'Rp 45.000/jam' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setHouseArea(item.id)}
                        className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                          houseArea === item.id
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
                  <label className="block text-sm font-semibold text-[#f8ecec] mb-2.5">
                    Durasi Pengerjaan
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {([2, 3, 4] as const).map((hr) => (
                      <button
                        key={hr}
                        type="button"
                        onClick={() => setHouseHours(hr)}
                        className={`py-2.5 rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                          houseHours === hr
                            ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                            : 'bg-[#240611] border-[#55162b] text-[#f6e7cb] hover:border-[#f48fb1]/60'
                        }`}
                      >
                        {hr} Jam
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#55162b] space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Tarif per jam ({houseArea})</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(houseBasePerHour)} / jam
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#55162b]/80">
                    <span className="text-base font-semibold text-[#f8ecec]">Estimasi Total</span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#f6e7cb] font-mono tabular-nums">
                      {formatRupiah(estimatedTotal)}
                    </span>
                  </div>
                </div>
              </>
            )}

            {tab === 'iampay' && (
              <>
                <div>
                  <label htmlFor="pay-type" className="block text-sm font-semibold text-[#f8ecec] mb-2">
                    Jenis Pembayaran Iam Pay
                  </label>
                  <select
                    id="pay-type"
                    value={payType}
                    onChange={(e) => setPayType(e.target.value as typeof payType)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#240611] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
                  >
                    <option value="Token Listrik PLN">Token Listrik PLN</option>
                    <option value="Tagihan PDAM">Tagihan PDAM</option>
                    <option value="Pulsa & Paket Data">Pulsa &amp; Paket Data</option>
                    <option value="Tagihan Lainnya">Tagihan Lainnya</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="pay-nominal" className="block text-sm font-semibold text-[#f8ecec] mb-2">
                    Perkiraan Nominal Transaksi (Rp)
                  </label>
                  <div className="grid grid-cols-4 gap-2 mb-2.5">
                    {[20000, 50000, 100000, 200000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setPayNominal(val)}
                        className={`py-2 rounded-lg border font-mono text-xs font-semibold tabular-nums cursor-pointer ${
                          safePayNominal === val
                            ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                            : 'bg-[#240611] border-[#55162b] text-[#f6e7cb]'
                        }`}
                      >
                        {val / 1000}rb
                      </button>
                    ))}
                  </div>
                  <input
                    id="pay-nominal"
                    type="number"
                    min={10000}
                    step={5000}
                    value={safePayNominal}
                    onChange={(e) => setPayNominal(Number(e.target.value) || 10000)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#240611] font-mono text-sm text-[#f6e7cb] tabular-nums focus:outline-2 focus:outline-[#f48fb1]"
                  />
                </div>

                <div className="pt-5 border-t border-[#55162b] space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Nominal transaksi</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(safePayNominal)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Biaya layanan standar</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(payAdminFee)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#55162b]/80">
                    <span className="text-base font-semibold text-[#f8ecec]">Estimasi Total</span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#f6e7cb] font-mono tabular-nums">
                      {formatRupiah(estimatedTotal)}
                    </span>
                  </div>
                </div>
              </>
            )}

            {/* Info khusus Jasa Laundry (Be Laundry) yang masih Tahap Persiapan */}
            {onOpenBeLaundryPreview && (
              <div className="pt-4 border-t border-[#55162b]/70 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-[#d6b6c0]">
                  Mencari <strong className="text-[#f6e7cb]">Jasa Laundry (Be Laundry)</strong>? Saat
                  ini dalam tahap persiapan.
                </span>
                <button
                  type="button"
                  onClick={onOpenBeLaundryPreview}
                  className="inline-flex items-center gap-1 font-semibold text-[#f48fb1] hover:text-[#f8ecec] whitespace-nowrap cursor-pointer"
                >
                  Tandai Minat
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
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

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <label htmlFor="bk-addr" className="block text-sm font-medium text-[#f8ecec]">
                      {tab === 'iampay'
                        ? 'ID Pelanggan / Nomor Tujuan'
                        : isDistanceService
                          ? 'Titik Jemput & Tujuan'
                          : 'Alamat Lengkap Layanan'}
                    </label>
                    {tab !== 'iampay' && (
                      <button
                        type="button"
                        onClick={handleUseMyLocation}
                        disabled={locating}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] hover:border-[#f48fb1]/60 text-xs font-semibold text-[#f48fb1] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                      >
                        {locating ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        {locating ? 'Mencari Lokasi...' : 'Gunakan Lokasi Saya'}
                      </button>
                    )}
                  </div>
                  <textarea
                    id="bk-addr"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={
                      tab === 'iampay'
                        ? 'Contoh: No. Meter PLN 1423xxxx / No. HP 08xxxx'
                        : isDistanceService
                          ? 'Contoh: Alun-alun Pandeglang → Majasari'
                          : 'Nama jalan, RT/RW, patokan rumah'
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                  />
                  {locationNotice && tab !== 'iampay' && (
                    <p
                      role="status"
                      className={`text-xs mt-1.5 leading-relaxed ${
                        locationNotice.type === 'ok' ? 'text-[#f48fb1]' : 'text-[#f6e7cb]'
                      }`}
                    >
                      {locationNotice.text}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="bk-notes" className="block text-sm font-medium text-[#f8ecec] mb-1.5">
                    Catatan <span className="text-[#a8828e] font-normal">(Opsional)</span>
                  </label>
                  <input
                    id="bk-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      tab === 'belanja'
                        ? 'Daftar barang yang dibeli'
                        : tab === 'pijat'
                          ? 'Preferensi jam kedatangan / fokus bagian tubuh'
                          : 'Contoh: Hanger terpisah atau jadwal sore'
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                  />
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
                      {getServiceLabel(latestReceipt)}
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
                    <span className="text-[#d6b6c0]">Estimasi Total</span>
                    <span className="font-mono font-semibold text-[#f48fb1] tabular-nums">
                      {formatRupiah(latestReceipt.estimated_total)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Detail / Lokasi</span>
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
                        <div className="font-medium">{getServiceLabel(bk)}</div>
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
