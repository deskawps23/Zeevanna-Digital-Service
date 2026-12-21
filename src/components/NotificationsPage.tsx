import { useState } from 'react';
import {
  Bell,
  CheckCheck,
  ReceiptText,
  BookmarkCheck,
  Clock,
  MapPin,
  ArrowUpRight,
  Megaphone,
} from 'lucide-react';
import type {
  NotificationCategory,
  NotificationItem,
  PageId,
} from '../types/zeevanna';

interface NotificationsPageProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkOneRead: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORY_META: Record<
  NotificationCategory,
  { label: string; icon: typeof Bell }
> = {
  pesanan: { label: 'Pesanan', icon: ReceiptText },
  minat: { label: 'Minat', icon: BookmarkCheck },
  operasional: { label: 'Operasional', icon: Clock },
  lokasi: { label: 'Lokasi', icon: MapPin },
  iklan: { label: 'Iklan UMKM', icon: Megaphone },
};

function formatTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function NotificationsPage({
  notifications,
  onMarkAllRead,
  onMarkOneRead,
  onNavigate,
}: NotificationsPageProps) {
  const [filter, setFilter] = useState<'all' | NotificationCategory>('all');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const visible =
    filter === 'all'
      ? notifications
      : notifications.filter((n) => n.category === filter);

  return (
    <section className="py-10 lg:py-14 bg-[#1c050d]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#f48fb1] mb-1.5">
              Pusat Notifikasi · Operasional 06.00 – 22.00
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#f8ecec]">
              Notifikasi &amp; Status Layanan
            </h1>
            <p className="text-sm text-[#d6b6c0] mt-1.5">
              {unreadCount > 0
                ? `${unreadCount} pemberitahuan belum dibaca.`
                : 'Semua pemberitahuan sudah terbaca.'}
            </p>
          </div>

          <button
            type="button"
            disabled={unreadCount === 0}
            onClick={onMarkAllRead}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] disabled:opacity-50 text-xs sm:text-sm font-semibold text-[#f6e7cb] transition-colors cursor-pointer whitespace-nowrap"
          >
            <CheckCheck className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
            Tandai semua dibaca
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori notifikasi"
          className="flex flex-wrap gap-2"
        >
          {(
            [
              { id: 'all', label: `Semua (${notifications.length})` },
              { id: 'pesanan', label: 'Pesanan ZVN' },
              { id: 'minat', label: 'Minat Layanan' },
              { id: 'operasional', label: 'Operasional' },
              { id: 'lokasi', label: 'Lokasi & Zona' },
              { id: 'iklan', label: 'Iklan UMKM' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === item.id
                  ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                  : 'bg-[#2f0916] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/50 hover:text-[#f8ecec]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Notification List */}
        {visible.length === 0 ? (
          <div className="rounded-2xl border border-[#55162b] bg-[#240611] p-10 text-center space-y-2">
            <Bell className="w-8 h-8 text-[#f48fb1] mx-auto" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#f6e7cb]">
              Belum ada notifikasi pada kategori ini
            </h2>
            <p className="text-sm text-[#d6b6c0]">
              Notifikasi pesanan ZVN, minat Be Laundry, dan pembaruan lokasi akan tampil otomatis di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {visible.map((item) => {
              const meta = CATEGORY_META[item.category];
              const Icon = meta.icon;
              return (
                <article
                  key={item.id}
                  onClick={() => onMarkOneRead(item.id)}
                  className={`rounded-2xl border p-5 transition-colors cursor-pointer ${
                    item.read
                      ? 'bg-[#240611] border-[#55162b]'
                      : 'bg-[#2f0916] border-[#e11d48]/70'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#3b0a1a] border border-[#55162b] text-[#f48fb1] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-semibold text-[#f48fb1]">{meta.label}</span>
                          {!item.read && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#f6e7cb]">
                              <span
                                aria-hidden="true"
                                className="w-2 h-2 rounded-full bg-[#e11d48]"
                              />
                              Baru
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono text-[#d6b6c0] tabular-nums">
                          {formatTime(item.createdAt)}
                        </span>
                      </div>

                      <h2 className="font-display text-base font-bold text-[#f6e7cb]">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[#d6b6c0] leading-relaxed">
                        {item.message}
                      </p>

                      {item.targetPage && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkOneRead(item.id);
                              onNavigate(item.targetPage!);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#f48fb1] hover:text-[#f8ecec] cursor-pointer"
                          >
                            Buka Halaman Terkait
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
