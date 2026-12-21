export const PANDEGLANG_CENTER = {
  lat: -6.3088,
  lng: 106.1056,
  nama: "Kabupaten Pandeglang",
  bounds: {
    north: -6.10,
    south: -6.95,
    east: 106.30,
    west: 105.70,
  },
};

export function hitungJarakKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function estimasiTarif(jarakKm: number): number {
  const dasar = 6000;
  if (jarakKm <= 3) return dasar;
  return dasar + Math.ceil(jarakKm - 3) * 2500;
}
