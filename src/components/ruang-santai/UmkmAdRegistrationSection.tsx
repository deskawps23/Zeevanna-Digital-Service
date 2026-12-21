import { useState, type FormEvent } from 'react';
import {
  Megaphone,
  CheckCircle2,
  Loader2,
  CalendarClock,
} from 'lucide-react';
import { UMKM_AD_PACKAGES } from '../../data/ruangSantaiData';
import { formatRupiah } from '../../data/zeevannaData';
import type { UmkmAdSubmission } from '../../types/zeevanna';

const BUSINESS_TYPES = [
  'Kuliner & Minuman',
  'Fashion & Jahit',
  'Jasa Lokal',
  'Toko & Sembako',
  'Digital & PPOB',
  'Lainnya',
] as const;

interface UmkmAdRegistrationSectionProps {
  submissions: UmkmAdSubmission[];
  onSubmitAd: (
    payload: Omit<UmkmAdSubmission, 'id' | 'status' | 'createdAt' | 'syncSource'>
  ) => Promise<UmkmAdSubmission>;
}

export function UmkmAdRegistrationSection({
  submissions,
  onSubmitAd,
}: UmkmAdRegistrationSectionProps) {
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
  const [packageId, setPackageId] = useState<string>(UMKM_AD_PACKAGES[0].id);
  const [scheduleNote, setScheduleNote] = useState('');
  const [adTitle, setAdTitle] = useState('');
  const [adCopy, setAdCopy] = useState('');
  const [contactOrLink, setContactOrLink] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const activePackage =
    UMKM_AD_PACKAGES.find((p) => p.id === packageId) ?? UMKM_AD_PACKAGES[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = businessName.trim();
    const cleanTitle = adTitle.trim();
    const cleanCopy = adCopy.trim();

    if (cleanName.length < 2) {
      setError('Masukkan nama UMKM minimal 2 karakter.');
      return;
    }
    if (cleanTitle.length < 4) {
      setError('Masukkan judul iklan singkat minimal 4 karakter.');
      return;
    }
    if (cleanCopy.length < 10) {
      setError('Tulis naskah iklan minimal 10 karakter agar mudah ditayangkan.');
      return;
    }

    setError('');
    setFeedback('');
    setSubmitting(true);

    try {
      const saved = await onSubmitAd({
        businessName: cleanName,
        businessType,
        packageLabel: `${activePackage.label} (${activePackage.duration})`,
        scheduleNote: scheduleNote.trim() || 'Jadwal fleksibel 06.00 – 22.00 WIB',
        adTitle: cleanTitle,
        adCopy: cleanCopy,
        contactOrLink: contactOrLink.trim() || undefined,
        estimatedFee: activePackage.fee,
      });

      setFeedback(
        saved.syncSource === 'supabase'
          ? `Pengajuan iklan "${saved.adTitle}" tersimpan ke Supabase dan notifikasi konfirmasi sudah dikirim ke tab Notif.`
          : `Pengajuan iklan "${saved.adTitle}" tersimpan aman di perangkat ini dan notifikasi konfirmasi sudah dikirim ke tab Notif.`
      );
      setBusinessName('');
      setScheduleNote('');
      setAdTitle('');
      setAdCopy('');
      setContactOrLink('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-6 sm:px-8 py-8 border-t border-[#55162b] bg-[#1c050d]/85 space-y-6">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#f48fb1] mb-1">
          Modul 04 · Pendaftaran Iklan UMKM Lokal
        </p>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f6e7cb]">
          Daftarkan Iklan Usaha Anda di Ruang Santai
        </h2>
        <p className="text-sm text-[#d6b6c0] mt-1 leading-relaxed">
          Promosikan usaha kuliner, jasa lokal, atau produk UMKM Pandeglang di feed Ruang Santai, sorotan Live, dan etalase Marketplace Zeevanna.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-2xl border border-[#55162b] bg-[#240611] p-5 sm:p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ad-name" className="block text-xs font-semibold text-[#f8ecec] mb-1.5">
                Nama UMKM
              </label>
              <input
                id="ad-name"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Contoh: Kopi Senja Pandeglang"
                className="w-full h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
              />
            </div>

            <div>
              <label htmlFor="ad-type" className="block text-xs font-semibold text-[#f8ecec] mb-1.5">
                Jenis Usaha
              </label>
              <select
                id="ad-type"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
              >
                {BUSINESS_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#f8ecec]">
              Paket &amp; Jadwal Tayang
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {UMKM_AD_PACKAGES.map((pkg) => {
                const active = pkg.id === packageId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setPackageId(pkg.id)}
                    className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f8ecec]'
                        : 'bg-[#1c050d] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#f6e7cb]">{pkg.label}</span>
                      <span className="font-mono text-xs text-[#f48fb1] tabular-nums shrink-0">
                        {formatRupiah(pkg.fee)}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#d6b6c0] mt-0.5">{pkg.duration}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ad-title" className="block text-xs font-semibold text-[#f8ecec] mb-1.5">
                Judul Iklan
              </label>
              <input
                id="ad-title"
                type="text"
                value={adTitle}
                onChange={(e) => setAdTitle(e.target.value)}
                placeholder="Contoh: Diskon Akhir Pekan 15%"
                className="w-full h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
              />
            </div>

            <div>
              <label htmlFor="ad-schedule" className="block text-xs font-semibold text-[#f8ecec] mb-1.5">
                Preferensi Jadwal Tayang <span className="text-[#a8828e] font-normal">(opsional)</span>
              </label>
              <input
                id="ad-schedule"
                type="text"
                value={scheduleNote}
                onChange={(e) => setScheduleNote(e.target.value)}
                placeholder="Contoh: Mulai Senin pagi 07.00"
                className="w-full h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ad-copy" className="block text-xs font-semibold text-[#f8ecec] mb-1.5">
              Naskah / Deskripsi Iklan
            </label>
            <textarea
              id="ad-copy"
              rows={3}
              value={adCopy}
              onChange={(e) => setAdCopy(e.target.value)}
              placeholder="Ceritakan produk unggulan, promo, serta area pengantaran usaha Anda..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
            />
          </div>

          <div>
            <label htmlFor="ad-contact" className="block text-xs font-semibold text-[#f8ecec] mb-1.5">
              Tautan / WhatsApp / Catatan <span className="text-[#a8828e] font-normal">(opsional)</span>
            </label>
            <input
              id="ad-contact"
              type="text"
              value={contactOrLink}
              onChange={(e) => setContactOrLink(e.target.value)}
              placeholder="Contoh: 0812xxxx atau tautan katalog usaha"
              className="w-full h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-[#f48fb1]">
              {error}
            </p>
          )}
          {feedback && (
            <div
              role="status"
              className="rounded-xl border border-[#f48fb1]/45 bg-[#2f0916] px-4 py-3 text-xs text-[#f8ecec] flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-[#f48fb1] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#55162b]">
            <div className="text-xs text-[#d6b6c0]">
              Estimasi biaya paket:{' '}
              <span className="font-mono font-bold text-[#f6e7cb] tabular-nums">
                {formatRupiah(activePackage.fee)}
              </span>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] disabled:opacity-60 text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Megaphone className="w-4 h-4" aria-hidden="true" />
              )}
              {submitting ? 'Mengirim...' : 'Kirim Pendaftaran Iklan'}
            </button>
          </div>
        </form>

        {/* Queue / Daftar Pengajuan */}
        <div className="lg:col-span-5 rounded-2xl border border-[#55162b] bg-[#240611] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#55162b] flex items-center justify-between gap-3">
            <h3 className="font-display text-base font-bold text-[#f6e7cb]">
              Daftar Pengajuan Iklan ({submissions.length})
            </h3>
            <CalendarClock className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
          </div>

          {submissions.length === 0 ? (
            <div className="p-6 text-sm text-[#d6b6c0] leading-relaxed">
              Belum ada pengajuan iklan UMKM tercatat. Setelah formulir dikirim, status pengajuan tampil di sini sekaligus masuk ke tab <strong className="text-[#f6e7cb]">Notif</strong>.
            </div>
          ) : (
            <div className="divide-y divide-[#55162b]/70 max-h-[420px] overflow-y-auto">
              {submissions.map((ad) => (
                <div key={ad.id} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#f48fb1]">{ad.businessType}</span>
                    <span className="px-2 py-0.5 rounded bg-[#3b0a1a] border border-[#f48fb1]/35 text-[#f6e7cb] font-semibold">
                      {ad.status}
                    </span>
                  </div>
                  <div className="font-display text-sm font-bold text-[#f6e7cb]">
                    {ad.adTitle} — {ad.businessName}
                  </div>
                  <p className="text-xs text-[#d6b6c0] leading-relaxed line-clamp-2">
                    {ad.adCopy}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-[#d6b6c0]">
                    <span>{ad.scheduleNote}</span>
                    <span className="font-mono text-[#f6e7cb] tabular-nums">
                      {formatRupiah(ad.estimatedFee)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
