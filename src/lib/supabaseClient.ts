import { createClient } from '@supabase/supabase-js';
import { ZeevannaBookingInput, ZeevannaBookingRecord } from '../types/zeevanna';
import { normalizeBookingPayload, saveLocalBookingFallback } from './bookingSync';

const supabaseUrl = String(import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

export async function insertBookingToSupabase(
  rawInput: ZeevannaBookingInput
): Promise<{ ok: boolean; record: ZeevannaBookingRecord; errorMessage?: string }> {
  const payload = normalizeBookingPayload(rawInput);

  if (!isSupabaseConfigured) {
    const localRecord: ZeevannaBookingRecord = {
      ...payload,
      created_at: new Date().toISOString(),
      synced_to_cloud: false,
    };
    saveLocalBookingFallback(localRecord);
    return {
      ok: false,
      record: localRecord,
      errorMessage: 'Konfigurasi Supabase belum diatur, pesanan disimpan ke antrean lokal.',
    };
  }

  const { data, error } = await supabase
    .from('zeevanna_bookings')
    .insert([
      {
        booking_code: payload.booking_code,
        service_key: payload.service_key,
        service_name: payload.service_name,
        customer_name: payload.customer_name,
        customer_phone: payload.customer_phone,
        weight_kg: payload.weight_kg,
        distance_km: payload.distance_km,
        estimated_total: payload.estimated_total,
        address_text: payload.address_text,
        latitude: payload.latitude,
        longitude: payload.longitude,
        location_source: payload.location_source,
        zone_label: payload.zone_label,
        settlement_type: payload.settlement_type,
        status: payload.status,
      },
    ])
    .select()
    .single();

  if (error || !data) {
    const fallbackRecord: ZeevannaBookingRecord = {
      ...payload,
      created_at: new Date().toISOString(),
      synced_to_cloud: false,
    };
    saveLocalBookingFallback(fallbackRecord);
    return {
      ok: false,
      record: fallbackRecord,
      errorMessage: error?.message || 'Gagal menyimpan ke Supabase, tersimpan di antrean lokal.',
    };
  }

  const syncedRecord: ZeevannaBookingRecord = {
    ...payload,
    ...data,
    synced_to_cloud: true,
  };

  return { ok: true, record: syncedRecord };
}
const LOCAL_SESSION_KEY = "zeevanna_session_v1";
const LOCAL_INTERESTS_KEY = "zeevanna_service_interests_v1";
const LOCAL_BOOKINGS_LIST_KEY = "zeevanna_bookings_list_v1";

export async function hydrateSupabaseSession() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (!error && data?.session) {
      return data.session;
    }
  } catch {
    // Abaikan dan gunakan fallback sesi lokal
  }
  return loadLocalSession();
}

export function loadLocalSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LOCAL_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loadLocalBookings() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_BOOKINGS_LIST_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    const pendingRaw = window.localStorage.getItem("zeevanna_pending_bookings_v1");
    return pendingRaw ? JSON.parse(pendingRaw) : [];
  } catch {
    return [];
  }
}

export function loadLocalServiceInterests() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_INTERESTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function removeLocalServiceInterestKey(interestKey: string) {
  if (typeof window === "undefined") return;
  try {
    const current = loadLocalServiceInterests();
    const next = Array.isArray(current)
      ? current.filter((item: any) => (item?.service_key || item?.key || item) !== interestKey)
      : [];
    window.localStorage.setItem(LOCAL_INTERESTS_KEY, JSON.stringify(next));
  } catch {
    // Abaikan jika storage tidak tersedia
  }
}

export async function saveZeevannaServiceInterest(payload: {
  service_key?: string;
  service_name?: string;
  customer_note?: string;
  zone_label?: string;
  [key: string]: any;
}) {
  const record = {
    service_key: String(payload?.service_key || "be_laundry").trim(),
    service_name: String(payload?.service_name || "Jasa Laundry (Be Laundry)").trim(),
    customer_note: String(payload?.customer_note || "").trim(),
    zone_label: String(payload?.zone_label || "Pilot Zona 1 · Kab. Pandeglang").trim(),
    created_at: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      const current = loadLocalServiceInterests();
      const next = Array.isArray(current) ? [record, ...current] : [record];
      window.localStorage.setItem(LOCAL_INTERESTS_KEY, JSON.stringify(next.slice(0, 50)));
    } catch {
      // Abaikan jika storage penuh
    }
  }

  if (isSupabaseConfigured) {
    try {
      await supabase.from("zeevanna_service_interests").insert([record]);
    } catch {
      // Fallback lokal sudah tersimpan aman
    }
  }

  return { ok: true, data: record };
}

export async function signOutZeevanna() {
  try {
    await supabase.auth.signOut();
  } catch {
    // Abaikan error signOut jaringan
  }
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(LOCAL_SESSION_KEY);
    } catch {
      // Abaikan
    }
  }
}

export async function submitZeevannaBooking(
  rawInput: Partial<ZeevannaBookingInput> & {
    booking_code?: string;
    service_key: string;
    service_name: string;
    customer_name: string;
    customer_phone: string;
    estimated_total: number;
    address_text: string;
  }
) {
  const generatedCode =
    String(rawInput?.booking_code || '').trim() ||
    `ZVN-${Date.now().toString().slice(-6)}`;

  const payload = normalizeBookingPayload({
    ...rawInput,
    booking_code: generatedCode,
    status: 'active',
    settlement_type:
      rawInput.service_key === 'vanna_jek' ? 'harian' : rawInput.settlement_type || 'standar',
  });

  return insertBookingToSupabase(payload);
}

export async function fetchProtectedRevenueShares(role?: string | null) {
  const normalized = String(role || '')
    .trim()
    .toLowerCase();
  if (normalized !== 'super_admin' && normalized !== 'cfo') {
    return {
      authorized: false,
      rows: [],
      error: 'Akses rincian bagi hasil hanya untuk Super Admin dan CFO terverifikasi.',
    };
  }

  if (!isSupabaseConfigured) {
    return {
      authorized: true,
      rows: [],
      error: null,
    };
  }

  const { data, error } = await supabase
    .from('zeevanna_revenue_shares')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return {
      authorized: true,
      rows: [],
      error: error.message,
    };
  }

  return {
    authorized: true,
    rows: Array.isArray(data) ? data : [],
    error: null,
  };
}

export async function signInWithZeevanna(params: {
  email?: string;
  password?: string;
  role?: string;
  fullName?: string;
  phone?: string;
}) {
  const email = String(params?.email || '').trim();
  const password = String(params?.password || '').trim();
  const requestedRole = String(params?.role || 'pelanggan').trim().toLowerCase();
  const safeRole =
    requestedRole === 'super_admin' || requestedRole === 'cfo'
      ? 'pelanggan'
      : requestedRole;

  if (isSupabaseConfigured && email && password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (!error && data?.user) {
        const sessionObj = {
          user: {
            id: data.user.id,
            email: data.user.email || email,
            fullName:
              params?.fullName ||
              data.user.user_metadata?.full_name ||
              email.split('@')[0] ||
              'Pengguna Zeevanna',
            phone: params?.phone || data.user.user_metadata?.phone || '',
            role: data.user.user_metadata?.role || safeRole,
          },
          loggedInAt: new Date().toISOString(),
        };
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionObj));
        }
        return { ok: true, session: sessionObj, error: null };
      }
    } catch {
      // Lanjut ke fallback sesi lokal bila offline
    }
  }

  const fallbackSession = {
    user: {
      id: `local-${Date.now()}`,
      email: email || 'pengguna@zeevanna.local',
      fullName: params?.fullName || (email ? email.split('@')[0] : 'Pengguna Zeevanna'),
      phone: params?.phone || '',
      role: safeRole,
    },
    loggedInAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(fallbackSession));
    } catch {
      // Abaikan jika storage diblokir
    }
  }

  return { ok: true, session: fallbackSession, error: null };
}

export async function signUpWithZeevanna(params: {
  email?: string;
  password?: string;
  fullName?: string;
  phone?: string;
  role?: string;
}) {
  const email = String(params?.email || '').trim();
  const password = String(params?.password || '').trim();
  const requestedRole = String(params?.role || 'pelanggan').trim().toLowerCase();
  // Pendaftaran publik dibatasi hanya untuk pelanggan, mitra, dan penyedia layanan
  const publicRole =
    requestedRole === 'mitra' || requestedRole === 'provider'
      ? requestedRole
      : 'pelanggan';

  if (isSupabaseConfigured && email && password) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: params?.fullName || email.split('@')[0] || 'Pengguna Zeevanna',
            phone: params?.phone || '',
            role: publicRole,
          },
        },
      });
      if (!error && data?.user) {
        const sessionObj = {
          user: {
            id: data.user.id,
            email: data.user.email || email,
            fullName: params?.fullName || email.split('@')[0] || 'Pengguna Zeevanna',
            phone: params?.phone || '',
            role: publicRole,
          },
          loggedInAt: new Date().toISOString(),
        };
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionObj));
        }
        return { ok: true, session: sessionObj, error: null };
      }
    } catch {
      // Fallback ke sesi lokal
    }
  }

  const localSession = {
    user: {
      id: `local-${Date.now()}`,
      email: email || 'anggota@zeevanna.local',
      fullName: params?.fullName || (email ? email.split('@')[0] : 'Anggota Zeevanna'),
      phone: params?.phone || '',
      role: publicRole,
    },
    loggedInAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(localSession));
    } catch {
      // Abaikan
    }
  }

  return { ok: true, session: localSession, error: null };
}

export const supabaseClient = supabase;
