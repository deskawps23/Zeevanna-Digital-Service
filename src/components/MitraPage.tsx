import { MitraOrderBoard } from './MitraOrderBoard';
import { useState, type FormEvent } from 'react';
import { Plus, CheckCircle2, Clock } from 'lucide-react';
import { formatRupiah } from '../data/zeevannaData';
import type { MitraTripLog } from '../types/zeevanna';

interface MitraPageProps {
  logs: MitraTripLog[];
  onAddLog: (log: MitraTripLog) => void;
  onToggleSettlement: (id: string) => void;
}

export function MitraPage({ logs, onAddLog, onToggleSettlement }: MitraPageProps) {
  const [route, setRoute] = useState('');
  const [serviceMode, setServiceMode] = useState<MitraTripLog['serviceMode']>('Ojek Penumpang');
  const [distanceKm, setDistanceKm] = useState<number>(4);
  const [filterStatus, setFilterStatus] = useState<'all' | 'Terjadwal' | 'Selesai Settlement'>('all');
  const [error, setError] = useState('');

  const baseFare =
    serviceMode === 'Ojek Penumpang' ? 6000 : serviceMode === 'Kirim Paket' ? 8000 : 10000;
  const extraKm = Math.max(0, distanceKm - 3);
  const calculatedFare = baseFare + extraKm * 2500;

  const filteredLogs =
    filterStatus === 'all' ? logs : logs.filter((l) => l.status === filterStatus);

  const totalTrips = logs.length;
  const totalNominal = logs.reduce((acc, item) => acc + item.grossAmount, 0);
  const pendingCount = logs.filter((item) => item.status === 'Terjadwal').length;
  const settledNominal = logs
    .filter((item) => item.status === 'Selesai Settlement')
    .reduce((acc, item) => acc + item.grossAmount, 0);

  const handleAddTrip = (e: FormEvent) => {
    e.preventDefault();
    const cleanRoute = route.trim();
    if (cleanRoute.length < 4) {
      setError('Masukkan rute perjalanan (contoh: Majasari → Pandeglang Kota).');
      return;
    }
    setError('');
    const today = new Date().toISOString().slice(0, 10);
    onAddLog({
      id: `trp-${Date.now()}`,
      date: today,
      route: cleanRoute,
      serviceMode,
      distanceKm,
      grossAmount: calculatedFare,
      status: 'Terjadwal',
    });
    setRoute('');
  };

  return (
    <div className="py-12 lg:py-16 bg-[#1c050d]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading + Notice */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#f48fb1] mb-2">
              Halaman Mitra · Zeevanna Jek
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f8ecec]">
              Workspace Tarif Jarak &amp; Settlement Harian
            </h1>
            <p className="text-sm sm:text-base text-[#d6b6c0] mt-2 leading-relaxed">
              Pantau estimasi tarif perjalanan berbasis jarak dan pencatatan settlement harian secara ringkas.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#2f0916] border border-[#55162b] max-w-md text-xs text-[#d6b6c0] leading-relaxed">
            <div className="font-semibold text-[#f6e7cb] mb-1">
              Pemisahan Pencatatan Operasional
            </div>
            Seluruh pencatatan perjalanan dan settlement harian mitra Zeevanna Jek dikelola{' '}
            <span className="text-[#f8ecec] font-medium">terpisah dari pembukuan ASAS Group</span>.
            Rincian ketentuan kerja sama internal tidak ditampilkan di halaman publik.
          </div>
        </div>

        {/* Summary KPIs (Tanpa persentase bagi hasil) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#2f0916] border border-[#55162b] rounded-xl p-5">
            <div className="text-xs text-[#d6b6c0]">Total Perjalanan Tercatat</div>
            <div className="font-display text-2xl font-bold text-[#f6e7cb] tabular-nums mt-1">
              {totalTrips} Trip
            </div>
          </div>
          <div className="bg-[#2f0916] border border-[#55162b] rounded-xl p-5">
            <div className="text-xs text-[#d6b6c0]">Nilai Bruto Operasional</div>
            <div className="font-display text-2xl font-bold text-[#f8ecec] font-mono tabular-nums mt-1">
              {formatRupiah(totalNominal)}
            </div>
          </div>
          <div className="bg-[#2f0916] border border-[#55162b] rounded-xl p-5">
            <div className="text-xs text-[#d6b6c0]">Selesai Settlement Harian</div>
            <div className="font-display text-2xl font-bold text-[#f48fb1] font-mono tabular-nums mt-1">
              {formatRupiah(settledNominal)}
            </div>
          </div>
          <div className="bg-[#2f0916] border border-[#55162b] rounded-xl p-5">
            <div className="text-xs text-[#d6b6c0]">Menunggu Settlement</div>
            <div className="font-display text-2xl font-bold text-[#f6e7cb] tabular-nums mt-1">
              {pendingCount} Trip
            </div>
          </div>
        </div>

        {/* Calculator + Add Daily Log */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleAddTrip}
            noValidate
            className="lg:col-span-5 bg-[#240611] border border-[#55162b] rounded-2xl p-6 space-y-5"
          >
            <div>
              <h2 className="font-display text-lg font-bold text-[#f6e7cb]">
                Catat Perjalanan &amp; Estimasi Jarak
              </h2>
              <p className="text-xs text-[#d6b6c0] mt-0.5">
                Hitung nominal tarif berbasis jarak untuk masuk ke daftar settlement harian.
              </p>
            </div>

            <div>
              <label htmlFor="mitra-mode" className="block text-xs font-semibold text-[#f8ecec] mb-1.5">
                Jenis Layanan
              </label>
              <select
                id="mitra-mode"
                value={serviceMode}
                onChange={(e) => setServiceMode(e.target.value as MitraTripLog['serviceMode'])}
                className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
              >
                <option value="Ojek Penumpang">Ojek Penumpang (Dasar Rp 6.000)</option>
                <option value="Kirim Paket">Kirim Paket (Dasar Rp 8.000)</option>
                <option value="Titip Beli">Titip Beli (Dasar Rp 10.000)</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="mitra-km" className="text-xs font-semibold text-[#f8ecec]">
                  Jarak Tempuh (km)
                </label>
                <span className="font-mono text-xs font-semibold text-[#f48fb1] tabular-nums">
                  {distanceKm} km
                </span>
              </div>
              <input
                id="mitra-km"
                type="range"
                min={1}
                max={25}
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                className="w-full accent-[#e11d48] cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="mitra-route" className="block text-xs font-semibold text-[#f8ecec] mb-1.5">
                Rute Perjalanan
              </label>
              <input
                id="mitra-route"
                type="text"
                value={route}
                onChange={(e) => setRoute(e.target.value)}
                placeholder="Contoh: Cadasari → Pandeglang Kota"
                className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
              />
            </div>

            <div className="pt-4 border-t border-[#55162b] flex items-baseline justify-between">
              <span className="text-sm text-[#d6b6c0]">Nominal Tarif Jarak</span>
              <span className="font-display text-2xl font-bold text-[#f6e7cb] font-mono tabular-nums">
                {formatRupiah(calculatedFare)}
              </span>
            </div>

            {error && (
              <p className="text-xs font-medium text-[#f48fb1]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Tambahkan ke Settlement Harian
            </button>
          </form>

          {/* Daily Settlement Table */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-lg font-bold text-[#f6e7cb]">
                Buku Catatan Settlement Harian
              </h2>
              <div
                role="tablist"
                aria-label="Filter status settlement"
                className="inline-flex gap-1 p-1 bg-[#2f0916] border border-[#55162b] rounded-lg"
              >
                {(['all', 'Terjadwal', 'Selesai Settlement'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    role="tab"
                    aria-selected={filterStatus === st}
                    onClick={() => setFilterStatus(st)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      filterStatus === st
                        ? 'bg-[#c2185b] text-[#f8ecec]'
                        : 'text-[#d6b6c0] hover:text-[#f8ecec]'
                    }`}
                  >
                    {st === 'all' ? 'Semua' : st}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#2f0916] border border-[#55162b] rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#3b0a1a] border-b border-[#55162b] text-xs font-semibold text-[#f6e7cb]">
                    <th className="py-3.5 px-4">Tanggal &amp; Rute</th>
                    <th className="py-3.5 px-4 whitespace-nowrap">Jarak</th>
                    <th className="py-3.5 px-4 text-right whitespace-nowrap">Tarif</th>
                    <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                    <th className="py-3.5 px-4 text-right whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#55162b]/70">
                  {filteredLogs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 px-4 text-center text-[#d6b6c0]">
                        Belum ada catatan perjalanan pada filter ini.
                      </td>
                    </tr>
                  ) : (
                    filteredLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-[#3b0a1a]/50">
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-[#f8ecec]">{log.route}</div>
                          <div className="text-xs text-[#d6b6c0] mt-0.5">
                            {log.date} · {log.serviceMode}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-[#d6b6c0] tabular-nums whitespace-nowrap">
                          {log.distanceKm} km
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-semibold text-[#f6e7cb] tabular-nums whitespace-nowrap">
                          {formatRupiah(log.grossAmount)}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f8ecec]">
                            {log.status === 'Selesai Settlement' ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                            ) : (
                              <Clock className="w-3.5 h-3.5 text-[#f6e7cb]" aria-hidden="true" />
                            )}
                            {log.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onToggleSettlement(log.id)}
                            className="text-xs font-semibold text-[#f48fb1] hover:text-[#f8ecec] cursor-pointer"
                          >
                            {log.status === 'Selesai Settlement'
                              ? 'Ubah ke Terjadwal'
                              : 'Tandai Selesai'}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    
      <MitraOrderBoard />
    </div>
  );
}
