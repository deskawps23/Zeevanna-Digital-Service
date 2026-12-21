import {
  ZeevannaBookingInput,
  ZeevannaBookingRecord,
  ZeevannaLocationSource,
  ZeevannaSettlementType,
} from '../types/zeevanna';

const LOCAL_BOOKINGS_KEY = 'zeevanna_pending_bookings_v1';

function toSafeNumberOrNull(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value.replace(',', '.'));
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function normalizeSettlementType(
  serviceKey: string,
  settlement?: string
): ZeevannaSettlementType {
  if (serviceKey === 'vanna_jek' || settlement === 'harian') {
    return 'harian';
  }
  return 'standar';
}

function normalizeLocationSource(source?: string): ZeevannaLocationSource {
  if (source === 'gps' || source === 'manual') return source;
  return 'default';
}

export function normalizeBookingPayload(
  raw: Partial<ZeevannaBookingInput> & {
    booking_code: string;
    service_key: string;
    service_name: string;
    customer_name: string;
    customer_phone: string;
    estimated_total: number;
    address_text: string;
  }
): ZeevannaBookingInput {
  const serviceKey = raw.service_key.trim();
  const cleanPhone = raw.customer_phone.replace(/[^\d+]/g, '');

  return {
    booking_code: raw.booking_code.trim(),
    service_key: serviceKey,
    service_name: raw.service_name.trim(),
    customer_name: raw.customer_name.trim(),
    customer_phone: cleanPhone,
    weight_kg: toSafeNumberOrNull(raw.weight_kg),
    distance_km: toSafeNumberOrNull(raw.distance_km),
    estimated_total: Math.max(0, Math.round(Number(raw.estimated_total) || 0)),
    address_text: raw.address_text.trim(),
    latitude: toSafeNumberOrNull(raw.latitude),
    longitude: toSafeNumberOrNull(raw.longitude),
    location_source: normalizeLocationSource(raw.location_source),
    zone_label: (raw.zone_label || 'Pilot Zona 1 · Kab. Pandeglang').trim(),
    settlement_type: normalizeSettlementType(serviceKey, raw.settlement_type),
    status: raw.status || 'active',
  };
}

export function saveLocalBookingFallback(record: ZeevannaBookingRecord): void {
  if (typeof window === 'undefined') return;
  try {
    const existingRaw = window.localStorage.getItem(LOCAL_BOOKINGS_KEY);
    const existing: ZeevannaBookingRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    const filtered = existing.filter((item) => item.booking_code !== record.booking_code);
    filtered.unshift(record);
    window.localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(filtered.slice(0, 50)));
  } catch {
    // Abaikan jika storage penuh atau diblokir
  }
}

export function readLocalBookingFallback(): ZeevannaBookingRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_BOOKINGS_KEY);
    return raw ? (JSON.parse(raw) as ZeevannaBookingRecord[]) : [];
  } catch {
    return [];
  }
}

export function extractCoordsPair(source: any): { lat: number; lng: number } | null {
  if (!source || typeof source !== 'object') return null;
  const latRaw = source.latitude ?? source.lat ?? source.pickup_lat ?? null;
  const lngRaw = source.longitude ?? source.lng ?? source.pickup_lng ?? null;
  const lat = typeof latRaw === 'number' ? latRaw : Number(latRaw);
  const lng = typeof lngRaw === 'number' ? lngRaw : Number(lngRaw);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat === 0 && lng === 0) return null;
  return { lat, lng };
}

export function buildPickupTrackingMapsUrl(source: any): string {
  const pair = extractCoordsPair(source);
  if (pair) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${pair.lat},${pair.lng}`
    )}`;
  }
  const addressText = String(
    source?.address_text || source?.address_or_route || 'Pilot Zona 1 Kabupaten Pandeglang'
  ).trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`;
}

export function readLocalSyncedBookings(): ZeevannaBookingRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_BOOKINGS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as ZeevannaBookingRecord[]) : [];
  } catch {
    return [];
  }
}

export function updateBookingPartnerTracking(
  bookingCodeOrId: string,
  patch: Partial<ZeevannaBookingRecord> & { tracking_note?: string }
): ZeevannaBookingRecord[] {
  const current = readLocalSyncedBookings();
  const updated = current.map((item) => {
    const isMatch =
      item.booking_code === bookingCodeOrId || item.id === bookingCodeOrId;
    if (!isMatch) return item;
    return {
      ...item,
      ...patch,
      status: patch.status || item.status || 'active',
    };
  });

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(updated));
    } catch {
      // Abaikan jika storage tidak tersedia
    }
  }

  return updated;
}
