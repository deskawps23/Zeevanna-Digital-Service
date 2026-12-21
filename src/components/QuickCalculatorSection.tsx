import { createBookingCode, recordBookingEntry } from "../integration/zeevannaSpreadsheetBridge";
import { useState } from 'react';
import {
  LocateFixed,
  Loader2,
  Minus,
  Plus,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import { formatRupiah } from '../data/zeevannaData';
import type { CustomerServiceTab, SavedLocation } from '../types/zeevanna';

const WEIGHT_PRESETS = [3, 5, 7, 10] as const;

interface QuickCalculatorSectionProps {
  savedLocation: SavedLocation | null;
  onSaveLocation: (loc: SavedLocation) => void;
  onContinueToOrder: (tab: CustomerServiceTab) => void;
}

export function QuickCalculatorSection({
  savedLocation,
  onSaveLocation,
  onContinueToOrder,
}: QuickCalculatorSectionProps) {
  const [mode, setMode] = useState<'setrika' | 'jek'>('setrika');
  const [weightKg, setWeightKg] = useState<number>(5);
  const [speed, setSpeed] = useState<'reguler' | 'kilat'>('reguler');
  const [distanceKm, setDistanceKm] = useState<number>(4);
  const [manualAddress, setManualAddress] = useState<string>(savedLocation?.label ?? '');
  const [locating, setLocating] = useState(false);
  const [locationMsg, setLocationMsg] = useState<{
    type: 'ok' | 'fallback';
    text: string;
  } | null>(null);

  const safeWeightKg = Number.isFinite(weightKg) ? Math.max(1, Math.min(100, weightKg)) : 1;
  const safeDistanceKm = Number.isFinite(distanceKm) ? Math.max(1, Math.min(25, distanceKm)) : 1;

  // Transparent Setrika breakdown
  const ratePerKg = speed === 'reguler' ? 5000 : 8000;
  const weightSubtotal = Math.round(ratePerKg * safeWeightKg);
  const pickupFee = safeWeightKg < 5 ? 4000 : 0;
  const setrikaTotal = weightSubtotal + pickupFee;

  // Transparent Vanna Jek breakdown
  const jekBaseFare = 6000;
  const extraKm = Math.max(0, safeDistanceKm - 3);
  const extraFee = extraKm * 2500;
  const jekTotal = jekBaseFare + extraFee;

  const estimatedTotal = mode === 'setrika' ? setrikaTotal : jekTotal;

  const handleUseMyLocation = () => {
    if (locating) return;
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationMsg({
        type: 'fallback',
        text: 'Browser belum mendukung GPS otomatis. Silakan ketik alamat penjemputan manual di bawah.',
      });
      return;
    }
    setLocating(true);
    setLocationMsg(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        const label = `Koordinat GPS: ${lat}, ${lng}`;
        setManualAddress(label);
        onSaveLocation({
          label,
          lat,
          lng,
          source: 'gps',
          updatedAt: new Date().toISOString(),
        });
        setLocationMsg({
          type: 'ok',
          text: `Lokasi otomatis terdeteksi (${lat}, ${lng}) dan tersimpan di Profil Anda.`,
        });
        setLocating(false);
      },
      (err) => {
        const reason =
          err.code === err.PERMISSION_DENIED
            ? 'Izin lokasi ditolak.'
            : err.code === err.TIMEOUT
              ? 'Waktu pencarian GPS habis.'
              : 'Sinyal GPS belum tersedia.';
        setLocationMsg({
          type: 'fallback',
          text: `${reason} Gunakan kolom alamat manual di bawah sebagai cadangan.`,
        });
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  };

  const handleSaveManual = () => {
    const clean = manualAddress.trim();
    if (clean.length < 4) return;
    onSaveLocation({
      label: clean,
      source: 'manual',
      updatedAt: new Date().toISOString(),
    });
    setLocationMsg({
      type: 'ok',
      text: 'Alamat manual tersimpan untuk mempercepat pemesanan berikutnya.',
    });
  };

  return (
    <section
      aria-label="Kalkulator tarif transparan dan lokasi otomatis"
      className="py-12 lg:py-16 bg-[#1c050d] border-b border-[#55162b]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#55162b] bg-[#240611] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#f48fb1] mb-1.5">
                Estimasi Instan · Transparan Sejak Awal
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f8ecec]">
                Kalkulator Berat (kg) &amp; Jarak (km)
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Pilih mode kalkulator cepat"
              className="inline-flex gap-1 p-1 rounded-lg border border-[#55162b] bg-[#1c050d] self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'setrika'}
                onClick={() => setMode('setrika')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'setrika'
                    ? 'bg-[#c2185b] text-[#f8ecec]'
                    : 'text-[#d6b6c0] hover:text-[#f8ecec]'
                }`}
              >
                Zee Trika (kg)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'jek'}
                onClick={() => setMode('jek')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'jek'
                    ? 'bg-[#c2185b] text-[#f8ecec]'
                    : 'text-[#d6b6c0] hover:text-[#f8ecec]'
                }`}
              >
                Vanna Jek (km)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-7 rounded-2xl border border-[#55162b] bg-[#2f0916] p-5 sm:p-6 space-y-5">
              {mode === 'setrika' ? (
                <>
                  <div>
                    <span className="block text-sm font-semibold text-[#f8ecec] mb-2.5">
                      Preset Berat Paket Zee Trika
                    </span>
                    <div className="grid grid-cols-4 gap-2.5">
                      {WEIGHT_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setWeightKg(preset)}
                          className={`py-2.5 rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                            safeWeightKg === preset
                              ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                              : 'bg-[#1c050d] border-[#55162b] text-[#f6e7cb] hover:border-[#f48fb1]/60'
                          }`}
                        >
                          {preset} kg
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-weight-kg"
                        className="block text-xs font-semibold text-[#d6b6c0] mb-1.5"
                      >
                        Berat Khusus (kg)
                      </label>
                      <div className="inline-flex items-center border border-[#55162b] bg-[#1c050d] rounded-lg w-full">
                        <button
                          type="button"
                          aria-label="Kurangi berat"
                          onClick={() => setWeightKg((v) => Math.max(1, v - 1))}
                          className="w-10 h-10 inline-flex items-center justify-center text-[#f8ecec] hover:bg-[#3b0a1a] rounded-l-lg cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <input
                          id="home-weight-kg"
                          type="number"
                          min={1}
                          max={100}
                          step={0.5}
                          value={safeWeightKg}
                          onChange={(e) => setWeightKg(Number(e.target.value) || 1)}
                          className="flex-1 min-w-0 h-10 text-center bg-transparent font-mono text-sm font-semibold text-[#f6e7cb] tabular-nums focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label="Tambah berat"
                          onClick={() => setWeightKg((v) => Math.min(100, v + 1))}
                          className="w-10 h-10 inline-flex items-center justify-center text-[#f8ecec] hover:bg-[#3b0a1a] rounded-r-lg cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="home-setrika-speed"
                        className="block text-xs font-semibold text-[#d6b6c0] mb-1.5"
                      >
                        Kecepatan Layanan
                      </label>
                      <select
                        id="home-setrika-speed"
                        value={speed}
                        onChange={(e) => setSpeed(e.target.value as 'reguler' | 'kilat')}
                        className="w-full h-10 px-3 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
                      >
                        <option value="reguler">Reguler 24 Jam (Rp 5.000/kg)</option>
                        <option value="kilat">Kilat Prioritas (Rp 8.000/kg)</option>
                      </select>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="home-jek-km"
                      className="text-sm font-semibold text-[#f8ecec]"
                    >
                      Perkiraan Jarak Tempuh (km)
                    </label>
                    <div className="inline-flex items-center gap-1.5">
                      <input
                        id="home-jek-km-num"
                        type="number"
                        min={1}
                        max={25}
                        value={safeDistanceKm}
                        onChange={(e) => setDistanceKm(Number(e.target.value) || 1)}
                        aria-label="Input jarak kilometer"
                        className="w-16 h-9 px-2 text-center rounded-lg border border-[#55162b] bg-[#1c050d] font-mono text-sm font-semibold text-[#f6e7cb] tabular-nums focus:outline-2 focus:outline-[#f48fb1]"
                      />
                      <span className="text-xs font-mono text-[#d6b6c0]">km</span>
                    </div>
                  </div>
                  <input
                    id="home-jek-km"
                    type="range"
                    min={1}
                    max={25}
                    value={safeDistanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full accent-[#e11d48] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-mono text-[#d6b6c0] tabular-nums">
                    <span>1 km</span>
                    <span>12 km</span>
                    <span>25 km</span>
                  </div>
                </div>
              )}

              {/* GPS Auto Location + Manual Fallback */}
              <div className="pt-4 border-t border-[#55162b] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="home-location-input"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f6e7cb]"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                    Lokasi Penjemputan (GPS / Manual)
                  </label>
                  <button
                    type="button"
                    onClick={handleUseMyLocation}
                    disabled={locating}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#55162b] bg-[#1c050d] hover:border-[#f48fb1]/60 text-xs font-semibold text-[#f48fb1] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {locating ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {locating ? 'Mencari...' : 'Gunakan Lokasi Saya'}
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="home-location-input"
                    type="text"
                    value={manualAddress}
                    onChange={(e) => setManualAddress(e.target.value)}
                    placeholder="Contoh: Majasari, dekat Alun-alun Pandeglang"
                    className="flex-1 h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                  />
                  <button
                    type="button"
                    onClick={handleSaveManual}
                    className="h-10 px-4 rounded-lg border border-[#55162b] bg-[#3b0a1a] hover:bg-[#55162b] text-xs font-semibold text-[#f8ecec] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Simpan Lokasi
                  </button>
                </div>
                {locationMsg && (
                  <p
                    role="status"
                    className={`text-xs leading-relaxed ${
                      locationMsg.type === 'ok' ? 'text-[#f48fb1]' : 'text-[#f6e7cb]'
                    }`}
                  >
                    {locationMsg.text}
                  </p>
                )}
              </div>
            </div>

            {/* Right Transparent Breakdown */}
            <div className="lg:col-span-5 rounded-2xl border border-[#55162b] bg-[#1c050d] p-5 sm:p-6 space-y-4">
              <div className="text-xs font-semibold text-[#f48fb1]">
                Rincian Biaya · Pilot Zona 1 Pandeglang
              </div>

              {mode === 'setrika' ? (
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Biaya per kg</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(ratePerKg)} / kg
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">
                      Subtotal ({safeWeightKg} kg × {formatRupiah(ratePerKg)})
                    </span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(weightSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Antar-jemput Zona 1</span>
                    <span className="font-mono text-[#f48fb1] tabular-nums">
                      {pickupFee === 0 ? 'Gratis (≥ 5 kg)' : formatRupiah(pickupFee)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Tarif dasar (1–3 km)</span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(jekBaseFare)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">
                      Jarak tambahan ({extraKm} km × Rp 2.500)
                    </span>
                    <span className="font-mono text-[#f8ecec] tabular-nums">
                      {formatRupiah(extraFee)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d6b6c0]">Siklus settlement</span>
                    <span className="font-mono text-[#f48fb1]">Harian (06.00 – 22.00)</span>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#55162b] flex items-baseline justify-between gap-4">
                <span className="text-sm font-semibold text-[#f8ecec]">Estimasi Total</span>
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#f6e7cb] font-mono tabular-nums">
                  {formatRupiah(estimatedTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  const bookingCode = createBookingCode(mode === "setrika" ? "ZTR" : "VJK");
                  const serviceUnit = mode === "setrika" ? "Zee Trika" : "Vanna Jek";
                  void recordBookingEntry({
                    bookingCode,
                    serviceUnit,
                    weightKg: mode === "setrika" ? Number(weightKg) || undefined : undefined,
                    distanceKm: mode === "jek" ? Number(distanceKm) || undefined : undefined,
                    zone: "Pilot Zona 1 - Kab. Pandeglang",
                    estimatedTotal: typeof estimatedTotal === "number" ? estimatedTotal : undefined,
                  });
                  onContinueToOrder(mode);
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
              >
                Lanjut Buat Kode Booking
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
