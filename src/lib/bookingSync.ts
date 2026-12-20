export interface SyncedBooking {
  booking_code: string;
  customer_name?: string;
  whatsapp?: string;
  service_category?: string;
  address_or_route?: string;
  zone_area?: string;
  distance_km?: number;
  estimated_total?: number;
  settlement_type?: string;
  status?: string;
  pickup_coords?: string;
  dropoff_coords?: string;
  partner_coords?: string;
  partner_updated_at?: string;
  created_at?: string;
  sync_source?: string;
}

const BOOKINGS_KEY = 'zeevanna_bookings_v1';

export function readLocalSyncedBookings(): SyncedBooking[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeLocalSyncedBookings(items: SyncedBooking[]): void {
  try {
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event('storage'));
  } catch {
    // Abaikan jika storage dibatasi
  }
}

export function updateBookingPartnerTracking(
  bookingCode: string,
  patch: Partial<SyncedBooking>
): SyncedBooking[] {
  const current = readLocalSyncedBookings();
  const next = current.map((item) =>
    item.booking_code === bookingCode
      ? { ...item, ...patch, partner_updated_at: new Date().toISOString() }
      : item
  );
  writeLocalSyncedBookings(next);
  return next;
}

export function extractCoordsPair(routeText?: string): { pickup: string; dropoff: string } {
  if (!routeText) return { pickup: '', dropoff: '' };
  const matches = routeText.match(/-?\d+\.\d+\s*,\s*-?\d+\.\d+/g) || [];
  return {
    pickup: matches[0] ? matches[0].replace(/\s+/g, '') : '',
    dropoff: matches[1] ? matches[1].replace(/\s+/g, '') : '',
  };
}

export function buildPickupTrackingMapsUrl(booking: SyncedBooking): string {
  const extracted = extractCoordsPair(booking.address_or_route);
  const pickup = (booking.pickup_coords || extracted.pickup || '').trim();
  const dropoff = (booking.dropoff_coords || extracted.dropoff || '').trim();
  const partner = (booking.partner_coords || '').trim();

  if (partner && pickup) {
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(partner)}&destination=${encodeURIComponent(pickup)}`;
  }
  if (pickup && dropoff) {
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(pickup)}&destination=${encodeURIComponent(dropoff)}`;
  }
  if (pickup) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pickup)}`;
  }
  const fallbackQuery = booking.address_or_route || booking.zone_area || 'Pandeglang, Banten';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackQuery)}`;
}
