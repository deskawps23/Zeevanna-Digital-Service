export type PageId =
  | 'utama'
  | 'pelanggan'
  | 'mitra'
  | 'ruang-santai'
  | 'penyedia'
  | 'notif'
  | 'profil'
  | 'big-data';

export type NotificationCategory =
  | 'pesanan'
  | 'minat'
  | 'operasional'
  | 'lokasi'
  | 'iklan';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  createdAt: string;
  read: boolean;
  targetPage?: PageId;
}

export interface SavedLocation {
  label: string;
  lat?: number;
  lng?: number;
  source: 'gps' | 'manual';
  updatedAt: string;
}

export type PublicAccountRole = 'pelanggan' | 'mitra' | 'penyedia';
export type ExecutiveRole = 'super_admin' | 'cfo';
export type AccountRole = PublicAccountRole | ExecutiveRole;

export type CustomerServiceTab =
  | 'jek'
  | 'setrika'
  | 'pijat'
  | 'birapi'
  | 'belanja'
  | 'gasha'
  | 'iampay';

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

export interface UmkmAdSubmission {
  id: string;
  businessName: string;
  businessType: string;
  packageLabel: string;
  scheduleNote: string;
  adTitle: string;
  adCopy: string;
  contactOrLink?: string;
  estimatedFee: number;
  status: 'Menunggu Kurasi' | 'Terjadwal';
  createdAt: string;
  syncSource: 'supabase' | 'local';
}

export type AdminNoteCategory = 'Operasional' | 'Layanan' | 'Iklan UMKM' | 'Arahan Tim';

export interface AdminSessionNote {
  id: string;
  title: string;
  category: AdminNoteCategory;
  content: string;
  author: string;
  createdAt: string;
}

export interface AdminAssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
}

export function isExecutiveRole(role?: AccountRole | null): role is ExecutiveRole {
  return role === 'super_admin' || role === 'cfo';
}
