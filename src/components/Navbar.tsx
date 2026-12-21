import { useEffect, useState } from 'react';
import {
  Menu,
  X,
  Home,
  Calculator,
  Briefcase,
  Headphones,
  Settings2,
  ShieldCheck,
  LogIn,
  LogOut,
  ChevronRight,
  Sun,
  Moon,
  Bell,
  UserRound,
} from 'lucide-react';
import { isExecutiveRole, type AuthSession, type PageId } from '../types/zeevanna';
import { ZeevannaLogo } from './ZeevannaLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  session: AuthSession | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
  theme: 'night' | 'day';
  onToggleTheme: () => void;
  unreadCount: number;
}

const PRIMARY_TABS: {
  id: PageId;
  label: string;
  mobileLabel: string;
  icon: typeof Home;
}[] = [
  { id: 'utama', label: 'Teras', mobileLabel: 'Teras', icon: Home },
  { id: 'ruang-santai', label: 'Ruang Santai', mobileLabel: 'Santai', icon: Headphones },
  { id: 'notif', label: 'Notif', mobileLabel: 'Notif', icon: Bell },
  { id: 'profil', label: 'Profil', mobileLabel: 'Profil', icon: UserRound },
];

const BASE_PAGE_ITEMS: {
  id: PageId;
  label: string;
  subtitle: string;
  icon: typeof Home;
}[] = [
  {
    id: 'utama',
    label: 'Halaman Utama / Teras',
    subtitle: 'Galeri promo, kalkulator & video unit',
    icon: Home,
  },
  {
    id: 'pelanggan',
    label: 'Halaman Pelanggan',
    subtitle: 'Kalkulator tarif, jarak & booking',
    icon: Calculator,
  },
  {
    id: 'ruang-santai',
    label: 'Ruang Santai',
    subtitle: 'Pemutar radio, YouTube, live jualan, iklan UMKM & marketplace',
    icon: Headphones,
  },
  {
    id: 'notif',
    label: 'Pusat Notifikasi',
    subtitle: 'Status ZVN, zona & info operasional',
    icon: Bell,
  },
  {
    id: 'profil',
    label: 'Profil Pengguna',
    subtitle: 'Akun, lokasi GPS & riwayat pesanan',
    icon: UserRound,
  },
  {
    id: 'mitra',
    label: 'Halaman Mitra',
    subtitle: 'Settlement harian Vanna Jek',
    icon: Briefcase,
  },
  {
    id: 'penyedia',
    label: 'Penyedia Layanan',
    subtitle: 'Kelola unit aktif & persiapan',
    icon: Settings2,
  },
];

const ROLE_LABELS: Record<AuthSession['role'], string> = {
  pelanggan: 'Pelanggan',
  mitra: 'Mitra',
  penyedia: 'Penyedia Layanan',
  super_admin: 'Big Data Super Admin',
  cfo: 'CFO',
};

export function Navbar({
  activePage,
  onNavigate,
  session,
  onOpenAuth,
  onSignOut,
  theme,
  onToggleTheme,
  unreadCount,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pageItems =
    session && isExecutiveRole(session.role)
      ? [
          ...BASE_PAGE_ITEMS,
          {
            id: 'big-data' as PageId,
            label: 'Big Data & Bagi Hasil',
            subtitle: 'Khusus Super Admin & CFO',
            icon: ShieldCheck,
          },
        ]
      : BASE_PAGE_ITEMS;

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleSelectPage = (id: PageId) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#1c050d]/95 backdrop-blur-md border-b border-[#55162b]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleSelectPage('utama')}
            aria-label="Kembali ke Halaman Utama Zeevanna"
            className="group inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f48fb1] rounded-lg"
          >
            <ZeevannaLogo variant="wordmark" size="sm" />
          </button>

          {/* 4 Tab Navigasi Utama Langsung (Desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-1.5"
          >
            {PRIMARY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleSelectPage(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-3.5 h-10 rounded-lg border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                      : 'bg-transparent border-transparent text-[#d6b6c0] hover:bg-[#2f0916] hover:text-[#f8ecec]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                  {tab.id === 'notif' && unreadCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#e11d48] text-[#f8ecec] font-mono text-[10px] font-bold leading-none tabular-nums">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'night' ? 'Beralih ke Mode Siang' : 'Beralih ke Mode Malam'}
              title={theme === 'night' ? 'Mode Siang' : 'Mode Malam'}
              className="inline-flex items-center justify-center w-10 h-10 sm:w-auto sm:px-3 gap-1.5 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] hover:border-[#f48fb1]/50 text-[#f8ecec] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'night' ? (
                <>
                  <Sun className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                  <span className="hidden sm:inline">Siang</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                  <span className="hidden sm:inline">Malam</span>
                </>
              )}
            </button>
            <button
              type="button"
              aria-label={drawerOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={drawerOpen}
              aria-controls="zeevanna-hamburger-menu"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 h-10 sm:h-11 px-3 sm:px-3.5 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] hover:border-[#f48fb1]/50 text-[#f8ecec] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {drawerOpen ? (
                <X className="w-5 h-5 text-[#f48fb1]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 text-[#f48fb1]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* 4 Tab Navigasi Utama Langsung (Mobile Bottom Bar) */}
      <nav
        aria-label="Navigasi utama ponsel"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-[#1c050d]/95 backdrop-blur-md border-t border-[#55162b] grid grid-cols-4 h-16"
      >
        {PRIMARY_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleSelectPage(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                isActive ? 'text-[#f48fb1]' : 'text-[#d6b6c0]'
              }`}
            >
              <span className="relative inline-flex">
                <Icon className="w-5 h-5" aria-hidden="true" />
                {tab.id === 'notif' && unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-full bg-[#e11d48] text-[#f8ecec] font-mono text-[9px] font-bold leading-none tabular-nums">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </span>
              <span className="whitespace-nowrap">{tab.mobileLabel}</span>
            </button>
          );
        })}
      </nav>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi Zeevanna"
        >
          <div
            className="fixed inset-0 bg-[#120208]/75 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />

          <aside
            id="zeevanna-hamburger-menu"
            className="relative z-10 w-full max-w-sm bg-[#240611] border-l border-[#55162b] h-full flex flex-col justify-between shadow-2xl"
          >
            <div className="flex flex-col min-h-0 overflow-y-auto">
              <div className="h-16 px-6 flex items-center justify-between border-b border-[#55162b] shrink-0">
                <ZeevannaLogo variant="wordmark" size="sm" showSubtitle />
                <button
                  type="button"
                  aria-label="Tutup menu"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#55162b] bg-[#2f0916] text-[#f8ecec] hover:bg-[#3b0a1a] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Daftar halaman Zeevanna" className="p-4 space-y-2">
                <p className="px-3 pb-1 text-xs font-medium text-[#d6b6c0]">
                  Navigasi Halaman
                </p>
                {pageItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectPage(item.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-center gap-3.5 cursor-pointer ${
                        isActive
                          ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f8ecec]'
                          : 'bg-[#2f0916] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/50 hover:text-[#f8ecec]'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 shrink-0 ${
                          isActive ? 'text-[#f48fb1]' : 'text-[#d6b6c0]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[#f6e7cb] truncate">
                          {item.label}
                        </div>
                        <div className="text-xs text-[#d6b6c0] truncate mt-0.5">
                          {item.subtitle}
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#f48fb1]' : 'text-[#a8828e]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-5 border-t border-[#55162b] bg-[#1c050d] shrink-0">
              {session ? (
                <div className="space-y-3">
                  <div className="text-xs text-[#d6b6c0]">
                    Sesi Aktif ·{' '}
                    <span className="text-[#f48fb1] font-semibold">
                      {ROLE_LABELS[session.role]}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#f6e7cb] truncate">
                    {session.name}
                  </div>
                  <div className="text-xs text-[#d6b6c0] truncate font-mono">
                    {session.contact}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSignOut();
                      setDrawerOpen(false);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                    Keluar Akun
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-xs text-[#d6b6c0]">
                    Akses akun untuk Pelanggan, Mitra, Penyedia Layanan, Super Admin, atau CFO.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" aria-hidden="true" />
                    Daftar / Masuk Akun
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
