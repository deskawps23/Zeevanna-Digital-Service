import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ShieldCheck,
  RefreshCw,
  Sparkles,
  Send,
  NotebookPen,
  Trash2,
  ClipboardList,
  Database,
  LogIn,
  Clock,
  CheckCircle2,
  BookmarkPlus,
  Loader2,
  Megaphone,
  ReceiptText,
} from 'lucide-react';
import {
  fetchProtectedRevenueShares,
  getSupabaseAccessToken,
} from '../lib/supabaseClient';
import { formatRupiah } from '../data/zeevannaData';
import {
  isExecutiveRole,
  type AdminAssistantMessage,
  type AdminNoteCategory,
  type AdminSessionNote,
  type AuthSession,
  type BookingRecord,
  type NotificationItem,
  type RevenueShareRow,
  type ServiceUnitRecord,
  type UmkmAdSubmission,
} from '../types/zeevanna';
import { ZeevannaLogo } from './ZeevannaLogo';

type AdminTab = 'assistant' | 'notes' | 'overview' | 'revenue';

const ADMIN_NOTES_STORAGE_KEY = 'zeevanna_admin_notes_v1';

const NOTE_CATEGORIES: AdminNoteCategory[] = [
  'Operasional',
  'Layanan',
  'Iklan UMKM',
  'Arahan Tim',
];

const QUICK_PROMPTS = [
  'Ringkas kondisi operasional Zeevanna hari ini di Pilot Zona 1 Pandeglang.',
  'Buatkan draf arahan operasional harian 06.00 – 22.00 WIB untuk tim dan mitra Vanna Jek.',
  'Susun checklist prioritas persiapan peluncuran Jasa Laundry (Be Laundry).',
  'Evaluasi tindak lanjut antrean iklan UMKM di Ruang Santai dan pesanan ZVN terbaru.',
];

interface BigDataExecutivePageProps {
  session: AuthSession | null;
  onOpenAuth: () => void;
  serviceUnits: ServiceUnitRecord[];
  bookings: BookingRecord[];
  selectedInterests: string[];
  umkmAds: UmkmAdSubmission[];
  notifications: NotificationItem[];
}

function loadAdminNotes(): AdminSessionNote[] {
  try {
    const raw = window.localStorage.getItem(ADMIN_NOTES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AdminSessionNote[]) : [];
  } catch {
    return [];
  }
}

export function BigDataExecutivePage({
  session,
  onOpenAuth,
  serviceUnits,
  bookings,
  selectedInterests,
  umkmAds,
  notifications,
}: BigDataExecutivePageProps) {
  const authorized = Boolean(session && isExecutiveRole(session.role));
  const isSuperAdmin = Boolean(session && session.role === 'super_admin');

  const [activeTab, setActiveTab] = useState<AdminTab>(
    isSuperAdmin ? 'assistant' : 'revenue'
  );
  const [rows, setRows] = useState<RevenueShareRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // AI Asisten Manajemen state (eksklusif Super Admin)
  const [messages, setMessages] = useState<AdminAssistantMessage[]>([]);
  const [promptInput, setPromptInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  // Catatan / Log Ringkasan Sesi Admin manual
  const [notes, setNotes] = useState<AdminSessionNote[]>(() => loadAdminNotes());
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCategory, setNoteCategory] = useState<AdminNoteCategory>('Operasional');
  const [noteContent, setNoteContent] = useState('');
  const [noteFeedback, setNoteFeedback] = useState('');

  useEffect(() => {
    setActiveTab(isSuperAdmin ? 'assistant' : 'revenue');
  }, [isSuperAdmin]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ADMIN_NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage errors
    }
  }, [notes]);

  const activeUnits = useMemo(
    () => serviceUnits.filter((u) => u.stage === 'active'),
    [serviceUnits]
  );
  const upcomingUnits = useMemo(
    () => serviceUnits.filter((u) => u.stage === 'upcoming'),
    [serviceUnits]
  );
  const bookingsEstimatedTotal = useMemo(
    () => bookings.reduce((sum, rec) => sum + (Number(rec.estimated_total) || 0), 0),
    [bookings]
  );
  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const loadData = async () => {
    if (!authorized) return;
    setLoading(true);
    setError('');
    const result = await fetchProtectedRevenueShares(session);
    setRows(result.rows);
    if (result.error) setError(result.error);
    setLoading(false);
  };

  useEffect(() => {
    if (authorized) {
      void loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authorized, session?.userId, session?.role]);

  const sendAssistantPrompt = async (rawPrompt: string) => {
    const prompt = rawPrompt.trim();
    if (!isSuperAdmin || !prompt || aiLoading) return;

    setAiError('');
    setAiLoading(true);

    const userMsg: AdminAssistantMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      text: prompt,
      createdAt: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg].slice(-6);
    setMessages((prev) => [...prev, userMsg]);
    setPromptInput('');

    try {
      const token = await getSupabaseAccessToken();
      if (!token) {
        setAiError(
          'Token sesi Supabase tidak ditemukan. Silakan masuk ulang sebagai Super Admin terverifikasi.'
        );
        setAiLoading(false);
        return;
      }

      const snapshot = {
        zoneArea: 'Pilot Zona 1 Kab. Pandeglang',
        operatingHours: '06.00 – 22.00 WIB',
        settlementType: 'harian',
        activeUnitsCount: activeUnits.length,
        upcomingUnitsCount: upcomingUnits.length,
        activeUnits: activeUnits.map((u) => u.name),
        upcomingUnits: upcomingUnits.map((u) => u.name),
        bookingsCount: bookings.length,
        bookingsEstimatedTotal: Math.round(bookingsEstimatedTotal),
        recentBookingCodes: bookings.slice(0, 8).map((b) => b.booking_code),
        interestsCount: selectedInterests.length,
        umkmAdsCount: umkmAds.length,
        pendingUmkmAds: umkmAds
          .slice(0, 6)
          .map((ad) => `${ad.businessName} — ${ad.adTitle} (${ad.status})`),
        unreadNotificationsCount,
      };

      const res = await fetch('/api/admin/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          prompt,
          snapshot,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !payload.reply) {
        setAiError(
          payload.error ||
            'AI Asisten Manajemen tidak dapat memproses permintaan saat ini.'
        );
        setAiLoading(false);
        return;
      }

      const assistantMsg: AdminAssistantMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        text: payload.reply,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setAiError(
        'Koneksi ke layanan AI Asisten Manajemen gagal. Periksa koneksi jaringan Anda.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleAssistantSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendAssistantPrompt(promptInput);
  };

  const handleSaveAssistantToNotes = (text: string) => {
    const newNote: AdminSessionNote = {
      id: `note-${Date.now()}`,
      title: `Ringkasan AI · ${new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
      })}`,
      category: 'Arahan Tim',
      content: text,
      author: session?.name || 'Super Admin',
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev].slice(0, 50));
    setNoteFeedback('Jawaban AI berhasil disimpan ke Catatan Sesi Admin.');
    window.setTimeout(() => setNoteFeedback(''), 3500);
  };

  const handleAddManualNote = (e: FormEvent) => {
    e.preventDefault();
    const title = noteTitle.trim();
    const content = noteContent.trim();
    if (title.length < 3 || content.length < 5) {
      setNoteFeedback('Isi judul (min. 3 karakter) dan catatan (min. 5 karakter).');
      return;
    }
    const newNote: AdminSessionNote = {
      id: `note-${Date.now()}`,
      title,
      category: noteCategory,
      content,
      author: session?.name || 'Super Admin',
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev].slice(0, 50));
    setNoteTitle('');
    setNoteContent('');
    setNoteFeedback('Catatan sesi admin berhasil ditambahkan.');
    window.setTimeout(() => setNoteFeedback(''), 3500);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((item) => item.id !== id));
  };

  if (!authorized || !session) {
    return (
      <div className="py-16 lg:py-24 bg-[#1c050d]">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="inline-flex items-center justify-center gap-3">
            <ZeevannaLogo variant="mark" size="md" mode="alternating" />
            <ShieldCheck className="w-9 h-9 text-[#f48fb1]" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#f8ecec]">
            Akses Khusus Manajemen &amp; Super Admin
          </h1>
          <p className="text-sm sm:text-base text-[#d6b6c0] leading-relaxed">
            Panel <strong className="text-[#f6e7cb]">AI Asisten Manajemen</strong>,{' '}
            <strong className="text-[#f6e7cb]">Big Data &amp; Bagi Hasil</strong> (
            <code className="font-mono text-xs text-[#f6e7cb]">zeevanna_revenue_shares</code>
            ), dan log ringkasan sesi hanya dapat dibuka oleh akun terverifikasi dengan peran{' '}
            <strong className="text-[#f6e7cb]">super_admin</strong> (atau{' '}
            <strong className="text-[#f6e7cb]">cfo</strong> khusus laporan bagi hasil) melalui
            Supabase Auth.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            Masuk sebagai Super Admin / CFO
          </button>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: typeof Sparkles }[] = isSuperAdmin
    ? [
        { id: 'assistant', label: 'AI Asisten Manajemen', icon: Sparkles },
        { id: 'notes', label: `Catatan Sesi (${notes.length})`, icon: NotebookPen },
        { id: 'overview', label: 'Ringkasan Operasional', icon: ClipboardList },
        { id: 'revenue', label: 'Big Data & Bagi Hasil', icon: Database },
      ]
    : [
        { id: 'revenue', label: 'Big Data & Bagi Hasil', icon: Database },
        { id: 'overview', label: 'Ringkasan Operasional', icon: ClipboardList },
      ];

  return (
    <div className="py-10 lg:py-14 bg-[#1c050d]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <ZeevannaLogo variant="mark" size="md" mode="alternating" />
            <div>
              <p className="text-xs font-medium text-[#f48fb1] mb-1">
                Terverifikasi Supabase ·{' '}
                {isSuperAdmin ? 'Big Data Super Admin' : 'CFO'} · {session.contact}
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#f8ecec]">
                {isSuperAdmin
                  ? 'Panel Super Admin, AI Asisten & Big Data'
                  : 'Panel CFO & Big Data Bagi Hasil'}
              </h1>
              <p className="text-sm text-[#d6b6c0] mt-1.5">
                Identitas Merek Zeevanna · Pilot Zona 1 Kab. Pandeglang · 06.00 – 22.00 WIB ·
                Settlement harian (terpisah dari ASAS Group).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] disabled:opacity-60 text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Muat Ulang Data
          </button>
        </div>

        {/* KPI Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#55162b] bg-[#240611] p-5 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f48fb1]">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Status Layanan
            </div>
            <div className="font-display text-2xl font-bold text-[#f6e7cb] font-mono tabular-nums">
              {activeUnits.length} Aktif · {upcomingUnits.length} Persiapan
            </div>
            <p className="text-xs text-[#d6b6c0]">
              Persiapan: Jasa Laundry (Be Laundry)
            </p>
          </div>

          <div className="rounded-2xl border border-[#55162b] bg-[#240611] p-5 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f48fb1]">
              <ReceiptText className="w-4 h-4" aria-hidden="true" />
              Pesanan ZVN Tercatat
            </div>
            <div className="font-display text-2xl font-bold text-[#f6e7cb] font-mono tabular-nums">
              {bookings.length}
            </div>
            <p className="text-xs text-[#d6b6c0] font-mono tabular-nums">
              Estimasi: {formatRupiah(bookingsEstimatedTotal)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#55162b] bg-[#240611] p-5 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f48fb1]">
              <Megaphone className="w-4 h-4" aria-hidden="true" />
              Minat &amp; Iklan UMKM
            </div>
            <div className="font-display text-2xl font-bold text-[#f6e7cb] font-mono tabular-nums">
              {selectedInterests.length} · {umkmAds.length}
            </div>
            <p className="text-xs text-[#d6b6c0]">
              Minat layanan · Pengajuan iklan Ruang Santai
            </p>
          </div>

          <div className="rounded-2xl border border-[#55162b] bg-[#240611] p-5 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f48fb1]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              Operasional &amp; Zona
            </div>
            <div className="font-display text-xl font-bold text-[#f6e7cb] font-mono tabular-nums">
              06.00 – 22.00 WIB
            </div>
            <p className="text-xs text-[#d6b6c0]">
              Pilot Zona 1 · Settlement harian
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div
          role="tablist"
          aria-label="Navigasi panel manajemen"
          className="flex flex-wrap gap-2 border-b border-[#55162b] pb-3"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                    : 'bg-[#2f0916] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/50 hover:text-[#f8ecec]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {noteFeedback && (
          <div
            role="status"
            className="rounded-xl border border-[#e11d48]/60 bg-[#2f0916] px-4 py-3 text-xs sm:text-sm text-[#f6e7cb]"
          >
            {noteFeedback}
          </div>
        )}

        {/* TAB: AI Asisten Manajemen (Super Admin Only) */}
        {activeTab === 'assistant' && isSuperAdmin && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 rounded-2xl border border-[#55162b] bg-[#240611] overflow-hidden flex flex-col">
              <div className="px-6 py-4 bg-[#2f0916] border-b border-[#55162b] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-[#f48fb1]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-base font-bold text-[#f6e7cb]">
                      AI Asisten Manajemen Zeevanna
                    </h2>
                    <p className="text-xs text-[#d6b6c0]">
                      Khusus Super Admin · Membantu ringkasan operasional &amp; draf arahan
                      tanpa menampilkan bagi hasil ke publik.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4 min-h-[280px] max-h-[480px] overflow-y-auto">
                {messages.length === 0 ? (
                  <div className="space-y-4">
                    <p className="text-sm text-[#d6b6c0] leading-relaxed">
                      Pilih salah satu instruksi cepat di bawah atau ketik pertanyaan
                      operasional untuk mendapatkan ringkasan berbasis data sesi saat ini.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {QUICK_PROMPTS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void sendAssistantPrompt(q)}
                          className="text-left p-3.5 rounded-xl border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] hover:border-[#f48fb1]/50 text-xs sm:text-sm text-[#f6e7cb] transition-colors cursor-pointer leading-snug"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`rounded-2xl p-4 border space-y-2 ${
                        msg.role === 'user'
                          ? 'bg-[#3b0a1a] border-[#e11d48]/60 ml-6'
                          : 'bg-[#2f0916] border-[#55162b] mr-6'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold text-[#f48fb1]">
                          {msg.role === 'user' ? 'Super Admin' : 'AI Asisten Manajemen'}
                        </span>
                        <span className="font-mono text-[#d6b6c0] tabular-nums">
                          {new Date(msg.createdAt).toLocaleTimeString('id-ID', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-[#f8ecec] whitespace-pre-wrap leading-relaxed">
                        {msg.text}
                      </p>
                      {msg.role === 'assistant' && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => handleSaveAssistantToNotes(msg.text)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48fb1] hover:text-[#f8ecec] cursor-pointer"
                          >
                            <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                            Simpan ke Catatan Sesi
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}

                {aiLoading && (
                  <div className="inline-flex items-center gap-2 text-xs text-[#f48fb1]">
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Menyusun ringkasan manajemen...
                  </div>
                )}

                {aiError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#e11d48]/70 bg-[#2f0916] p-3.5 text-xs sm:text-sm text-[#f48fb1]"
                  >
                    {aiError}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleAssistantSubmit}
                className="p-4 border-t border-[#55162b] bg-[#1c050d] flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="Tanya ringkasan pesanan ZVN, draf arahan, atau iklan UMKM..."
                  className="flex-1 h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#240611] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                />
                <button
                  type="submit"
                  disabled={aiLoading || promptInput.trim().length < 2}
                  className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] disabled:opacity-50 text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Kirim
                </button>
              </form>
            </div>

            {/* Context sidebar */}
            <div className="lg:col-span-4 rounded-2xl border border-[#55162b] bg-[#240611] p-5 space-y-4">
              <h3 className="font-display text-base font-bold text-[#f6e7cb]">
                Konteks Data Otomatis
              </h3>
              <ul className="space-y-2.5 text-xs text-[#d6b6c0] leading-relaxed">
                <li className="flex justify-between gap-2 border-b border-[#55162b]/60 pb-2">
                  <span>Zona</span>
                  <span className="text-[#f6e7cb] font-medium text-right">
                    Pilot Zona 1 Pandeglang
                  </span>
                </li>
                <li className="flex justify-between gap-2 border-b border-[#55162b]/60 pb-2">
                  <span>Jam Operasional</span>
                  <span className="text-[#f6e7cb] font-mono tabular-nums">06.00 – 22.00 WIB</span>
                </li>
                <li className="flex justify-between gap-2 border-b border-[#55162b]/60 pb-2">
                  <span>Siklus Settlement</span>
                  <span className="text-[#f6e7cb] font-medium">Harian</span>
                </li>
                <li className="flex justify-between gap-2 border-b border-[#55162b]/60 pb-2">
                  <span>Unit Aktif / Persiapan</span>
                  <span className="text-[#f6e7cb] font-mono tabular-nums">
                    {activeUnits.length} / {upcomingUnits.length}
                  </span>
                </li>
                <li className="flex justify-between gap-2 border-b border-[#55162b]/60 pb-2">
                  <span>Pesanan ZVN</span>
                  <span className="text-[#f6e7cb] font-mono tabular-nums">{bookings.length}</span>
                </li>
                <li className="flex justify-between gap-2 border-b border-[#55162b]/60 pb-2">
                  <span>Notif Belum Dibaca</span>
                  <span className="text-[#f6e7cb] font-mono tabular-nums">
                    {unreadNotificationsCount}
                  </span>
                </li>
                <li className="flex justify-between gap-2">
                  <span>Iklan UMKM Terdaftar</span>
                  <span className="text-[#f6e7cb] font-mono tabular-nums">{umkmAds.length}</span>
                </li>
              </ul>
              <p className="text-[11px] text-[#d6b6c0] leading-relaxed">
                Persentase bagi hasil tidak dikirimkan ke draf operasional publik dan tetap
                terkunci di tab <strong className="text-[#f6e7cb]">Big Data &amp; Bagi Hasil</strong>.
              </p>
            </div>
          </div>
        )}

        {/* TAB: Catatan / Log Ringkasan Sesi Admin (Super Admin Only) */}
        {activeTab === 'notes' && isSuperAdmin && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddManualNote}
              className="lg:col-span-5 rounded-2xl border border-[#55162b] bg-[#240611] p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <NotebookPen className="w-5 h-5 text-[#f48fb1]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#f6e7cb]">
                  Tambah Catatan Sesi Admin
                </h2>
              </div>

              <div>
                <label
                  htmlFor="admin-note-title"
                  className="block text-xs font-medium text-[#f8ecec] mb-1.5"
                >
                  Judul Catatan
                </label>
                <input
                  id="admin-note-title"
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Contoh: Arahan shift pagi Vanna Jek"
                  className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-note-cat"
                  className="block text-xs font-medium text-[#f8ecec] mb-1.5"
                >
                  Kategori
                </label>
                <select
                  id="admin-note-cat"
                  value={noteCategory}
                  onChange={(e) => setNoteCategory(e.target.value as AdminNoteCategory)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
                >
                  {NOTE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="admin-note-content"
                  className="block text-xs font-medium text-[#f8ecec] mb-1.5"
                >
                  Isi Catatan / Log Ringkasan
                </label>
                <textarea
                  id="admin-note-content"
                  rows={5}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Catat keputusan rapat, tindak lanjut iklan UMKM, atau catatan operasional..."
                  className="w-full p-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
              >
                <NotebookPen className="w-4 h-4" aria-hidden="true" />
                Simpan Catatan Sesi
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {notes.length === 0 ? (
                <div className="rounded-2xl border border-[#55162b] bg-[#240611] p-10 text-center space-y-2">
                  <NotebookPen className="w-8 h-8 text-[#f48fb1] mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-[#f6e7cb]">
                    Belum ada catatan sesi admin
                  </h3>
                  <p className="text-sm text-[#d6b6c0]">
                    Tambahkan catatan manual di samping atau simpan ringkasan langsung dari AI
                    Asisten Manajemen.
                  </p>
                </div>
              ) : (
                notes.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#55162b] bg-[#240611] p-5 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-[#f48fb1]">
                            {item.category}
                          </span>
                          <span className="font-mono text-[#d6b6c0] tabular-nums">
                            {new Date(item.createdAt).toLocaleString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#f6e7cb]">
                          {item.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        aria-label={`Hapus catatan ${item.title}`}
                        onClick={() => handleDeleteNote(item.id)}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] text-[#d6b6c0] hover:text-[#f48fb1] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-sm text-[#d6b6c0] whitespace-pre-wrap leading-relaxed">
                      {item.content}
                    </p>
                    <div className="text-[11px] text-[#a8828e]">Dicatat oleh: {item.author}</div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB: Ringkasan Operasional */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 rounded-2xl border border-[#55162b] bg-[#240611] overflow-hidden">
              <div className="px-6 py-4 bg-[#2f0916] border-b border-[#55162b]">
                <h2 className="font-display text-base font-bold text-[#f6e7cb]">
                  Unit Layanan ({activeUnits.length} Aktif · {upcomingUnits.length} Persiapan)
                </h2>
              </div>
              <div className="divide-y divide-[#55162b]/70">
                {serviceUnits.map((unit) => (
                  <div
                    key={unit.id}
                    className="px-6 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#f8ecec] truncate">
                        {unit.name}
                      </div>
                      <div className="text-xs text-[#d6b6c0] truncate">{unit.zone}</div>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-semibold ${
                        unit.stage === 'active' ? 'text-[#f48fb1]' : 'text-[#f6e7cb]'
                      }`}
                    >
                      {unit.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl border border-[#55162b] bg-[#240611] overflow-hidden">
                <div className="px-6 py-4 bg-[#2f0916] border-b border-[#55162b]">
                  <h2 className="font-display text-base font-bold text-[#f6e7cb]">
                    Pesanan ZVN Terbaru ({bookings.length})
                  </h2>
                </div>
                {bookings.length === 0 ? (
                  <p className="p-6 text-sm text-[#d6b6c0]">
                    Belum ada pesanan ZVN tercatat pada sesi ini.
                  </p>
                ) : (
                  <div className="divide-y divide-[#55162b]/70">
                    {bookings.slice(0, 6).map((b) => (
                      <div
                        key={b.booking_code}
                        className="px-6 py-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="font-mono text-sm font-bold text-[#f6e7cb]">
                            {b.booking_code}
                          </div>
                          <div className="text-xs text-[#d6b6c0] truncate">
                            {b.address_or_route}
                          </div>
                        </div>
                        <div className="font-mono text-sm text-[#f8ecec] tabular-nums shrink-0">
                          {formatRupiah(b.estimated_total)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-[#55162b] bg-[#240611] overflow-hidden">
                <div className="px-6 py-4 bg-[#2f0916] border-b border-[#55162b]">
                  <h2 className="font-display text-base font-bold text-[#f6e7cb]">
                    Antrean Iklan UMKM ({umkmAds.length})
                  </h2>
                </div>
                {umkmAds.length === 0 ? (
                  <p className="p-6 text-sm text-[#d6b6c0]">
                    Belum ada pengajuan iklan UMKM baru dari Ruang Santai.
                  </p>
                ) : (
                  <div className="divide-y divide-[#55162b]/70">
                    {umkmAds.slice(0, 6).map((ad) => (
                      <div key={ad.id} className="px-6 py-3.5 space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#f8ecec] truncate">
                            {ad.businessName} — {ad.adTitle}
                          </span>
                          <span className="text-xs font-semibold text-[#f48fb1] shrink-0">
                            {ad.status}
                          </span>
                        </div>
                        <div className="text-xs text-[#d6b6c0] truncate">
                          {ad.packageLabel} · {ad.scheduleNote}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: Big Data & Bagi Hasil (zeevanna_revenue_shares) */}
        {activeTab === 'revenue' && (
          <div className="space-y-4">
            <p className="text-sm text-[#d6b6c0]">
              Data diambil khusus dari tabel{' '}
              <code className="font-mono text-xs text-[#f6e7cb]">zeevanna_revenue_shares</code>{' '}
              (terpisah dari ASAS Group) dan tidak pernah ditampilkan ke halaman publik,
              Pelanggan, Mitra, Profil, Ruang Santai, maupun Penyedia Layanan.
            </p>

            {error && (
              <div className="p-4 rounded-xl bg-[#2f0916] border border-[#e11d48]/60 text-sm text-[#f48fb1]">
                {error}
              </div>
            )}

            <div className="bg-[#2f0916] border border-[#55162b] rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#3b0a1a] border-b border-[#55162b] text-xs font-semibold text-[#f6e7cb]">
                    <th className="py-3.5 px-5">Kategori Layanan</th>
                    <th className="py-3.5 px-4">Label Alokasi</th>
                    <th className="py-3.5 px-4 text-right whitespace-nowrap">Persentase</th>
                    <th className="py-3.5 px-4 whitespace-nowrap">Siklus Settlement</th>
                    <th className="py-3.5 px-5">Catatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#55162b]/70">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="py-8 px-5 text-center text-[#d6b6c0]">
                        Memuat data zeevanna_revenue_shares...
                      </td>
                    </tr>
                  ) : rows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 px-5 text-center text-[#d6b6c0]">
                        Belum ada baris alokasi bagi hasil yang tersedia di tabel Supabase
                        zeevanna_revenue_shares.
                      </td>
                    </tr>
                  ) : (
                    rows.map((row) => (
                      <tr key={row.id} className="hover:bg-[#3b0a1a]/50">
                        <td className="py-4 px-5 font-medium text-[#f8ecec]">
                          {row.service_category}
                        </td>
                        <td className="py-4 px-4 text-[#f6e7cb]">{row.allocation_label}</td>
                        <td className="py-4 px-4 text-right font-mono font-bold text-[#f48fb1] tabular-nums whitespace-nowrap">
                          {Number(row.share_percent).toFixed(2)}%
                        </td>
                        <td className="py-4 px-4 text-[#d6b6c0] whitespace-nowrap">
                          {row.settlement_cycle}
                        </td>
                        <td className="py-4 px-5 text-[#d6b6c0]">{row.notes || '-'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
