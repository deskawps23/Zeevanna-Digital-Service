import { useEffect, useState } from 'react';
import { Navbar } from './Navbar';
import { HomePage } from './HomePage';
import { CustomerPage } from './CustomerPage';
import { MitraPage } from './MitraPage';
import { RuangSantaiPage } from './RuangSantaiPage';
import { ProviderPage } from './ProviderPage';
import { NotificationsPage } from './NotificationsPage';
import { ProfilePage } from './ProfilePage';
import { BigDataExecutivePage } from './BigDataExecutivePage';
import { UnitVideoPreviewModal } from './UnitVideoPreviewModal';
import { AuthModal } from './AuthModal';
import { Footer } from './Footer';
import {
  INITIAL_MITRA_LOGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SERVICE_UNITS,
  type BusinessUnitShowcase,
} from '../data/zeevannaData';
import {
  hydrateSupabaseSession,
  loadLocalBookings,
  loadLocalServiceInterests,
  loadLocalSession,
  removeLocalServiceInterestKey,
  saveZeevannaServiceInterest,
  signOutZeevanna,
} from '../lib/supabaseClient';
import {
  isExecutiveRole,
  type AuthSession,
  type BookingRecord,
  type CustomerServiceTab,
  type MitraTripLog,
  type NotificationItem,
  type PageId,
  type SavedLocation,
  type ServiceUnitRecord,
  type UmkmAdSubmission,
} from '../types/zeevanna';

const STORAGE_KEYS = {
  mitraLogs: 'zeevanna_mitra_logs_v1',
  units: 'zeevanna_units_v2',
  theme: 'zeevanna_theme_v1',
  notifications: 'zeevanna_notifications_v1',
  location: 'zeevanna_location_v1',
  umkmAds: 'zeevanna_umkm_ads_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function PublicLanding() {
  const [activePage, setActivePage] = useState<PageId>('utama');
  const [customerTab, setCustomerTab] = useState<CustomerServiceTab>('jek');
  const [previewUnit, setPreviewUnit] = useState<BusinessUnitShowcase | null>(null);
  const [theme, setTheme] = useState<'night' | 'day'>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
      return saved === 'day' ? 'day' : 'night';
    } catch {
      return 'night';
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [session, setSession] = useState<AuthSession | null>(() => loadLocalSession());
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadLocalBookings());
  const [mitraLogs, setMitraLogs] = useState<MitraTripLog[]>(() =>
    readStorage<MitraTripLog[]>(STORAGE_KEYS.mitraLogs, INITIAL_MITRA_LOGS)
  );
  const [selectedInterests, setSelectedInterests] = useState<string[]>(() => {
    const saved = loadLocalServiceInterests();
    return Array.from(new Set(saved.map((item) => item.interest_key)));
  });
  const [serviceUnits, setServiceUnits] = useState<ServiceUnitRecord[]>(() =>
    readStorage<ServiceUnitRecord[]>(STORAGE_KEYS.units, INITIAL_SERVICE_UNITS)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    readStorage<NotificationItem[]>(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS)
  );
  const [savedLocation, setSavedLocation] = useState<SavedLocation | null>(() =>
    readStorage<SavedLocation | null>(STORAGE_KEYS.location, null)
  );
  const [umkmAds, setUmkmAds] = useState<UmkmAdSubmission[]>(() =>
    readStorage<UmkmAdSubmission[]>(STORAGE_KEYS.umkmAds, [])
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  const pushNotification = (
    item: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>
  ) => {
    const next: NotificationItem = {
      ...item,
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [next, ...prev].slice(0, 40));
  };

  // Sinkronisasi sesi Supabase aktif saat aplikasi dibuka
  useEffect(() => {
    let active = true;
    void hydrateSupabaseSession().then((hydrated) => {
      if (!active) return;
      setSession(hydrated);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.mitraLogs, JSON.stringify(mitraLogs));
    } catch {
      // Ignore storage errors
    }
  }, [mitraLogs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.units, JSON.stringify(serviceUnits));
    } catch {
      // Ignore storage errors
    }
  }, [serviceUnits]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    } catch {
      // Ignore storage errors
    }
  }, [notifications]);

  useEffect(() => {
    if (!savedLocation) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.location, JSON.stringify(savedLocation));
    } catch {
      // Ignore storage errors
    }
  }, [savedLocation]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.umkmAds, JSON.stringify(umkmAds));
    } catch {
      // Ignore storage errors
    }
  }, [umkmAds]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleNavigate = (page: PageId) => {
    if (page === 'big-data' && !(session && isExecutiveRole(session.role))) {
      setActivePage('utama');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCustomerTab = (tab: CustomerServiceTab) => {
    setCustomerTab(tab);
    setActivePage('pelanggan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveLocation = (loc: SavedLocation) => {
    setSavedLocation(loc);
    pushNotification({
      title: loc.source === 'gps' ? 'Lokasi GPS Diperbarui' : 'Alamat Manual Disimpan',
      message: `${loc.label} siap digunakan pada pemesanan layanan di Pilot Zona 1 Kab. Pandeglang.`,
      category: 'lokasi',
      targetPage: 'profil',
    });
  };

  const handleBookingCreated = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
    pushNotification({
      title: `Kode Booking ${record.booking_code} Aktif`,
      message: `Pesanan ${record.address_or_route} telah tercatat dengan estimasi Rp ${Math.round(
        record.estimated_total
      ).toLocaleString('id-ID')} (settlement harian).`,
      category: 'pesanan',
      targetPage: 'profil',
    });
  };

  const handleAddMitraLog = (log: MitraTripLog) => {
    setMitraLogs((prev) => [log, ...prev]);
  };

  const handleToggleSettlement = (id: string) => {
    setMitraLogs((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === 'Selesai Settlement'
                  ? 'Terjadwal'
                  : 'Selesai Settlement',
            }
          : item
      )
    );
  };

  const handleSaveInterest = async (
    id: string,
    label: string,
    note?: string
  ): Promise<'supabase' | 'local'> => {
    const result = await saveZeevannaServiceInterest(id, label, note, session?.userId);
    setSelectedInterests((prev) => (prev.includes(id) ? prev : [...prev, id]));
    pushNotification({
      title: `Minat "${label}" Tercatat`,
      message:
        result.savedTo === 'supabase'
          ? 'Permintaan minat Anda tersimpan ke zeevanna_service_interests dan diprioritaskan saat pembukaan.'
          : 'Permintaan minat Anda tersimpan aman di perangkat ini.',
      category: 'minat',
      targetPage: 'ruang-santai',
    });
    return result.savedTo;
  };

  const handleRemoveInterest = (id: string) => {
    removeLocalServiceInterestKey(id);
    setSelectedInterests((prev) => prev.filter((item) => item !== id));
  };

  const handleUpdateUnit = (
    id: string,
    updates: Partial<Pick<ServiceUnitRecord, 'status' | 'hours' | 'note'>>
  ) => {
    setServiceUnits((prev) =>
      prev.map((unit) => (unit.id === id ? { ...unit, ...updates } : unit))
    );
  };

  const handleSubmitUmkmAd = async (
    payload: Omit<UmkmAdSubmission, 'id' | 'status' | 'createdAt' | 'syncSource'>
  ): Promise<UmkmAdSubmission> => {
    const syncRes = await saveZeevannaServiceInterest(
      `iklan-umkm-${Date.now()}`,
      `Iklan UMKM: ${payload.businessName}`,
      `${payload.adTitle} | ${payload.packageLabel} | ${payload.scheduleNote} | ${payload.adCopy}`,
      session?.userId
    );
    const saved: UmkmAdSubmission = {
      ...payload,
      id: `ad-${Date.now()}`,
      status: 'Menunggu Kurasi',
      createdAt: new Date().toISOString(),
      syncSource: syncRes.savedTo,
    };
    setUmkmAds((prev) => [saved, ...prev].slice(0, 30));
    pushNotification({
      title: `Iklan UMKM "${saved.adTitle}" Terdaftar`,
      message: `${saved.businessName} (${saved.packageLabel}) tercatat untuk jadwal ${saved.scheduleNote}.`,
      category: 'iklan',
      targetPage: 'ruang-santai',
    });
    return saved;
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleMarkOneRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleSignOut = () => {
    void signOutZeevanna();
    setSession(null);
    if (activePage === 'big-data') {
      setActivePage('utama');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1c050d] text-[#f8ecec] pb-16 md:pb-0">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        session={session}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'night' ? 'day' : 'night'))}
        unreadCount={unreadCount}
      />

      <main className="flex-1">
        {activePage === 'utama' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenCustomerTab={handleOpenCustomerTab}
            savedLocation={savedLocation}
            onSaveLocation={handleSaveLocation}
            onOpenVideoPreview={(unit) => setPreviewUnit(unit)}
          />
        )}
        {activePage === 'pelanggan' && (
          <CustomerPage
            bookings={bookings}
            initialTab={customerTab}
            onBookingCreated={handleBookingCreated}
            onOpenBeLaundryPreview={() => handleNavigate('ruang-santai')}
          />
        )}
        {activePage === 'mitra' && (
          <MitraPage
            logs={mitraLogs}
            onAddLog={handleAddMitraLog}
            onToggleSettlement={handleToggleSettlement}
          />
        )}
        {activePage === 'ruang-santai' && (
          <RuangSantaiPage
            session={session}
            selectedInterests={selectedInterests}
            onSaveInterest={handleSaveInterest}
            onRemoveInterest={handleRemoveInterest}
            onOpenVideoPreview={(unit) => setPreviewUnit(unit)}
            onOpenCustomerTab={handleOpenCustomerTab}
            umkmAds={umkmAds}
            onSubmitAd={handleSubmitUmkmAd}
          />
        )}
        {activePage === 'notif' && (
          <NotificationsPage
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
            onMarkOneRead={handleMarkOneRead}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'profil' && (
          <ProfilePage
            session={session}
            onOpenAuth={() => setAuthModalOpen(true)}
            onSignOut={handleSignOut}
            savedLocation={savedLocation}
            onSaveLocation={handleSaveLocation}
            bookings={bookings}
            selectedInterests={selectedInterests}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'penyedia' && (
          <ProviderPage
            units={serviceUnits}
            onUpdateUnit={handleUpdateUnit}
            selectedInterests={selectedInterests}
          />
        )}
        {activePage === 'big-data' && (
          <BigDataExecutivePage
            session={session}
            onOpenAuth={() => setAuthModalOpen(true)}
            serviceUnits={serviceUnits}
            bookings={bookings}
            selectedInterests={selectedInterests}
            umkmAds={umkmAds}
            notifications={notifications}
          />
        )}
      </main>

      <Footer />

      <UnitVideoPreviewModal
        unit={previewUnit}
        onClose={() => setPreviewUnit(null)}
        onAction={(unit) => {
          if (unit.customerTab) {
            handleOpenCustomerTab(unit.customerTab);
          } else {
            handleNavigate(unit.targetPage);
          }
        }}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={(newSession) => {
          setSession(newSession);
          if (isExecutiveRole(newSession.role)) {
            setActivePage('big-data');
          }
        }}
      />
    </div>
  );
}
