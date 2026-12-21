import { useState, type FormEvent } from 'react';
import {
  Heart,
  Send,
  ShoppingBag,
  Sparkles,
  Users,
  BookmarkPlus,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { LIVE_SESSIONS } from '../../data/ruangSantaiData';
import { formatRupiah } from '../../data/zeevannaData';
import type { CustomerServiceTab } from '../../types/zeevanna';
import { ResilientImage } from '../ResilientImage';
import { ZeevannaLogo } from '../ZeevannaLogo';

interface LiveComment {
  id: string;
  author: string;
  text: string;
  time: string;
}

interface LiveCommerceSectionProps {
  selectedInterests: string[];
  onOrderNow: (tab: CustomerServiceTab) => void;
  onMarkInterest: (id: string, label: string) => Promise<void>;
  senderName?: string;
}

export function LiveCommerceSection({
  selectedInterests,
  onOrderNow,
  onMarkInterest,
  senderName,
}: LiveCommerceSectionProps) {
  const [activeId, setActiveId] = useState<string>(LIVE_SESSIONS[0].id);
  const [commentInput, setCommentInput] = useState<string>('');
  const [commentsBySession, setCommentsBySession] = useState<Record<string, LiveComment[]>>(() => {
    const initial: Record<string, LiveComment[]> = {};
    LIVE_SESSIONS.forEach((s) => {
      initial[s.id] = s.starterComments;
    });
    return initial;
  });
  const [likesBySession, setLikesBySession] = useState<Record<string, number>>({
    'live-zee-trika': 124,
    'live-vanna-jek': 189,
    'live-pijat-birapi': 86,
    'live-iampay': 57,
    'live-belaundry': 72,
  });
  const [bursting, setBursting] = useState(false);

  const session = LIVE_SESSIONS.find((s) => s.id === activeId) ?? LIVE_SESSIONS[0];
  const comments = commentsBySession[session.id] ?? [];
  const likes = likesBySession[session.id] ?? 0;
  const isInterestMarked = Boolean(
    session.featuredProduct.interestId &&
      selectedInterests.includes(session.featuredProduct.interestId)
  );

  const handleSendComment = (e: FormEvent) => {
    e.preventDefault();
    const clean = commentInput.trim();
    if (!clean) return;
    const entry: LiveComment = {
      id: `lc-${Date.now()}`,
      author: senderName?.trim() || 'Warga Pandeglang',
      text: clean.slice(0, 140),
      time: 'Baru saja',
    };
    setCommentsBySession((prev) => ({
      ...prev,
      [session.id]: [entry, ...(prev[session.id] ?? [])].slice(0, 12),
    }));
    setCommentInput('');
  };

  const handleReact = (amount = 1) => {
    setLikesBySession((prev) => ({
      ...prev,
      [session.id]: (prev[session.id] ?? 0) + amount,
    }));
    setBursting(true);
    window.setTimeout(() => setBursting(false), 320);
  };

  return (
    <div className="px-6 sm:px-8 py-8 border-t border-[#55162b] bg-[#240611]/75 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#f48fb1] mb-1">
            Modul 03 · Jualan Live Interaktif (Vertikal)
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f6e7cb]">
            Siaran Live Lapak &amp; Sorotan UMKM Zeevanna
          </h2>
        </div>
        <p className="text-xs text-[#d6b6c0] max-w-md lg:text-right">
          Pilih lapak yang sedang live, beri reaksi cepat, tulis komentar, atau langsung pesan produk sorotan.
        </p>
      </div>

      {/* Lapak Switcher Strip */}
      <div className="flex gap-2.5 overflow-x-auto pb-1">
        {LIVE_SESSIONS.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`shrink-0 text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f8ecec]'
                  : 'bg-[#1c050d] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/55'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-bold">
                <span className="inline-block w-2 h-2 rounded-full bg-[#e11d48] animate-pulse" />
                <span className="text-[#f48fb1]">
                  {item.stage === 'upcoming' ? 'LIVE PREVIEW' : 'LIVE'}
                </span>
                <span className="font-mono text-[#d6b6c0] tabular-nums">
                  · {item.viewers}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#f6e7cb] mt-0.5 whitespace-nowrap">
                {item.shopName}
              </div>
            </button>
          );
        })}
      </div>

      {/* Vertical TikTok-Style Live Stage + Chat & Featured Product */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Vertical Stage */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[360px] aspect-[9/14] rounded-3xl overflow-hidden border border-[#55162b] bg-[#1c050d] shadow-2xl">
            <ResilientImage
              key={session.id}
              src={session.image}
              alt={session.imageAlt}
              fallbackLabel={session.shopName}
              className="w-full h-full object-cover transition-transform duration-700"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1c050d]/95 via-[#1c050d]/20 to-[#1c050d]/60"
            />

            {/* Top Live Bar */}
            <div className="zvn-overlay-caption absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 bg-[#1c050d]/85 border border-[#f48fb1]/40 rounded-full px-2 py-1">
                <ZeevannaLogo variant="mark" size="xs" mode="alternating" />
                <div className="leading-tight pr-1">
                  <div className="text-[11px] font-bold text-[#f8ecec]">
                    {session.shopName}
                  </div>
                  <div className="text-[10px] text-[#f48fb1]">{session.hostLabel}</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e11d48] text-[10px] font-bold text-[#f8ecec] tracking-wide">
                  LIVE
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#1c050d]/85 border border-[#f48fb1]/35 text-[10px] font-mono text-[#f8ecec] tabular-nums">
                  <Users className="w-3 h-3 text-[#f48fb1]" aria-hidden="true" />
                  {session.viewers}
                </span>
              </div>
            </div>

            {/* Right Quick Reaction Rail */}
            <div className="zvn-overlay-caption absolute right-3 bottom-36 flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleReact(1)}
                aria-label="Kirim suka ke siaran live"
                className={`inline-flex flex-col items-center justify-center w-11 h-11 rounded-full bg-[#1c050d]/85 border border-[#f48fb1]/45 text-[#f48fb1] hover:bg-[#c2185b] hover:text-[#f8ecec] transition-transform cursor-pointer ${
                  bursting ? 'scale-125' : 'scale-100'
                }`}
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
              </button>
              <span className="font-mono text-[11px] font-bold text-[#f8ecec] tabular-nums">
                {likes}
              </span>
              <button
                type="button"
                onClick={() => handleReact(5)}
                aria-label="Kirim apresiasi"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1c050d]/85 border border-[#f6e7cb]/35 text-[#f6e7cb] hover:bg-[#3b0a1a] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Pinned Featured Product Card */}
            <div className="zvn-overlay-caption absolute bottom-4 left-3 right-3 space-y-2">
              <div className="text-xs font-semibold text-[#f8ecec] leading-snug pr-12">
                {session.title}
              </div>

              <div className="rounded-xl bg-[#1c050d]/85 border border-[#f48fb1]/45 p-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold text-[#f48fb1]">
                    Produk Sorotan
                  </div>
                  <div className="text-xs font-bold text-[#f6e7cb] truncate">
                    {session.featuredProduct.name}
                  </div>
                  <div className="font-mono text-xs text-[#f8ecec] tabular-nums">
                    {session.featuredProduct.price > 0
                      ? formatRupiah(session.featuredProduct.price)
                      : 'Gratis Daftar Minat'}
                  </div>
                </div>

                {session.featuredProduct.customerTab ? (
                  <button
                    type="button"
                    onClick={() => onOrderNow(session.featuredProduct.customerTab!)}
                    className="shrink-0 px-3 py-2 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-[11px] font-bold text-[#f8ecec] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Beli / Pesan
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        session.featuredProduct.interestId &&
                        session.featuredProduct.interestLabel
                      ) {
                        void onMarkInterest(
                          session.featuredProduct.interestId,
                          session.featuredProduct.interestLabel
                        );
                      }
                    }}
                    className="shrink-0 px-3 py-2 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-[11px] font-bold text-[#f8ecec] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isInterestMarked ? 'Tercatat' : 'Minat'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Product Detail + Live Chat */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5 rounded-2xl border border-[#55162b] bg-[#1c050d] p-5 sm:p-6">
          <div className="space-y-3 pb-4 border-b border-[#55162b]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#f48fb1]">
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                Detail Produk Sorotan
              </span>
              <span className="font-mono text-[#d6b6c0]">{session.zone}</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#f6e7cb]">
              {session.featuredProduct.name}
            </h3>
            <p className="text-sm text-[#d6b6c0] leading-relaxed">
              {session.featuredProduct.description}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div>
                <div className="font-display text-2xl font-bold text-[#f8ecec] font-mono tabular-nums">
                  {session.featuredProduct.price > 0
                    ? formatRupiah(session.featuredProduct.price)
                    : 'Segera Hadir'}
                </div>
                <div className="text-xs text-[#f48fb1]">
                  {session.featuredProduct.unitNote}
                </div>
              </div>

              {session.featuredProduct.customerTab ? (
                <button
                  type="button"
                  onClick={() => onOrderNow(session.featuredProduct.customerTab!)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-xs sm:text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                >
                  Pesan di Pelanggan
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (
                      session.featuredProduct.interestId &&
                      session.featuredProduct.interestLabel
                    ) {
                      void onMarkInterest(
                        session.featuredProduct.interestId,
                        session.featuredProduct.interestLabel
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-xs sm:text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                >
                  {isInterestMarked ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Minat Tercatat
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
                      Tandai Minat
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Live Chat Feed */}
          <div className="flex-1 flex flex-col gap-3 min-h-[210px]">
            <div className="text-xs font-semibold text-[#f6e7cb]">
              Komentar &amp; Reaksi Live ({comments.length})
            </div>

            <div className="flex-1 max-h-[230px] overflow-y-auto space-y-2.5 pr-1">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl bg-[#240611] border border-[#55162b] px-3.5 py-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[#f48fb1]">{c.author}</span>
                    <span className="text-[#d6b6c0]">{c.time}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#f8ecec] mt-0.5 leading-relaxed">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendComment} className="flex gap-2 pt-2 border-t border-[#55162b]">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Tulis pertanyaan atau komentar singkat..."
                aria-label="Tulis komentar live"
                className="flex-1 h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#240611] text-xs sm:text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
              />
              <button
                type="submit"
                aria-label="Kirim komentar"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-xs font-semibold text-[#f8ecec] transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                Kirim
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
