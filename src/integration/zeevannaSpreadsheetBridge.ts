export interface ZeevannaInterestPayload {
  serviceKey: string;
  serviceName: string;
  zone?: string;
  note?: string;
  source?: string;
}

export interface ZeevannaBookingPayload {
  bookingCode: string;
  serviceUnit: string;
  weightKg?: number;
  distanceKm?: number;
  zone?: string;
  estimatedTotal?: number;
  note?: string;
}

const STORAGE_KEYS = {
  interests: 'zeevanna_service_interests_v1',
  bookings: 'zeevanna_bookings_log_v1',
};

function readList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items.slice(-200)));
  } catch {
    // Abaikan jika penyimpanan lokal diblokir
  }
}

async function postToZeevannaSheet(record: Record<string, unknown>): Promise<boolean> {
  const endpoint = (import.meta.env.VITE_ZEEVANNA_SHEET_WEBHOOK_URL as string | undefined)?.trim();
  const spreadsheetId = (import.meta.env.VITE_ZEEVANNA_SPREADSHEET_ID as string | undefined)?.trim();

  if (!endpoint) {
    return false;
  }

  const body = JSON.stringify({
    brand: 'Zeevanna Digital & Service',
    spreadsheetId: spreadsheetId || undefined,
    recordedAt: new Date().toISOString(),
    ...record,
  });

  const isAppsScript = /script\.google\.com\/macros\/s\//i.test(endpoint);

  try {
    if (isAppsScript) {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body,
      });
      return true;
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function createBookingCode(prefix = 'ZV'): string {
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(2, 12);
  const rand = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${stamp}-${rand}`;
}

export async function recordServiceInterest(payload: ZeevannaInterestPayload) {
  const entry = {
    type: 'service_interest',
    zone: 'Pilot Zona 1 - Kab. Pandeglang',
    source: 'deskawpsid.web.app',
    createdAt: new Date().toISOString(),
    ...payload,
  };

  const current = readList<typeof entry>(STORAGE_KEYS.interests);
  current.push(entry);
  writeList(STORAGE_KEYS.interests, current);

  const synced = await postToZeevannaSheet(entry);
  return { entry, synced, totalLocal: current.length };
}

export async function recordBookingEntry(payload: ZeevannaBookingPayload) {
  const entry = {
    type: 'booking_entry',
    zone: 'Pilot Zona 1 - Kab. Pandeglang',
    source: 'deskawpsid.web.app',
    createdAt: new Date().toISOString(),
    ...payload,
  };

  const current = readList<typeof entry>(STORAGE_KEYS.bookings);
  current.push(entry);
  writeList(STORAGE_KEYS.bookings, current);

  const synced = await postToZeevannaSheet(entry);
  return { entry, synced, totalLocal: current.length };
}
