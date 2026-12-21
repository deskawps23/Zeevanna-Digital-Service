import { ArrowUpRight } from 'lucide-react';
import {
  HERO_VISUAL,
  PROMO_GALLERY,
  SERVICE_GALLERY,
} from '../data/zeevannaData';
import type { PageId } from '../types/zeevanna';
import { ResilientImage } from './ResilientImage';
import { OwnerPhotoSlot } from './OwnerPhotoSlot';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="bg-[#1c050d]">
      {/* Hero Editorial — Tanpa tombol Daftar/Login di badan halaman */}
      <style>{`
  [data-theme="night"] section:first-of-type,
  [data-theme="night"] section:first-of-type * {
    color: #f8ecec !important;
  }
  [data-theme="night"] section:first-of-type .zv-promo-box {
    background: transparent !important;
    padding: 0 !important;
    border-radius: 0 !important;
  }
`}</style>

<section className="pt-10 pb-14 lg:pt-14 lg:pb-20 bg-gradient-to-b from-[#240611] via-[#2b0815] to-[#1c050d] border-b border-[#55162b]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-medium tracking-wide text-[#f48fb1] mb-3">
                Zeevanna Digital &amp; Service · Pilot Zona 1 Kabupaten Pandeglang
              </p>

              <div className="w-full overflow-hidden bg-[#2a0716]/60 border border-[#5b172f] rounded-lg py-3 mb-5">
                <div
                  style={{ 
                    display: "flex",
                    width: "max-content",
                    animation: "zv-marquee-scroll 90s linear infinite",
                    willChange: "transform",
                  }}
                >
                  <span style={{ display: "inline-block", paddingRight: "4rem", whiteSpace: "nowrap", color: "#f8ecec", fontWeight: 600 }}>
                    Galeri Layanan &amp; Promo Terpadu Zeevanna &nbsp;•&nbsp; Vanna Jek (Ojol) &nbsp;•&nbsp; Zee Trika (Jasa Setrika) &nbsp;•&nbsp; Bi RApi (Housekeeping) &nbsp;•&nbsp; Lainufa Radio (Ruang Santai) &nbsp;•&nbsp; Lari Sambil Belanja &nbsp;•&nbsp; Gasha Nitip &nbsp;•&nbsp; Iam Pay &nbsp;•&nbsp; Jasa Laundry (Be Laundry) &nbsp;•&nbsp; Layanan Mitra Pandeglang
                  </span>
                  <span aria-hidden="true" style={{ display: "inline-block", paddingRight: "4rem", whiteSpace: "nowrap", color: "#f8ecec", fontWeight: 600 }}>
                    Galeri Layanan &amp; Promo Terpadu Zeevanna &nbsp;•&nbsp; Vanna Jek (Ojol) &nbsp;•&nbsp; Zee Trika (Jasa Setrika) &nbsp;•&nbsp; Bi RApi (Housekeeping) &nbsp;•&nbsp; Lainufa Radio (Ruang Santai) &nbsp;•&nbsp; Lari Sambil Belanja &nbsp;•&nbsp; Gasha Nitip &nbsp;•&nbsp; Iam Pay &nbsp;•&nbsp; Jasa Laundry (Be Laundry) &nbsp;•&nbsp; Layanan Mitra Pandeglang
                  </span>
                </div>
                <style>{`
                  @keyframes zv-marquee-scroll {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                  }
                `}</style>
              </div>

              <div className="zv-promo-box">
<p className="text-base sm:text-lg text-[#f8ecec] leading-relaxed max-w-[58ch] mb-8">
                Jelajahi koleksi promo dan layanan aktif kami—mulai dari{' '}
                <span className="font-semibold text-[#f6e7cb] font-semibold">Zeevanna Jek</span>{' '}
                berbasis jarak hingga{' '}
                <span className="font-semibold text-[#f6e7cb] font-semibold">Jasa Setrika Uap Pilot Zona 1</span>.
                Gunakan menu hamburger di sudut kanan atas untuk berpindah halaman atau mengakses akun Anda.
              </p>
</div>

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
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1c050d]/90 via-[#1c050d]/40 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#f8ecec]">
                  <span className="font-medium">
                    Zeevanna Digital &amp; Service
                  </span>
                  <span className="font-mono text-[#f48fb1] tabular-nums">
                    Tanpa foto sosok orang lain
                  </span>
                </div>
              </div>
            </div>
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
              <span className="font-semibold text-[#f6e7cb]">Zeevanna</span> tanpa wajah atau sosok orang lain.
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

          {/* Slot Foto Khusus Pemilik — Tanpa tombol login/daftar */}
          <div className="mt-12 bg-[#2f0916] border border-[#55162b] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <OwnerPhotoSlot className="w-20 h-20 sm:w-24 sm:h-24" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#f48fb1] mb-1">
                Identitas Pemilik · Zeevanna Digital &amp; Service
              </p>
              <h3 className="font-display text-lg font-bold text-[#f6e7cb]">
                Slot Foto Resmi Pemilik
              </h3>
              <p className="text-sm text-[#d6b6c0] leading-relaxed mt-1 max-w-2xl">
                Untuk menjaga privasi visual, aplikasi ini tidak menampilkan foto orang lain. Anda dapat menampilkan foto milik sendiri kapan saja dengan meletakkan file di{' '}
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
