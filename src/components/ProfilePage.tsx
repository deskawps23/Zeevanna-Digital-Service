import { useState } from 'react';
import {
  UserRound,
  LogIn,
  LogOut,
  MapPin,
  LocateFixed,
  Loader2,
  ShieldCheck,
  ReceiptText,
  BookmarkCheck,
  ArrowUpRight,
} from 'lucide-react';
import { UPCOMING_INTERESTS, formatRupiah } from '../data/zeevannaData';
import {
  isExecutiveRole,
  type AuthSession,
  type BookingRecord,
  type PageId,
  type SavedLocation,
} from '../types/zeevanna';
import { ZeevannaLogo } from './ZeevannaLogo';

const ROLE_LABELS: Record<AuthSession['role'], string> = {
  pelanggan: 'Pelanggan',
  mitra: 'Mitra',
  penyedia: 'Penyedia Layanan',
  super_admin: 'Big Data Super Admin',
  cfo: 'CFO',
};

interface ProfilePageProps {
  session: AuthSession | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
  savedLocation: SavedLocation | null;
  onSaveLocation: (loc: SavedLocation) => void;
  bookings: BookingRecord[];
  selectedInterests: string[];
  onNavigate: (page: PageId) => void;
}

export function ProfilePage({
  session,
  onOpenAuth,
  onSignOut,
  savedLocation,
  onSaveLocation,
  bookings,
  selectedInterests,
  onNavigate,
}: ProfilePageProps) {
  const [locating, setLocating] = useState(false);
  const [locNotice, setLocNotice] = useState('');

  const handleRefreshGps = () => {
    if (locating) return;
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocNotice('Perangkat belum mendukung GPS otomatis. Simpan alamat lewat kalkulator Beranda.');
      return;
    }
    setLocating(true);
    setLocNotice('');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        onSaveLocation({
          label: `Koordinat GPS: ${lat}, ${lng}`,
          lat,
          lng,
          source: 'gps',
          updatedAt: new Date().toISOString(),
        });
        setLocNotice(`Lokasi GPS diperbarui (${lat}, ${lng}).`);
        setLocating(false);
      },
      () => {
        setLocNotice('Izin GPS ditolak atau belum tersedia. Alamat manual tetap dapat dipakai.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  };

  const markedInterestItems = UPCOMING_INTERESTS.filter((item) =>
    selectedInterests.includes(item.id)
  );

  return (
    <section className="py-10 lg:py-14 bg-[#1c050d]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center gap-3.5">
          <ZeevannaLogo variant="mark" size="md" mode="alternating" />
          <div>
            <p className="text-xs font-medium text-[#f48fb1] mb-0.5">
              Identitas Merek Zeevanna · Pilot Zona 1 Kabupaten Pandeglang
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f8ecec]">
              Akun, Lokasi &amp; Riwayat Aktivitas
            </h1>
          </div>
        </div>

        {/* Account & Location Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-[#55162b] bg-[#2f0916] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#3b0a1a] border border-[#55162b] text-[#f48fb1] shrink-0">
                <UserRound className="w-7 h-7" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                {session ? (
                  <>
                    <div className="text-xs font-semibold text-[#f48fb1]">
                      Peran Aktif · {ROLE_LABELS[session.role]}
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#f6e7cb] truncate">
                      {session.name}
                    </h2>
                    <div className="text-xs font-mono text-[#d6b6c0] truncate">
                      {session.contact}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-xs font-semibold text-[#f48fb1]">
                      Mode Tamu / Publik
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#f6e7cb]">
                      Belum Masuk Akun
                    </h2>
                    <p className="text-sm text-[#d6b6c0] leading-relaxed">
                      Masuk atau daftar untuk peran Pelanggan, Mitra, Penyedia Layanan, maupun
                      akses terverifikasi Super Admin / CFO via Supabase.
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#55162b]">
              {session ? (
                <>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#55162b] bg-[#240611] hover:bg-[#3b0a1a] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                    Keluar Akun
                  </button>
                  {isExecutiveRole(session.role) && (
                    <button
                      type="button"
                      onClick={() => onNavigate('big-data')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      Buka Big Data &amp; Bagi Hasil
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  Daftar / Masuk Akun
                </button>
              )}
            </div>
          </div>

          {/* Saved Location Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#55162b] bg-[#240611] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48fb1]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Lokasi Tersimpan &amp; Zona
              </div>
              <h2 className="font-display text-lg font-bold text-[#f6e7cb]">
                {savedLocation ? savedLocation.label : 'Pilot Zona 1 Kab. Pandeglang'}
              </h2>
              <p className="text-xs text-[#d6b6c0] leading-relaxed">
                {savedLocation
                  ? `Sumber: ${
                      savedLocation.source === 'gps' ? 'GPS Otomatis' : 'Alamat Manual'
                    } · diperbarui ${new Date(savedLocation.updatedAt).toLocaleString('id-ID', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}`
                  : 'Belum ada titik GPS tersimpan. Klik tombol di bawah untuk mengambil lokasi Anda.'}
              </p>
              {locNotice && (
                <p className="text-xs text-[#f48fb1]" role="status">
                  {locNotice}
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={locating}
              onClick={handleRefreshGps}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] disabled:opacity-60 text-xs sm:text-sm font-semibold text-[#f6e7cb] transition-colors cursor-pointer"
            >
              {locating ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#f48fb1]" aria-hidden="true" />
              ) : (
                <LocateFixed className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
              )}
              {locating ? 'Mendeteksi GPS...' : 'Perbarui Lokasi GPS'}
            </button>
          </div>
        </div>

        {/* History & Service Interests */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 rounded-2xl border border-[#55162b] bg-[#240611] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#55162b] flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 font-display text-base font-bold text-[#f6e7cb]">
                <ReceiptText className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                Riwayat Kode Booking ({bookings.length})
              </div>
              <button
                type="button"
                onClick={() => onNavigate('pelanggan')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#f48fb1] hover:text-[#f8ecec] cursor-pointer whitespace-nowrap"
              >
                Buat Pesanan
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="p-8 text-sm text-[#d6b6c0] text-center">
                Belum ada kode booking tercatat. Gunakan kalkulator untuk menerbitkan kode ZVN pertama Anda.
              </div>
            ) : (
              <div className="divide-y divide-[#55162b]/70">
                {bookings.slice(0, 10).map((rec) => (
                  <div
                    key={rec.booking_code}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#f6e7cb]">
                          {rec.booking_code}
                        </span>
                        <span className="text-xs text-[#f48fb1]">
                          {rec.status === 'active' ? 'Aktif' : rec.status}
                        </span>
                      </div>
                      <div className="text-xs text-[#d6b6c0] truncate mt-0.5">
                        {rec.address_or_route}
                      </div>
                    </div>
                    <div className="font-mono text-sm font-semibold text-[#f8ecec] tabular-nums shrink-0">
                      {formatRupiah(rec.estimated_total)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-[#55162b] bg-[#240611] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#55162b] flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 font-display text-base font-bold text-[#f6e7cb]">
                <BookmarkCheck className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                Minat Layanan ({markedInterestItems.length})
              </div>
            </div>

            <div className="p-6 space-y-4">
              {markedInterestItems.length === 0 ? (
                <p className="text-sm text-[#d6b6c0] leading-relaxed">
                  Belum ada minat layanan persiapan yang ditandai. Anda dapat menandai{' '}
                  <strong className="text-[#f6e7cb]">Jasa Laundry (Be Laundry)</strong> di Ruang Santai.
                </p>
              ) : (
                markedInterestItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#e11d48]/60 bg-[#2f0916] p-4 space-y-1"
                  >
                    <div className="text-xs font-semibold text-[#f48fb1]">{item.targetArea}</div>
                    <div className="text-sm font-bold text-[#f6e7cb]">{item.title}</div>
                  </div>
                ))
              )}

              <button
                type="button"
                onClick={() => onNavigate('ruang-santai')}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] text-xs font-semibold text-[#f48fb1] transition-colors cursor-pointer"
              >
                Kelola Minat di Ruang Santai
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
