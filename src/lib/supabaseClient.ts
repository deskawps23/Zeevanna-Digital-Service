import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  AccountRole,
  AuthSession,
  BookingRecord,
  PublicAccountRole,
  RevenueShareRow,
  ServiceInterestRecord,
} from '../types/zeevanna';
import { isExecutiveRole } from '../types/zeevanna';

// Fallback publik proyek zeevanna-studio (publishable key dirancang untuk sisi klien bersama RLS).
const PREVIEW_SUPABASE_URL = 'https://czwatkliqgjzzyffmwsd.supabase.co';
const PREVIEW_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ZudJCe4wev2Em49w1Hdr4w_xchRPlgY';

function cleanEnvValue(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/^['"]|['"]$/g, '').replace(/\/+$/, '');
}

function normalizeSupabaseUrl(raw: string): string {
  const cleaned = cleanEnvValue(raw);
  if (!cleaned) return '';
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'https:') return '';
    return parsed.origin;
  } catch {
    return '';
  }
}

function isValidClientKey(raw: string): boolean {
  const cleaned = cleanEnvValue(raw);
  if (!cleaned || /^sb_secret_/i.test(cleaned)) return false;
  // Format publishable key Supabase baru memiliki panjang penuh >= 40 karakter (hindari nilai terpotong).
  if (/^sb_publishable_/i.test(cleaned)) {
    return cleaned.length >= 40 && /^sb_publishable_[A-Za-z0-9_-]+$/.test(cleaned);
  }
  // Format legacy anon JWT key
  if (/^eyJ/i.test(cleaned)) {
    return cleaned.split('.').length === 3 && cleaned.length >= 80;
  }
  return false;
}

const candidateUrls = [
  normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL as string),
  normalizeSupabaseUrl(import.meta.env.NEXT_PUBLIC_SUPABASE_URL as string),
].filter(Boolean);

const candidateKeys = [
  cleanEnvValue(import.meta.env.VITE_SUPABASE_ANON_KEY),
  cleanEnvValue(import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
].filter(isValidClientKey);

const resolvedUrl = candidateUrls[0] || PREVIEW_SUPABASE_URL;
const resolvedKey = candidateKeys[0] || PREVIEW_SUPABASE_PUBLISHABLE_KEY;

// Cegah penggunaan secret key / service_role secara tidak sengaja di browser.
const isSafePublicKey = isValidClientKey(resolvedKey);

export const supabaseConfigSource: 'env' | 'preview-fallback' | 'invalid' =
  /^https:\/\//i.test(resolvedUrl) && isSafePublicKey
    ? candidateUrls.length > 0 && candidateKeys.length > 0
      ? 'env'
      : 'preview-fallback'
    : 'invalid';

export const SUPABASE_URL = resolvedUrl;
export const isSupabaseConfigured =
  /^https:\/\//i.test(resolvedUrl) && isSafePublicKey;

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(resolvedUrl, resolvedKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;

const LOCAL_KEYS = {
  bookings: 'zeevanna_bookings_v2',
  interests: 'zeevanna_interests_v2',
  session: 'zeevanna_session_v2',
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing restrictions
  }
}

function formatAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email atau kata sandi tidak sesuai.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email Anda belum diverifikasi. Silakan cek kotak masuk email terlebih dahulu.';
  }
  if (lower.includes('already registered')) {
    return 'Email ini sudah terdaftar. Silakan gunakan tab Masuk Akun.';
  }
  if (lower.includes('rate limit')) {
    return 'Terlalu banyak percobaan dalam waktu singkat. Coba beberapa saat lagi.';
  }
  return message;
}

/**
 * Simpan pemesanan ke tabel Supabase `zeevanna_bookings`
 * dengan fallback penyimpanan lokal aman bila request ditolak/offline.
 */
export async function submitZeevannaBooking(
  input: Omit<BookingRecord, 'created_at' | 'sync_source'>
): Promise<{ record: BookingRecord; savedTo: 'supabase' | 'local'; warning?: string }> {
  const createdAt = new Date().toISOString();
  const baseRecord: BookingRecord = {
    ...input,
    zone_area: 'Pilot Zona 1 Kab. Pandeglang',
    settlement_type: 'harian',
    status: 'active',
    created_at: createdAt,
  };

  if (supabase) {
    try {
      const { error } = await supabase.from('zeevanna_bookings').insert({
        booking_code: baseRecord.booking_code,
        customer_name: baseRecord.customer_name,
        whatsapp: baseRecord.whatsapp,
        address_or_route: baseRecord.address_or_route,
        service_category: baseRecord.service_category,
        zone_area: baseRecord.zone_area,
        distance_km: baseRecord.distance_km,
        estimated_total: baseRecord.estimated_total,
        settlement_type: baseRecord.settlement_type,
        status: baseRecord.status,
      });

      if (!error) {
        const stored: BookingRecord = { ...baseRecord, sync_source: 'supabase' };
        const existing = readLocal<BookingRecord[]>(LOCAL_KEYS.bookings, []);
        writeLocal(LOCAL_KEYS.bookings, [stored, ...existing].slice(0, 50));
        return { record: stored, savedTo: 'supabase' };
      }

      const fallbackRecord: BookingRecord = { ...baseRecord, sync_source: 'local' };
      const existing = readLocal<BookingRecord[]>(LOCAL_KEYS.bookings, []);
      writeLocal(LOCAL_KEYS.bookings, [fallbackRecord, ...existing].slice(0, 50));
      return {
        record: fallbackRecord,
        savedTo: 'local',
        warning: `Pesanan tersimpan lokal sementara (Supabase: ${error.message}).`,
      };
    } catch {
      const fallbackRecord: BookingRecord = { ...baseRecord, sync_source: 'local' };
      const existing = readLocal<BookingRecord[]>(LOCAL_KEYS.bookings, []);
      writeLocal(LOCAL_KEYS.bookings, [fallbackRecord, ...existing].slice(0, 50));
      return {
        record: fallbackRecord,
        savedTo: 'local',
        warning: 'Koneksi Supabase belum tersedia; pesanan disimpan lokal dengan aman.',
      };
    }
  }

  const localRecord: BookingRecord = { ...baseRecord, sync_source: 'local' };
  const existing = readLocal<BookingRecord[]>(LOCAL_KEYS.bookings, []);
  writeLocal(LOCAL_KEYS.bookings, [localRecord, ...existing].slice(0, 50));
  return { record: localRecord, savedTo: 'local' };
}

export function loadLocalBookings(): BookingRecord[] {
  return readLocal<BookingRecord[]>(LOCAL_KEYS.bookings, []);
}

/**
 * Simpan minat layanan lanjutan ke tabel Supabase `zeevanna_service_interests`
 * (Cleaning Service, Laundry, PPOB & Pendukung) dengan fallback lokal.
 */
export async function saveZeevannaServiceInterest(
  interestKey: string,
  serviceLabel: string,
  note?: string,
  userId?: string
): Promise<{ record: ServiceInterestRecord; savedTo: 'supabase' | 'local'; warning?: string }> {
  const createdAt = new Date().toISOString();
  const base: ServiceInterestRecord = {
    interest_key: interestKey,
    service_label: serviceLabel,
    note: note?.trim() || undefined,
    created_at: createdAt,
  };

  if (supabase) {
    try {
      const { error } = await supabase.from('zeevanna_service_interests').insert({
        interest_key: base.interest_key,
        service_label: base.service_label,
        note: base.note ?? null,
        user_id: userId ?? null,
      });

      if (!error) {
        const stored: ServiceInterestRecord = { ...base, sync_source: 'supabase' };
        const prev = readLocal<ServiceInterestRecord[]>(LOCAL_KEYS.interests, []);
        writeLocal(LOCAL_KEYS.interests, [stored, ...prev]);
        return { record: stored, savedTo: 'supabase' };
      }

      const localRecord: ServiceInterestRecord = { ...base, sync_source: 'local' };
      const prev = readLocal<ServiceInterestRecord[]>(LOCAL_KEYS.interests, []);
      writeLocal(LOCAL_KEYS.interests, [localRecord, ...prev]);
      return {
        record: localRecord,
        savedTo: 'local',
        warning: error.message,
      };
    } catch {
      // Fall back to local storage below
    }
  }

  const localRecord: ServiceInterestRecord = { ...base, sync_source: 'local' };
  const prev = readLocal<ServiceInterestRecord[]>(LOCAL_KEYS.interests, []);
  writeLocal(LOCAL_KEYS.interests, [localRecord, ...prev]);
  return { record: localRecord, savedTo: 'local' };
}

export function loadLocalServiceInterests(): ServiceInterestRecord[] {
  return readLocal<ServiceInterestRecord[]>(LOCAL_KEYS.interests, []);
}

export function removeLocalServiceInterestKey(interestKey: string): ServiceInterestRecord[] {
  const prev = readLocal<ServiceInterestRecord[]>(LOCAL_KEYS.interests, []);
  const next = prev.filter((item) => item.interest_key !== interestKey);
  writeLocal(LOCAL_KEYS.interests, next);
  return next;
}

/**
 * Autentikasi Daftar Akun (Hanya peran publik: Pelanggan, Mitra, Penyedia Layanan).
 * Peran istimewa (super_admin, cfo) tidak dapat dipilih bebas saat daftar publik.
 */
export async function signUpWithZeevanna(params: {
  name: string;
  email: string;
  password: string;
  role: PublicAccountRole;
}): Promise<{ session?: AuthSession; error?: string; notice?: string }> {
  if (supabase) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: params.email.trim(),
        password: params.password,
        options: {
          data: {
            full_name: params.name.trim(),
            requested_role: params.role,
          },
        },
      });

      if (error) {
        return { error: formatAuthError(error.message) };
      }

      if (data.user && data.session) {
        // Insert into separated zeevanna_profiles table (strictly separate from ASAS Group)
        await supabase.from('zeevanna_profiles').upsert(
          {
            user_id: data.user.id,
            full_name: params.name.trim(),
            email: params.email.trim(),
            role: params.role,
          },
          { onConflict: 'user_id' }
        );
      }

      if (!data.session) {
        return {
          notice:
            'Pendaftaran berhasil dikirim ke Supabase. Silakan cek email verifikasi sebelum masuk.',
        };
      }

      const authSession: AuthSession = {
        userId: data.user?.id,
        name: params.name.trim(),
        contact: params.email.trim(),
        role: params.role,
        signedInAt: new Date().toISOString(),
        source: 'supabase',
      };
      writeLocal(LOCAL_KEYS.session, authSession);
      return { session: authSession };
    } catch {
      return { error: 'Tidak dapat terhubung ke layanan akun Supabase saat ini.' };
    }
  }

  return {
    error: 'Konfigurasi Supabase belum valid. Periksa URL dan publishable key proyek.',
  };
}

/**
 * Autentikasi Masuk Akun (Pelanggan, Mitra, Penyedia Layanan, Super Admin, CFO).
 * Peran sebenarnya untuk Super Admin & CFO diverifikasi dari tabel `zeevanna_profiles` di Supabase.
 */
export async function signInWithZeevanna(params: {
  email: string;
  password: string;
  selectedRole: AccountRole;
}): Promise<{ session?: AuthSession; error?: string; notice?: string }> {
  if (supabase) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: params.email.trim(),
        password: params.password,
      });

      if (error || !data.user) {
        return {
          error: error ? formatAuthError(error.message) : 'Email atau kata sandi tidak sesuai.',
        };
      }

      // Fetch verified role from zeevanna_profiles (enforced by Supabase RLS)
      const { data: profile } = await supabase
        .from('zeevanna_profiles')
        .select('full_name, role')
        .eq('user_id', data.user.id)
        .maybeSingle();

      // Pastikan baris profil publik tersinkron bila user baru pertama kali masuk setelah verifikasi email
      if (!profile && !isExecutiveRole(params.selectedRole)) {
        const defaultName =
          (data.user.user_metadata?.full_name as string | undefined) ||
          params.email.split('@')[0];
        await supabase.from('zeevanna_profiles').upsert(
          {
            user_id: data.user.id,
            full_name: defaultName,
            email: data.user.email || params.email.trim(),
            role: params.selectedRole,
          },
          { onConflict: 'user_id' }
        );
      }

      const verifiedRole = (profile?.role as AccountRole | undefined) ?? 'pelanggan';

      if (isExecutiveRole(params.selectedRole) && !isExecutiveRole(verifiedRole)) {
        await supabase.auth.signOut();
        return {
          error:
            'Akun ini belum terdaftar dengan peran Super Admin atau CFO terverifikasi di tabel zeevanna_profiles.',
        };
      }

      const displayName =
        (profile?.full_name as string | undefined) ||
        (data.user.user_metadata?.full_name as string | undefined) ||
        params.email.split('@')[0];

      const authSession: AuthSession = {
        userId: data.user.id,
        name: displayName,
        contact: params.email.trim(),
        role: verifiedRole,
        signedInAt: new Date().toISOString(),
        source: 'supabase',
      };
      writeLocal(LOCAL_KEYS.session, authSession);
      return { session: authSession };
    } catch {
      return { error: 'Gagal menghubungi server autentikasi Supabase.' };
    }
  }

  return {
    error: 'Konfigurasi Supabase belum valid. Periksa URL dan publishable key proyek.',
  };
}

export async function signOutZeevanna(): Promise<void> {
  if (supabase) {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore network sign-out errors and clear local session
    }
  }
  try {
    window.localStorage.removeItem(LOCAL_KEYS.session);
  } catch {
    // Ignore storage errors
  }
}

export function loadLocalSession(): AuthSession | null {
  return readLocal<AuthSession | null>(LOCAL_KEYS.session, null);
}

export async function hydrateSupabaseSession(): Promise<AuthSession | null> {
  if (!supabase) return loadLocalSession();
  try {
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    if (!user) return null;

    const { data: profile } = await supabase
      .from('zeevanna_profiles')
      .select('full_name, role, email')
      .eq('user_id', user.id)
      .maybeSingle();

    const verifiedRole = (profile?.role as AccountRole | undefined) ?? 'pelanggan';
    const hydrated: AuthSession = {
      userId: user.id,
      name:
        (profile?.full_name as string | undefined) ||
        (user.user_metadata?.full_name as string | undefined) ||
        user.email?.split('@')[0] ||
        'Pengguna Zeevanna',
      contact: (profile?.email as string | undefined) || user.email || '',
      role: verifiedRole,
      signedInAt: new Date().toISOString(),
      source: 'supabase',
    };
    writeLocal(LOCAL_KEYS.session, hydrated);
    return hydrated;
  } catch {
    return loadLocalSession();
  }
}

/**
 * Ambil access token sesi Supabase aktif untuk diverifikasi di route server.
 */
export async function getSupabaseAccessToken(): Promise<string | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token ?? null;
  } catch {
    return null;
  }
}

/**
 * Ambil data persentase bagi hasil HANYA dari tabel `zeevanna_revenue_shares`
 * untuk peran terverifikasi `super_admin` atau `cfo`.
 * Tidak pernah dipanggil pada halaman publik, Pelanggan, Mitra, maupun Penyedia Layanan.
 */
export async function fetchProtectedRevenueShares(
  session: AuthSession | null
): Promise<{ rows: RevenueShareRow[]; error?: string }> {
  if (!session || !isExecutiveRole(session.role) || session.source !== 'supabase') {
    return {
      rows: [],
      error: 'Akses terbatas khusus akun Supabase terverifikasi Super Admin atau CFO.',
    };
  }

  if (!supabase) {
    return { rows: [], error: 'Koneksi Supabase belum aktif.' };
  }

  try {
    const { data, error } = await supabase
      .from('zeevanna_revenue_shares')
      .select('id, service_category, allocation_label, share_percent, settlement_cycle, notes')
      .order('service_category', { ascending: true });

    if (error) {
      return {
        rows: [],
        error: 'Tidak diizinkan membaca zeevanna_revenue_shares atau tabel belum dibuat.',
      };
    }

    return { rows: (data as RevenueShareRow[]) ?? [] };
  } catch {
    return { rows: [], error: 'Gagal mengambil data dari Supabase.' };
  }
}
