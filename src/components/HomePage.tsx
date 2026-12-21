import { recordServiceInterest } from "../integration/zeevannaSpreadsheetBridge";
import {
  ArrowUpRight,
  Bike,
  Sparkles,
  Headphones,
  HeartHandshake,
  Home as HomeIcon,
  ShoppingBag,
  Package,
  CreditCard,
  Clock,
  Play,
} from 'lucide-react';
import {
  BUSINESS_UNIT_SHOWCASE,
  HERO_VISUAL,
  PROMO_GALLERY,
  SERVICE_GALLERY,
  type BusinessUnitShowcase,
} from '../data/zeevannaData';
import type { CustomerServiceTab, PageId, SavedLocation } from '../types/zeevanna';
import { ResilientImage } from './ResilientImage';
import { OwnerPhotoSlot } from './OwnerPhotoSlot';
import { RunningTextMarquee } from './RunningTextMarquee';
import { QuickCalculatorSection } from './QuickCalculatorSection';
import { ZeevannaLogo } from './ZeevannaLogo';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenCustomerTab: (tab: CustomerServiceTab) => void;
  savedLocation: SavedLocation | null;
  onSaveLocation: (loc: SavedLocation) => void;
  onOpenVideoPreview: (unit: BusinessUnitShowcase) => void;
}

export function HomePage({
  onNavigate,
  onOpenCustomerTab,
  savedLocation,
  onSaveLocation,
  onOpenVideoPreview,
}: HomePageProps) {
  return (
    <div className="bg-[#1c050d]">
      {/* Hero Editorial — Tanpa tombol Daftar/Login di badan halaman */}
      <section className="pt-10 pb-14 lg:pt-14 lg:pb-20 bg-gradient-to-b from-[#240611] via-[#2b0815] to-[#1c050d] border-b border-[#55162b]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-medium tracking-wide text-[#f48fb1] mb-3">
                Zeevanna Digital &amp; Service · Pilot Zona 1 Kabupaten Pandeglang
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#f8ecec] leading-[1.12] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Galeri Layanan &amp; Promo Terpadu Zeevanna
              </h1>

              <p className="text-base sm:text-lg text-[#d6b6c0] leading-relaxed max-w-[58ch] mb-8">
                Jelajahi koleksi promo dan layanan aktif kami—mulai dari{' '}
                <span className="font-semibold text-[#f6e7cb]">Vanna Jek</span>{' '}
                berbasis jarak hingga{' '}
                <span className="font-semibold text-[#f6e7cb]">Zee Trika (Setrika) Pilot Zona 1</span>.
                Gunakan menu hamburger di sudut kanan atas untuk berpindah halaman atau mengakses akun Anda.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-[#55162b]">
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#f6e7cb] tabular-nums">
                    Zona 1
                  </div>
                  <div className="text-xs text-[#d6b6c0] mt-1">
                    Pilot Kabupaten Pandeglang
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#f6e7cb] tabular-nums">
                    06.00 – 22.00
                  </div>
                  <div className="text-xs text-[#d6b6c0] mt-1">
                    Operasional harian
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#f48fb1] tabular-nums">
                    Zeevanna
                  </div>
                  <div className="text-xs text-[#d6b6c0] mt-1">
                    deskawpsid.web.app
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-[#55162b] bg-[#2f0916]">
                <ResilientImage
                  src={HERO_VISUAL.image}
                  alt={HERO_VISUAL.alt}
                  fallbackLabel="Zeevanna Digital & Service"
                  className="w-full h-full object-cover"
                />
                <div className="zvn-overlay-caption absolute top-4 left-4 inline-flex items-center gap-2 rounded-xl bg-[#1c050d]/85 border border-[#f48fb1]/45 px-2.5 py-2 backdrop-blur-xs">
                  <ZeevannaLogo variant="mark" size="xs" mode="alternating" />
                  <div className="leading-tight">
                    <div className="text-[11px] font-bold text-[#f6e7cb]">
                      Identitas Merek Zeevanna
                    </div>
                    <div className="zvn-overlay-accent font-mono text-[10px] text-[#f48fb1] tabular-nums">
                      Pilot Zona 1 · Kab. Pandeglang
                    </div>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1c050d]/90 via-[#1c050d]/40 to-transparent"
                />
                <div className="zvn-overlay-caption absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#f8ecec]">
                  <span className="font-medium">
                    Identitas Merek Zeevanna · Pilot Zona 1 Kabupaten Pandeglang
                  </span>
                  <span className="zvn-overlay-accent font-mono text-[#f48fb1] tabular-nums">
                    06.00 – 22.00 WIB
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Running Text / Marquee Layanan */}
      <RunningTextMarquee
        operationalHours="06.00 – 22.00"
        zoneLabel="Pilot Zona 1 Pandeglang"
        onSelectService={(item) => {
          if (item.customerTab) {
            onOpenCustomerTab(item.customerTab);
          } else {
            onNavigate(item.targetPage);
          }
        }}
      />

      {/* Quick-Bar Akses Cepat Seluruh Layanan Aktif + Pratinjau Be Laundry */}
      <section
        aria-label="Akses cepat layanan Zeevanna"
        className="py-6 sm:py-9 bg-[#240611] border-b border-[#55162b]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-sm sm:text-base font-bold text-[#f6e7cb]">
              Akses Cepat Layanan (8 Aktif · 1 Tahap Persiapan)
            </h2>
            <span className="text-xs text-[#d6b6c0] font-mono tabular-nums">
              Pilot Zona 1 Kab. Pandeglang · 06.00 – 22.00
            </span>
          </div>

          {/* 3 Layanan Unggulan Utama */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenCustomerTab('jek')}
              className="group text-left p-4 sm:p-5 rounded-2xl border border-[#55162b] bg-[#2f0916] hover:border-[#f48fb1]/70 transition-colors flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#3b0a1a] border border-[#55162b] text-[#f48fb1] shrink-0">
                  <Bike className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#f48fb1]">
                    Aktif · Seluruh Kab. Pandeglang
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold text-[#f8ecec] truncate">
                    Vanna Jek (Ojol)
                  </div>
                  <div className="text-xs text-[#d6b6c0] mt-0.5 truncate">
                    Tarif jarak km &amp; kurir lokal
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#f48fb1] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onOpenCustomerTab('setrika')}
              className="group text-left p-4 sm:p-5 rounded-2xl border border-[#55162b] bg-[#2f0916] hover:border-[#f48fb1]/70 transition-colors flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#3b0a1a] border border-[#55162b] text-[#f48fb1] shrink-0">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#f48fb1]">
                    Aktif · Pilot Zona 1
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold text-[#f8ecec] truncate">
                    Zee Trika (Setrika)
                  </div>
                  <div className="text-xs text-[#d6b6c0] mt-0.5 truncate">
                    Preset 3 / 5 / 7 / 10 kg
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#f48fb1] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => {
                void recordServiceInterest({
                  serviceKey: "be_laundry",
                  serviceName: "Jasa Laundry (Be Laundry)",
                  zone: "Pilot Zona 1 - Kab. Pandeglang",
                  source: "HomePage",
                });
                onNavigate('ruang-santai');
              }}
              className="group text-left p-4 sm:p-5 rounded-2xl border border-[#55162b] bg-[#2f0916] hover:border-[#f48fb1]/70 transition-colors flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#3b0a1a] border border-[#55162b] text-[#f48fb1] shrink-0">
                  <Headphones className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#f48fb1]">
                    Aktif · Audio &amp; Radio
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold text-[#f8ecec] truncate">
                    Lainufa Radio (Ruang Santai)
                  </div>
                  <div className="text-xs text-[#d6b6c0] mt-0.5 truncate">
                    Kanal suasana &amp; siaran langsung
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#f48fb1] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* 5 Layanan Aktif Lainnya + 1 Pratinjau Tahap Persiapan (Be Laundry) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {(
              [
                {
                  label: 'Jasa Pijat / Massage',
                  sub: 'Relaksasi, tradisional & refleksi',
                  status: 'Aktif',
                  icon: HeartHandshake,
                  action: () => onOpenCustomerTab('pijat'),
                },
                {
                  label: 'Bi RApi (Housekeeping)',
                  sub: 'Rapih rumah, kos & ruang usaha',
                  status: 'Aktif',
                  icon: HomeIcon,
                  action: () => onOpenCustomerTab('birapi'),
                },
                {
                  label: 'Lari Sambil Belanja',
                  sub: 'Belanja kebutuhan harian sesuai jarak',
                  status: 'Aktif',
                  icon: ShoppingBag,
                  action: () => onOpenCustomerTab('belanja'),
                },
                {
                  label: 'Gasha Nitip',
                  sub: 'Titip ambil barang & dokumen lokal',
                  status: 'Aktif',
                  icon: Package,
                  action: () => onOpenCustomerTab('gasha'),
                },
                {
                  label: 'Iam Pay',
                  sub: 'Token PLN, PDAM, pulsa & tagihan',
                  status: 'Aktif',
                  icon: CreditCard,
                  action: () => onOpenCustomerTab('iampay'),
                },
              ] as const
            ).map((svc) => {
              const Icon = svc.icon;
              return (
                <button
                  key={svc.label}
                  type="button"
                  onClick={svc.action}
                  className="text-left p-3.5 rounded-xl border border-[#55162b] bg-[#1c050d] hover:border-[#f48fb1]/65 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 text-[#f48fb1] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#f8ecec] truncate">
                        {svc.label}
                      </div>
                      <div className="text-xs text-[#d6b6c0] truncate">{svc.sub}</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#f48fb1] shrink-0 whitespace-nowrap">
                    {svc.status}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onNavigate('ruang-santai')}
              className="text-left p-3.5 rounded-xl border border-dashed border-[#f6e7cb]/40 bg-[#1c050d] hover:border-[#f6e7cb]/70 transition-colors flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Clock className="w-4 h-4 text-[#f6e7cb] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#f6e7cb] truncate">
                    Jasa Laundry (Be Laundry)
                  </div>
                  <div className="text-xs text-[#d6b6c0] truncate">
                    Pratinjau &amp; daftar minat di Ruang Santai
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-[#f6e7cb] shrink-0 whitespace-nowrap">
                Segera Hadir
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Kalkulator Cepat Berat (kg) / Jarak (km) & Lokasi Otomatis GPS */}
      <QuickCalculatorSection
        savedLocation={savedLocation}
        onSaveLocation={onSaveLocation}
        onContinueToOrder={(tab) => onOpenCustomerTab(tab)}
      />

      {/* Galeri Visual & Video Konsep 15 Detik (Seluruh 9 Unit Usaha) */}
      <section className="py-16 lg:py-20 bg-[#240611] border-b border-[#55162b]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#f48fb1] mb-2">
                Unit Usaha Zeevanna · 8 Aktif &amp; 1 Tahap Persiapan
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f8ecec]"
                style={{ textWrap: 'balance' }}
              >
                Galeri Visual &amp; Konsep Video 15 Detik
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#d6b6c0] max-w-md md:text-right">
              Setiap unit menampilkan visual resmi Zeevanna beserta pratinjau alur layanan berdurasi 15 detik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_UNIT_SHOWCASE.map((unit) => {
              const isUpcoming = unit.stage === 'upcoming';
              return (
                <article
                  key={unit.id}
                  className={`rounded-2xl overflow-hidden flex flex-col justify-between transition-colors ${
                    isUpcoming
                      ? 'bg-[#1c050d] border border-dashed border-[#f6e7cb]/45 hover:border-[#f6e7cb]/75'
                      : 'bg-[#2f0916] border border-[#55162b] hover:border-[#f48fb1]/60'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-[#3b0a1a] border-b border-[#55162b] overflow-hidden">
                      <ResilientImage
                        src={unit.image}
                        alt={unit.imageAlt}
                        fallbackLabel={unit.name}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => onOpenVideoPreview(unit)}
                        aria-label={`Putar pratinjau video 15 detik ${unit.name}`}
                        className="zvn-overlay-caption absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c050d]/85 hover:bg-[#c2185b] border border-[#f48fb1]/45 text-xs font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                        Video 15s
                      </button>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`font-semibold ${
                            isUpcoming ? 'text-[#f6e7cb]' : 'text-[#f48fb1]'
                          }`}
                        >
                          {unit.statusLabel}
                        </span>
                        <span aria-hidden="true" className="text-[#a8828e]">
                          ·
                        </span>
                        <span className="font-mono text-[#d6b6c0] tabular-nums">
                          {unit.priceSummary}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#f8ecec]">
                        {unit.name}
                      </h3>

                      <p className="text-sm text-[#d6b6c0] leading-relaxed">
                        {unit.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#55162b]/70 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenVideoPreview(unit)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d6b6c0] hover:text-[#f6e7cb] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                      Pratinjau 15s
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (unit.customerTab) {
                          onOpenCustomerTab(unit.customerTab);
                        } else {
                          onNavigate(unit.targetPage);
                        }
                      }}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isUpcoming
                          ? 'border border-[#f6e7cb]/45 text-[#f6e7cb] hover:bg-[#3b0a1a]'
                          : 'bg-[#c2185b] hover:bg-[#e11d48] text-[#f8ecec]'
                      }`}
                    >
                      {unit.actionLabel}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Galeri Promo (/promo/) */}
      <section className="py-16 lg:py-20 bg-[#1c050d]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#f48fb1] mb-2">
                Galeri Promo · Aset /promo/
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f8ecec]"
                style={{ textWrap: 'balance' }}
              >
                Penawaran Utama Bulan Ini
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#d6b6c0] max-w-md md:text-right">
              Seluruh materi promo dapat diganti langsung dengan koleksi pribadi Anda pada folder{' '}
              <span className="font-mono text-[#f6e7cb]">/promo/</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PROMO_GALLERY.map((promo, idx) => (
              <article
                key={promo.id}
                className={`bg-[#2f0916] border border-[#55162b] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#f48fb1]/50 ${
                  idx === 0 ? 'animate-float-card' : 'animate-float-card-delayed'
                }`}
              >
                <div className="aspect-[16/10] w-full bg-[#3b0a1a] border-b border-[#55162b] overflow-hidden">
                  <ResilientImage
                    src={promo.image}
                    alt={promo.imageAlt}
                    fallbackLabel={promo.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#d6b6c0] mb-2.5">
                      <span className="text-[#f48fb1] font-medium">{promo.tag}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#f6e7cb] tabular-nums">
                        {promo.priceNote}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#f8ecec] mb-2">
                      {promo.title}
                    </h3>
                    <p className="text-sm text-[#d6b6c0] leading-relaxed">
                      {promo.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#55162b]/80 flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#d6b6c0] truncate">
                      {promo.assetPathHint}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(promo.targetPage)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f48fb1] hover:text-[#f8ecec] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Buka Estimasi
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Galeri Foto Layanan (/images/) */}
      <section className="py-16 lg:py-20 bg-[#240611] border-t border-[#55162b]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#f48fb1] mb-2">
                Galeri Foto Layanan · Aset /images/
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f8ecec]"
                style={{ textWrap: 'balance' }}
              >
                Dokumentasi Unit Layanan Zeevanna
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#d6b6c0] max-w-md md:text-right">
              Setiap visual menampilkan identitas resmi{' '}
              <span className="font-semibold text-[#f6e7cb]">Zeevanna</span> yang rapi dan seragam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_GALLERY.map((service, idx) => (
              <article
                key={service.id}
                className={`bg-[#2f0916] border border-[#55162b] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#f48fb1]/50 ${
                  idx === 0
                    ? 'animate-float-card'
                    : idx === 1
                      ? 'animate-float-card-delayed'
                      : ''
                }`}
              >
                <div className="aspect-[4/3] w-full bg-[#3b0a1a] border-b border-[#55162b] overflow-hidden">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackLabel={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#d6b6c0] mb-2">
                      <span className="text-[#f48fb1] font-medium">{service.tag}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#f6e7cb] tabular-nums">
                        {service.priceNote}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#f8ecec] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#d6b6c0] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#55162b]/80 flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-[#d6b6c0] truncate">
                      {service.assetPathHint}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(service.targetPage)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#f48fb1] hover:text-[#f8ecec] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Lihat
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Kartu Identitas Logo Resmi Z ↔ V */}
          <div className="mt-12 bg-[#2f0916] border border-[#55162b] rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 min-w-0">
              <ZeevannaLogo variant="mark" size="lg" mode="alternating" />
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-medium text-[#f48fb1]">
                  Identitas Visual Resmi · Monogram Z ↔ V
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#f6e7cb]">
                  Logo Zeevanna Digital &amp; Service
                </h3>
                <p className="text-sm text-[#d6b6c0] leading-relaxed max-w-xl">
                  Pergantian halus huruf <strong className="text-[#f6e7cb]">Z</strong> dan{' '}
                  <strong className="text-[#f48fb1]">V</strong> dirancang agar tetap tajam pada header, ikon tab, dan kartu identitas di Mode Malam maupun Siang.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#55162b]/70">
              <div className="flex flex-col items-center gap-1.5">
                <ZeevannaLogo variant="mark" size="md" mode="z" />
                <span className="font-mono text-[10px] text-[#d6b6c0]">Huruf Z</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ZeevannaLogo variant="mark" size="md" mode="v" />
                <span className="font-mono text-[10px] text-[#d6b6c0]">Huruf V</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ZeevannaLogo variant="mark" size="md" mode="static" />
                <span className="font-mono text-[10px] text-[#d6b6c0]">Statis Z·V</span>
              </div>
            </div>
          </div>

          {/* Slot Foto Khusus Pemilik — Tanpa tombol login/daftar */}
          <div className="mt-5 bg-[#2f0916] border border-[#55162b] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <OwnerPhotoSlot className="w-20 h-20 sm:w-24 sm:h-24" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#f48fb1] mb-1">
                Identitas Pemilik · Zeevanna Digital &amp; Service
              </p>
              <h3 className="font-display text-lg font-bold text-[#f6e7cb]">
                Slot Foto Resmi Pemilik
              </h3>
              <p className="text-sm text-[#d6b6c0] leading-relaxed mt-1 max-w-2xl">
                Anda dapat menampilkan foto resmi milik sendiri kapan saja dengan meletakkan file di{' '}
                <code className="font-mono text-xs text-[#f6e7cb] bg-[#3b0a1a] px-1.5 py-0.5 rounded">
                  /foto-profil-zeevanna.jpg
                </code>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
