import React, { useEffect, useState } from 'react';
import {
  Menu,
  Sun,
  Moon,
  X,
  Home,
  Calculator,
  Briefcase,
  Headphones,
  Sliders,
  ShieldCheck,
  MessageSquareWarning,
  BarChart3,
  LogIn,
  LogOut,
  UserCheck,
} from 'lucide-react';
import type { AuthSession, PageId } from '../types/zeevanna';
import { isExecutiveRole } from '../types/zeevanna';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  session: AuthSession | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

const MENU_ITEMS: Array<{
  id: PageId;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'utama', label: 'Halaman Utama', subtitle: 'Galeri promo & foto layanan', icon: Home },
  { id: 'pelanggan', label: 'Halaman Pelanggan', subtitle: 'Kalkulator tarif, jarak & booking', icon: Calculator },
  { id: 'mitra', label: 'Halaman Mitra', subtitle: 'Settlement harian Zeevanna Jek', icon: Briefcase },
  { id: 'ruang-santai', label: 'Ruang Santai', subtitle: 'Pemutar audio & minat layanan', icon: Headphones },
  { id: 'penyedia', label: 'Penyedia Layanan', subtitle: 'Kelola unit aktif & persiapan', icon: Sliders },
  { id: 'legal-compliance', label: 'Legal & Compliance', subtitle: 'Kebijakan, kepatuhan & pemisahan entitas', icon: ShieldCheck },
  { id: 'layanan-aduan', label: 'Layanan Aduan', subtitle: 'Pusat pengaduan & tiket kendala', icon: MessageSquareWarning },
];

const PAGE_TITLE: Record<PageId, string> = {
  utama: 'Halaman Utama',
  pelanggan: 'Halaman Pelanggan',
  mitra: 'Halaman Mitra',
  'ruang-santai': 'Ruang Santai',
  penyedia: 'Penyedia Layanan',
  'legal-compliance': 'Legal & Compliance',
  'layanan-aduan': 'Layanan Aduan',
  'big-data': 'Big Data Eksekutif',
};

const ROLE_BADGE: Record<string, string> = {
  pelanggan: 'Pelanggan',
  mitra: 'Mitra',
  penyedia: 'Penyedia Layanan',
  super_admin: 'Super Admin',
  cfo: 'CFO',
};

export function Navbar({
  activePage,
  onNavigate,
  session,
  onOpenAuth,
  onLogout,
}: NavbarProps) {
  const [themeMode, setThemeMode] = useState<'night' | 'day'>(() => {
    try {
      const saved = window.localStorage.getItem('zeevanna_theme_mode');
      return saved === 'day' ? 'day' : 'night';
    } catch {
      return 'night';
    }
  });

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', themeMode);
      window.localStorage.setItem('zeevanna_theme_mode', themeMode);
    } catch {
      // Abaikan pembatasan DOM/storage
    }
  }, [themeMode]);

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'night' ? 'day' : 'night'));
  };

  const [drawerOpen, setDrawerOpen] = useState(false);

  const items: Array<{
    id: PageId;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    ...MENU_ITEMS,
    ...(session && isExecutiveRole(session.role)
      ? [{ id: 'big-data' as PageId, label: 'Big Data Eksekutif', subtitle: 'Akses khusus Super Admin & CFO', icon: BarChart3 }]
      : []),
  ];

  const handleSelectPage = (id: PageId) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#1b030c]/95 backdrop-blur border-b border-[#4a1226] text-[#fff8fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleSelectPage('utama')}
            className="text-left text-lg sm:text-xl font-bold tracking-tight text-[#fff8fa] hover:text-[#f7b5c9] transition cursor-pointer"
          >
            Zeevanna
          </button>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden sm:inline-block text-xs sm:text-sm text-[#e7c9d3] font-medium">
              {PAGE_TITLE[activePage] || 'Halaman Utama'}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeMode === 'day' ? 'Aktifkan Mode Malam' : 'Aktifkan Mode Siang'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#340919] hover:bg-[#490d23] border border-[#6c1b37] text-xs font-semibold text-[#fff8fa] transition cursor-pointer"
            >
              {themeMode === 'day' ? (
                <>
                  <Moon className="w-4 h-4 text-[#8f1d45]" />
                  <span>Mode Malam</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-[#f59cb6]" />
                  <span>Mode Siang</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka Menu"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#340919] hover:bg-[#490d23] border border-[#6c1b37] text-xs sm:text-sm font-semibold text-[#fff8fa] transition cursor-pointer"
            >
              <Menu className="w-4 h-4 text-[#f59cb6]" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 w-full max-w-sm bg-[#240611] border-l border-[#55162b] h-full flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div className="p-5 space-y-5">
              <div className="flex items-center justify-between border-b border-[#481124] pb-4">
                <span className="text-base font-bold text-[#fff8fa]">Zeevanna</span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Tutup Menu"
                  className="p-2 rounded-lg bg-[#350919] hover:bg-[#4a0d23] text-[#f8ecec] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#d6a9b8] font-semibold mb-2.5">
                  Navigasi Halaman
                </p>
                <div className="space-y-2">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const active = activePage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectPage(item.id)}
                        className={`w-full text-left p-3 rounded-xl border flex items-center gap-3 transition cursor-pointer ${
                          active
                            ? 'bg-[#4a0e24] border-[#d64d79] text-[#fff8fa]'
                            : 'bg-[#2c0815] hover:bg-[#3a0b1c] border-[#4d1327] text-[#f3dce3]'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-[#f59cb6] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold truncate">{item.label}</div>
                          <div className="text-[11px] text-[#cfa7b5] truncate">{item.subtitle}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-[#481124] bg-[#1c040d] space-y-3">
              {session ? (
                <>
                  <div className="rounded-xl bg-[#2b0815] border border-[#52152b] p-3 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-[#fff8fa]">
                      <UserCheck className="w-3.5 h-3.5 text-[#ff8fb1]" />
                      <span className="truncate">{session.name}</span>
                    </div>
                    <div className="text-[#d6aebc] truncate">{session.contact}</div>
                    <div className="text-[11px] text-[#ff9bb8]">
                      Peran: {ROLE_BADGE[session.role] || session.role}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onLogout();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#3c0c1d] hover:bg-[#521028] border border-[#771e3d] text-xs font-semibold text-[#ffe3ec] cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Keluar Akun
                  </button>
                </>
              ) : (
                <>
                  <p className="text-xs text-[#d8b4c0] leading-relaxed">
                    Akses akun untuk Pelanggan, Mitra, Penyedia Layanan, Super Admin, atau CFO.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#e13d73] hover:bg-[#f04f84] text-xs font-semibold text-white cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    Daftar / Masuk Akun
                  </button>
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
