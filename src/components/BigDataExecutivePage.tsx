import { useEffect, useState } from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import { fetchProtectedRevenueShares } from '../lib/supabaseClient';
import { isExecutiveRole, type AuthSession, type RevenueShareRow } from '../types/zeevanna';

interface BigDataExecutivePageProps {
  session: AuthSession | null;
}

export function BigDataExecutivePage({ session }: BigDataExecutivePageProps) {
  const [rows, setRows] = useState<RevenueShareRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const authorized = Boolean(session && isExecutiveRole(session.role));

  const loadData = async () => {
    if (!authorized) return;
    setLoading(true);
    setError('');
    const result = await fetchProtectedRevenueShares(session);
    setRows(result.rows);
    if (result.error) setError(result.error);
    setLoading(false);
  };

  useEffect(() => {
    if (authorized) {
      void loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authorized, session?.userId, session?.role]);

  if (!authorized || !session) {
    return (
      <div className="py-16 lg:py-24 bg-[#1c050d]">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center space-y-4">
          <ShieldCheck className="w-10 h-10 text-[#f48fb1] mx-auto" aria-hidden="true" />
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#f8ecec]">
            Akses Terbatas
          </h1>
          <p className="text-sm sm:text-base text-[#d6b6c0] leading-relaxed">
            Halaman Big Data &amp; rincian bagi hasil (<code className="font-mono text-xs text-[#f6e7cb]">zeevanna_revenue_shares</code>) hanya dapat dibuka oleh akun terverifikasi dengan peran <strong className="text-[#f6e7cb]">super_admin</strong> atau <strong className="text-[#f6e7cb]">cfo</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-16 bg-[#1c050d]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#f48fb1] mb-2">
              Terverifikasi · {session.role === 'super_admin' ? 'Big Data Super Admin' : 'CFO'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#f8ecec]">
              Alokasi Bagi Hasil Zeevanna
            </h1>
            <p className="text-sm text-[#d6b6c0] mt-1.5">
              Data diambil khusus dari tabel <code className="font-mono text-xs text-[#f6e7cb]">zeevanna_revenue_shares</code> (terpisah dari ASAS Group) dan tidak pernah ditampilkan ke halaman publik, Pelanggan, Mitra, maupun Penyedia Layanan.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] disabled:opacity-60 text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Muat Ulang Data
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-[#2f0916] border border-[#e11d48]/60 text-sm text-[#f48fb1]">
            {error}
          </div>
        )}

        <div className="bg-[#2f0916] border border-[#55162b] rounded-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#3b0a1a] border-b border-[#55162b] text-xs font-semibold text-[#f6e7cb]">
                <th className="py-3.5 px-5">Kategori Layanan</th>
                <th className="py-3.5 px-4">Label Alokasi</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">Persentase</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Siklus Settlement</th>
                <th className="py-3.5 px-5">Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#55162b]/70">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 px-5 text-center text-[#d6b6c0]">
                    Memuat data zeevanna_revenue_shares...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 px-5 text-center text-[#d6b6c0]">
                    Belum ada baris alokasi bagi hasil yang tersedia di tabel Supabase zeevanna_revenue_shares.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#3b0a1a]/50">
                    <td className="py-4 px-5 font-medium text-[#f8ecec]">{row.service_category}</td>
                    <td className="py-4 px-4 text-[#f6e7cb]">{row.allocation_label}</td>
                    <td className="py-4 px-4 text-right font-mono font-bold text-[#f48fb1] tabular-nums whitespace-nowrap">
                      {Number(row.share_percent).toFixed(2)}%
                    </td>
                    <td className="py-4 px-4 text-[#d6b6c0] whitespace-nowrap">
                      {row.settlement_cycle}
                    </td>
                    <td className="py-4 px-5 text-[#d6b6c0]">{row.notes || '-'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
