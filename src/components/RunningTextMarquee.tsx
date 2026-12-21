import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { CustomerServiceTab, PageId } from '../types/zeevanna';

export interface MarqueeServiceItem {
  id: string;
  name: string;
  status: string;
  stage: 'active' | 'upcoming';
  targetPage: PageId;
  customerTab?: CustomerServiceTab;
}

export const DEFAULT_MARQUEE_SERVICES: MarqueeServiceItem[] = [
  {
    id: 'vanna-jek',
    name: 'Vanna Jek (Ojol)',
    status: 'Aktif · Seluruh Kab. Pandeglang',
    stage: 'active',
    targetPage: 'pelanggan',
    customerTab: 'jek',
  },
  {
    id: 'zee-trika',
    name: 'Zee Trika (Setrika)',
    status: 'Aktif · Pilot Zona 1 Kab. Pandeglang',
    stage: 'active',
    targetPage: 'pelanggan',
    customerTab: 'setrika',
  },
  {
    id: 'jasa-pijat',
    name: 'Jasa Pijat / Massage',
    status: 'Aktif',
    stage: 'active',
    targetPage: 'pelanggan',
    customerTab: 'pijat',
  },
  {
    id: 'bi-rapi',
    name: 'Bi RApi (Housekeeping)',
    status: 'Aktif',
    stage: 'active',
    targetPage: 'pelanggan',
    customerTab: 'birapi',
  },
  {
    id: 'lainufa-radio',
    name: 'Lainufa Radio (Ruang Santai)',
    status: 'Aktif',
    stage: 'active',
    targetPage: 'ruang-santai',
  },
  {
    id: 'lari-sambil-belanja',
    name: 'Lari Sambil Belanja',
    status: 'Aktif',
    stage: 'active',
    targetPage: 'pelanggan',
    customerTab: 'belanja',
  },
  {
    id: 'gasha-nitip',
    name: 'Gasha Nitip',
    status: 'Aktif',
    stage: 'active',
    targetPage: 'pelanggan',
    customerTab: 'gasha',
  },
  {
    id: 'iam-pay',
    name: 'Iam Pay',
    status: 'Aktif',
    stage: 'active',
    targetPage: 'pelanggan',
    customerTab: 'iampay',
  },
  {
    id: 'be-laundry',
    name: 'Jasa Laundry (Be Laundry)',
    status: 'Tahap Persiapan · Segera Hadir',
    stage: 'upcoming',
    targetPage: 'ruang-santai',
  },
];

interface RunningTextMarqueeProps {
  items?: MarqueeServiceItem[];
  operationalHours?: string;
  zoneLabel?: string;
  onSelectService?: (item: MarqueeServiceItem) => void;
  className?: string;
}

export function RunningTextMarquee({
  items = DEFAULT_MARQUEE_SERVICES,
  operationalHours = '06.00 – 22.00',
  zoneLabel = 'Pilot Zona 1 Pandeglang',
  onSelectService,
  className = '',
}: RunningTextMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      role="region"
      aria-label="Layanan Zeevanna Digital & Service"
      className={`zvn-marquee-root border-y transition-colors ${className}`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3 sm:gap-4 h-12">
        {/* Label kiri ringkas (tetap utuh, tidak terpotong) */}
        <div className="zvn-marquee-label hidden sm:flex items-center gap-2 shrink-0 pr-3 sm:pr-4 border-r">
          <span className="text-[11px] font-semibold tracking-wide uppercase whitespace-nowrap">
            {zoneLabel}
          </span>
          <span aria-hidden="true" className="zvn-marquee-sep-dot" />
          <span className="font-mono text-[11px] tabular-nums whitespace-nowrap opacity-85">
            {operationalHours}
          </span>
        </div>

        {/* Viewport marquee — teks mulai rata kiri utuh tanpa terpotong */}
        <div
          className="zvn-marquee-viewport flex-1 min-w-0 overflow-hidden"
          data-paused={isPaused ? 'true' : 'false'}
        >
          <div className="zvn-marquee-track flex items-center w-max">
            {[0, 1].map((copyIndex) => (
              <ul
                key={copyIndex}
                aria-hidden={copyIndex === 1 ? true : undefined}
                className="zvn-marquee-group flex items-center shrink-0 list-none m-0 p-0"
              >
                {items.map((item) => {
                  const content = (
                    <>
                      <span className="font-medium text-xs sm:text-[13px] whitespace-nowrap">
                        {item.name}
                      </span>
                      <span
                        className={`inline-flex items-center text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap leading-none ${
                          item.stage === 'active'
                            ? 'zvn-marquee-chip'
                            : 'zvn-marquee-chip-upcoming'
                        }`}
                      >
                        {item.status}
                      </span>
                    </>
                  );

                  return (
                    <li
                      key={`${copyIndex}-${item.id}`}
                      className="flex items-center shrink-0"
                    >
                      {onSelectService ? (
                        <button
                          type="button"
                          tabIndex={copyIndex === 1 ? -1 : undefined}
                          onClick={() => onSelectService(item)}
                          className="zvn-marquee-item inline-flex items-center gap-2 py-1 px-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {content}
                        </button>
                      ) : (
                        <span className="zvn-marquee-item inline-flex items-center gap-2 py-1 px-1.5 whitespace-nowrap">
                          {content}
                        </span>
                      )}
                      <span aria-hidden="true" className="zvn-marquee-dot mx-3 sm:mx-4 shrink-0" />
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>

        {/* Tombol kontrol Pause / Play kecil & rapi */}
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          aria-label={isPaused ? 'Lanjutkan teks berjalan' : 'Jeda teks berjalan'}
          title={isPaused ? 'Lanjutkan' : 'Jeda'}
          className="zvn-marquee-toggle inline-flex items-center justify-center w-8 h-8 rounded-lg border shrink-0 transition-colors cursor-pointer"
        >
          {isPaused ? (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
