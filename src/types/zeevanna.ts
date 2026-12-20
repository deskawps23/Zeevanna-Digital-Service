export type PageId =
  | 'utama'
  | 'pelanggan'
  | 'mitra'
  | 'ruang-santai'
  | 'penyedia'
  | 'big-data'
  | 'legal-compliance'
  | 'layanan-aduan';

export type PublicAccountRole = 'pelanggan' | 'mitra' | 'penyedia';
export type ExecutiveRole = 'super_admin' | 'cfo';
export type AccountRole = PublicAccountRole | ExecutiveRole;

export interface AuthSession {
  userId?: string;
  name: string;
  contact: string;
  role: AccountRole;
  signedInAt: string;
  source: 'supabase' | 'local';
}

export interface BookingRecord {
  booking_code: string;
  customer_name: string;
  whatsapp: string;
  address_or_route: string;
  service_category: 'zeevanna_jek' | 'setrika_uap';
  zone_area: string;
  distance_km: number;
  estimated_total: number;
  settlement_type: 'harian';
  status: 'active';
  notes?: string;
  created_at: string;
  sync_source?: 'supabase' | 'local';
}

export interface ServiceInterestRecord {
  id?: string;
  interest_key: string;
  service_label: string;
  note?: string;
  created_at: string;
  sync_source?: 'supabase' | 'local';
}

export interface RevenueShareRow {
  id: string;
  service_category: string;
  allocation_label: string;
  share_percent: number;
  settlement_cycle: string;
  notes?: string;
}

export type SettlementStatus = 'Terjadwal' | 'Selesai Settlement';

export interface MitraTripLog {
  id: string;
  date: string;
  route: string;
  serviceMode: 'Ojek Penumpang' | 'Kirim Paket' | 'Titip Beli';
  distanceKm: number;
  grossAmount: number;
  status: SettlementStatus;
}

export type ServiceUnitStatus =
  | 'Aktif'
  | 'Dijeda Sementara'
  | 'Tahap Persiapan'
  | 'Uji Coba Internal'
  | 'Siap Rilis';

export interface ServiceUnitRecord {
  id: string;
  name: string;
  category: string;
  zone: string;
  hours: string;
  note: string;
  status: ServiceUnitStatus;
  stage: 'active' | 'upcoming';
}

export interface UpcomingInterestOption {
  id: string;
  serviceLabel: string;
  title: string;
  summary: string;
  targetArea: string;
}

export function isExecutiveRole(role?: AccountRole | null): role is ExecutiveRole {
  return role === 'super_admin' || role === 'cfo';
}

export interface ComplaintRecord {
  id: string;
  ticket_code: string;
  reporter_role: 'pelanggan' | 'mitra' | 'penyedia';
  reporter_name: string;
  contact: string;
  service_unit: string;
  area_zone: string;
  summary: string;
  status: 'active';
  created_at: string;
}
