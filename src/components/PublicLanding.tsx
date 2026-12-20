import { useEffect, useState } from 'react';
import { Navbar } from './Navbar';
import { HomePage } from './HomePage';
import { CustomerPage } from './CustomerPage';
import { MitraPage } from './MitraPage';
import { RuangSantaiPage } from './RuangSantaiPage';
import { LegalCompliancePage } from './LegalCompliancePage';
import { LayananAduanPage } from './LayananAduanPage';
import { ProviderPage } from './ProviderPage';
import { BigDataExecutivePage } from './BigDataExecutivePage';
import { AuthModal } from './AuthModal';
import { Footer } from './Footer';
import {
  INITIAL_MITRA_LOGS,
  INITIAL_SERVICE_UNITS,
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
  type MitraTripLog,
  type PageId,
  type ServiceUnitRecord,
} from '../types/zeevanna';

const STORAGE_KEYS = {
  mitraLogs: 'zeevanna_mitra_logs_v1',
  units: 'zeevanna_units_v1',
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

  const handleNavigate = (page: PageId) => {
    if (page === 'big-data' && !(session && isExecutiveRole(session.role))) {
      setActivePage('utama');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingCreated = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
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

  const handleSignOut = () => {
    void signOutZeevanna();
    setSession(null);
    if (activePage === 'big-data') {
      setActivePage('utama');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1c050d] text-[#f8ecec]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        session={session}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
      />

      <main className="flex-1">
        {activePage === 'utama' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'pelanggan' && (
          <CustomerPage
            bookings={bookings}
            onBookingCreated={handleBookingCreated}
          />
        )}
        {activePage === 'mitra' && (
          <MitraPage
            logs={mitraLogs}
            onAddLog={handleAddMitraLog}
            onToggleSettlement={handleToggleSettlement}
          />
        )}
        {activePage === 'legal-compliance' && (
          <LegalCompliancePage onNavigate={setActivePage} />
        )}

        {activePage === 'layanan-aduan' && (
          <LayananAduanPage onNavigate={setActivePage} />
        )}

        {activePage === 'ruang-santai' && (
          <RuangSantaiPage
            session={session}
            selectedInterests={selectedInterests}
            onSaveInterest={handleSaveInterest}
            onRemoveInterest={handleRemoveInterest}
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
          <BigDataExecutivePage session={session} />
        )}
      </main>

      <Footer />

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
