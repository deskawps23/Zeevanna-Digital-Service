import React from 'react';
import { ShieldCheck, Scale, Lock, MapPin, ArrowLeft } from 'lucide-react';
import type { PageId } from '../types/zeevanna';

interface LegalCompliancePageProps {
  onNavigate: (page: PageId) => void;
}

export function LegalCompliancePage({ onNavigate }: LegalCompliancePageProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-[#fff8fa]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#f3b6c8] font-semibold">
            Tata Kelola &amp; Kepatuhan · Zeevanna Digital &amp; Service
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mt-1 text-[#fff8fa]">
            Legal &amp; Compliance
          </h1>
          <p className="text-sm sm:text-base text-[#ebd4dc] mt-2 max-w-3xl">
            Ringkasan ketentuan operasional, privasi data, pembatasan informasi internal, dan pemisahan entitas
            pencatatan Zeevanna Digital &amp; Service di Pilot Zona 1 Kabupaten Pandeglang.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('utama')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3b0c1d] hover:bg-[#4e1027] border border-[#6f1d39] text-sm font-medium text-[#f8ecec] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#f59cb6]" />
          Kembali ke Halaman Utama
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className="rounded-2xl bg-[#2c0815] border border-[#5b172e] p-6">
          <div className="flex items-center gap-3 mb-3">
            <Scale className="w-5 h-5 text-[#f59cb6]" />
            <h2 className="text-lg font-semibold text-[#fff8fa]">Pemisahan Entitas &amp; Pembukuan</h2>
          </div>
          <p className="text-sm text-[#e6cbd4] leading-relaxed">
            Seluruh pencatatan transaksi, pesanan, dan rekap operasional Zeevanna Digital &amp; Service dikelola secara
            terpisah dari pembukuan maupun spreadsheet ASAS Group agar alur laporan unit tetap tertib dan jelas.
          </p>
        </article>

        <article className="rounded-2xl bg-[#2c0815] border border-[#5b172e] p-6">
          <div className="flex items-center gap-3 mb-3">
            <MapPin className="w-5 h-5 text-[#f59cb6]" />
            <h2 className="text-lg font-semibold text-[#fff8fa]">Cakupan Pilot Zona 1 &amp; Tarif</h2>
          </div>
          <p className="text-sm text-[#e6cbd4] leading-relaxed">
            Layanan Jasa Setrika Uap difokuskan pada Pilot Zona 1 Kabupaten Pandeglang, sedangkan Zeevanna Jek memakai
            tarif berbasis jarak dengan penyelesaian (settlement) harian. Layanan lanjutan seperti Cleaning Service,
            Laundry, dan PPOB ditandai sesuai tahap kesiapannya.
          </p>
        </article>

        <article className="rounded-2xl bg-[#2c0815] border border-[#5b172e] p-6">
          <div className="flex items-center gap-3 mb-3">
            <Lock className="w-5 h-5 text-[#f59cb6]" />
            <h2 className="text-lg font-semibold text-[#fff8fa]">Kerahasiaan Bagi Hasil &amp; Kunci Sistem</h2>
          </div>
          <p className="text-sm text-[#e6cbd4] leading-relaxed">
            Rincian persentase bagi hasil tidak ditampilkan ke halaman publik, Pelanggan, Mitra, maupun Penyedia
            Layanan, dan hanya dibuka untuk akun terverifikasi Super Admin atau CFO. Kunci rahasia server tidak
            pernah ditanamkan pada kode klien browser.
          </p>
        </article>

        <article className="rounded-2xl bg-[#2c0815] border border-[#5b172e] p-6">
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck className="w-5 h-5 text-[#f59cb6]" />
            <h2 className="text-lg font-semibold text-[#fff8fa]">Privasi Visual &amp; Keamanan Akun</h2>
          </div>
          <p className="text-sm text-[#e6cbd4] leading-relaxed">
            Antarmuka Zeevanna menjaga privasi visual tanpa menampilkan foto sosok orang lain secara sembarangan, serta
            menerapkan validasi input dan perlindungan akses berbasis peran pada sistem.
          </p>
        </article>
      </div>
    </section>
  );
}
