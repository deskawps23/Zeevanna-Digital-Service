import { useState } from 'react';
import {
  Search,
  ShoppingCart,
  ArrowUpRight,
  BookmarkPlus,
  Check,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  MARKETPLACE_ITEMS,
  type MarketplaceCategory,
  type MarketplaceItem,
} from '../../data/ruangSantaiData';
import { formatRupiah } from '../../data/zeevannaData';
import type { CustomerServiceTab } from '../../types/zeevanna';
import { ResilientImage } from '../ResilientImage';

const CATEGORIES: MarketplaceCategory[] = [
  'Semua',
  'Mobilitas & Titip',
  'Perawatan & Rumah',
  'Kebugaran',
  'Digital',
  'Tahap Persiapan',
];

interface MarketplaceSectionProps {
  selectedInterests: string[];
  onOrderItem: (tab: CustomerServiceTab) => void;
  onMarkInterest: (id: string, label: string) => Promise<void>;
}

export function MarketplaceSection({
  selectedInterests,
  onOrderItem,
  onMarkInterest,
}: MarketplaceSectionProps) {
  const [category, setCategory] = useState<MarketplaceCategory>('Semua');
  const [query, setQuery] = useState<string>('');
  const [basketIds, setBasketIds] = useState<string[]>([]);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = MARKETPLACE_ITEMS.filter((item) => {
    const matchCategory = category === 'Semua' || item.category === category;
    const matchQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.seller.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchQuery;
  });

  const basketItems = basketIds
    .map((id) => MARKETPLACE_ITEMS.find((item) => item.id === id))
    .filter((item): item is MarketplaceItem => Boolean(item));
  const basketTotal = basketItems.reduce((sum, item) => sum + item.price, 0);

  const toggleBasket = (item: MarketplaceItem) => {
    setBasketIds((prev) =>
      prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
    );
  };

  return (
    <div className="px-6 sm:px-8 py-8 border-t border-[#55162b] bg-[#240611]/75 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#f48fb1] mb-1">
            Modul 05 · Marketplace Zeevanna
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f6e7cb]">
            Etalase Produk &amp; Layanan Lokal (8 Aktif · 1 Persiapan)
          </h2>
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="w-4 h-4 text-[#d6b6c0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari layanan atau produk..."
            aria-label="Cari item marketplace Zeevanna"
            className="w-full h-10 pl-9 pr-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-xs sm:text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
          />
        </div>
      </div>

      {/* Category Filter + Basket Summary */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div role="tablist" aria-label="Filter kategori marketplace" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                  : 'bg-[#1c050d] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/55'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {basketItems.length > 0 && (
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-[#e11d48]/60 bg-[#3b0a1a] text-xs self-start lg:self-auto">
            <ShoppingCart className="w-4 h-4 text-[#f48fb1] shrink-0" aria-hidden="true" />
            <span className="text-[#f8ecec] font-semibold">
              {basketItems.length} dipilih ·{' '}
              <span className="font-mono text-[#f6e7cb] tabular-nums">
                {formatRupiah(basketTotal)}
              </span>
            </span>
            <button
              type="button"
              onClick={() => {
                const firstTab = basketItems.find((i) => i.customerTab)?.customerTab;
                if (firstTab) onOrderItem(firstTab);
              }}
              className="px-2.5 py-1 rounded bg-[#c2185b] hover:bg-[#e11d48] text-[11px] font-bold text-[#f8ecec] cursor-pointer whitespace-nowrap"
            >
              Pesan ZVN
            </button>
            <button
              type="button"
              onClick={() => setBasketIds([])}
              aria-label="Kosongkan daftar pilihan"
              className="text-[#d6b6c0] hover:text-[#f8ecec] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Product & Service Grid */}
      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-[#55162b] bg-[#1c050d] p-8 text-center text-sm text-[#d6b6c0]">
          Tidak ada produk atau layanan yang cocok dengan pencarian &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item) => {
            const isUpcoming = item.stage === 'upcoming';
            const inBasket = basketIds.includes(item.id);
            const interestMarked = Boolean(
              item.interestId && selectedInterests.includes(item.interestId)
            );
            return (
              <article
                key={item.id}
                className={`rounded-2xl overflow-hidden flex flex-col justify-between transition-colors ${
                  isUpcoming
                    ? 'bg-[#1c050d] border border-dashed border-[#f6e7cb]/45'
                    : 'bg-[#1c050d] border border-[#55162b] hover:border-[#f48fb1]/60'
                }`}
              >
                <div>
                  <div className="aspect-[16/10] w-full bg-[#3b0a1a] border-b border-[#55162b] overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackLabel={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={`font-semibold ${
                          isUpcoming ? 'text-[#f6e7cb]' : 'text-[#f48fb1]'
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="text-[#d6b6c0] truncate">{item.seller}</span>
                    </div>

                    <h3 className="font-display text-base font-bold text-[#f6e7cb] leading-snug">
                      {item.name}
                    </h3>

                    <p className="text-xs text-[#d6b6c0] leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="pt-1">
                      <div className="font-display text-lg font-bold text-[#f8ecec] font-mono tabular-nums">
                        {item.price > 0 ? formatRupiah(item.price) : 'Segera Hadir'}
                      </div>
                      <div className="text-[11px] text-[#f48fb1]">{item.priceUnit}</div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#55162b]/70 flex items-center justify-between gap-2.5">
                  {!isUpcoming && item.customerTab ? (
                    <>
                      <button
                        type="button"
                        onClick={() => toggleBasket(item)}
                        className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          inBasket
                            ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f6e7cb]'
                            : 'bg-[#240611] border-[#55162b] text-[#d6b6c0] hover:text-[#f8ecec]'
                        }`}
                      >
                        {inBasket ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                            Dipilih
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                            Tambah
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOrderItem(item.customerTab!)}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-xs font-semibold text-[#f8ecec] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Pesan ZVN
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (item.interestId && item.interestLabel) {
                          void onMarkInterest(item.interestId, item.interestLabel);
                        }
                      }}
                      className={`w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        interestMarked
                          ? 'bg-[#c2185b] text-[#f8ecec]'
                          : 'border border-[#f6e7cb]/45 bg-[#240611] hover:bg-[#3b0a1a] text-[#f6e7cb]'
                      }`}
                    >
                      {interestMarked ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Minat Be Laundry Tercatat
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                          Tandai Minat
                        </>
                      )}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
