export type ZeevannaBookingStatus = 'active' | 'pending' | 'completed' | 'cancelled';
export type ZeevannaLocationSource = 'gps' | 'manual' | 'default';
export type ZeevannaSettlementType = 'harian' | 'standar';

export interface ZeevannaServiceConfig {
  service_key: string;
  service_name: string;
  unit_label: 'kg' | 'km' | 'unit';
  base_fee: number;
  rate_per_unit: number;
  min_units: number;
  settlement_type: ZeevannaSettlementType;
  zone_label: string;
}

export interface ZeevannaBookingInput {
  booking_code: string;
  service_key: string;
  service_name: string;
  customer_name: string;
  customer_phone: string;
  weight_kg: number | null;
  distance_km: number | null;
  estimated_total: number;
  address_text: string;
  latitude: number | null;
  longitude: number | null;
  location_source: ZeevannaLocationSource;
  zone_label: string;
  settlement_type: ZeevannaSettlementType;
  status: ZeevannaBookingStatus;
}

export interface ZeevannaBookingRecord extends ZeevannaBookingInput {
  id?: string;
  created_at?: string;
  synced_to_cloud?: boolean;
}

export type PageId =
  | 'beranda'
  | 'teras'
  | 'pelanggan'
  | 'ruang-santai'
  | 'notif'
  | 'profil'
  | 'mitra'
  | 'penyedia'
  | 'big-data';

export type ZeevannaRole =
  | 'super_admin'
  | 'cfo'
  | 'admin'
  | 'mitra'
  | 'provider'
  | 'pelanggan'
  | string;

export function isExecutiveRole(role?: string | null): boolean {
  const normalized = String(role || '')
    .trim()
    .toLowerCase();
  return normalized === 'super_admin' || normalized === 'cfo';
}
