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
} from 'lucide-react';
import { isExecutiveRole, type AuthSession, type PageId } from '../types/zeevanna';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  session: AuthSession | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
}

const BASE_PAGE_ITEMS: {
  id: PageId;
  label: string;
  subtitle: string;
  icon: typeof Home;
}[] = [
  {
    id: 'utama',
    label: 'Halaman Utama',
    subtitle: 'Galeri promo & foto layanan',
    icon: Home,
  },
  {
    id: 'pelanggan',
    label: 'Halaman Pelanggan',
    subtitle: 'Kalkulator tarif, jarak & booking',
    icon: Calculator,
  },
  {
    id: 'mitra',
    label: 'Halaman Mitra',
    subtitle: 'Settlement harian Zeevanna Jek',
    icon: Briefcase,
  },
  {
    id: 'ruang-santai',
    label: 'Ruang Santai',
    subtitle: 'Pemutar audio & minat layanan',
    icon: Headphones,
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

  const currentLabel =
    pageItems.find((p) => p.id === activePage)?.label ?? 'Halaman Utama';

  const handleSelectPage = (id: PageId) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#1c050d]/95 backdrop-blur-md border-b border-[#55162b]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => handleSelectPage('utama')}
            className="font-display text-xl font-bold tracking-tight text-[#f6e7cb] hover:text-[#f48fb1] transition-colors whitespace-nowrap shrink-0 cursor-pointer animate-float-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f48fb1] rounded"
          >
            Zeevanna
          </button>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline text-xs font-medium text-[#d6b6c0] whitespace-nowrap">
              {currentLabel}
            </span>
            <button
              type="button"
              aria-label={drawerOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={drawerOpen}
              aria-controls="zeevanna-hamburger-menu"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] hover:border-[#f48fb1]/50 text-[#f8ecec] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {drawerOpen ? (
                <X className="w-5 h-5 text-[#f48fb1]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 text-[#f48fb1]" aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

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
                <span className="font-display text-lg font-bold text-[#f6e7cb]">
                  Zeevanna
                </span>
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
