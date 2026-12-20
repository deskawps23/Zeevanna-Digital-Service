import { useState } from 'react';
import { Save, Check } from 'lucide-react';
import { UPCOMING_INTERESTS } from '../data/zeevannaData';
import type { ServiceUnitRecord, ServiceUnitStatus } from '../types/zeevanna';

interface ProviderPageProps {
  units: ServiceUnitRecord[];
  onUpdateUnit: (id: string, updates: Partial<Pick<ServiceUnitRecord, 'status' | 'hours' | 'note'>>) => void;
  selectedInterests: string[];
}

const ACTIVE_STATUS_OPTIONS: ServiceUnitStatus[] = ['Aktif', 'Dijeda Sementara'];
const UPCOMING_STATUS_OPTIONS: ServiceUnitStatus[] = [
  'Tahap Persiapan',
  'Uji Coba Internal',
  'Siap Rilis',
];

export function ProviderPage({
  units,
  onUpdateUnit,
  selectedInterests,
}: ProviderPageProps) {
  const [savedUnitId, setSavedUnitId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, { hours: string; note: string }>>({});

  const activeUnits = units.filter((u) => u.stage === 'active');
  const upcomingUnits = units.filter((u) => u.stage === 'upcoming');

  const getDraft = (unit: ServiceUnitRecord) =>
    drafts[unit.id] ?? { hours: unit.hours, note: unit.note };

  const handleSave = (unit: ServiceUnitRecord) => {
    const draft = getDraft(unit);
    onUpdateUnit(unit.id, {
      hours: draft.hours.trim() || unit.hours,
      note: draft.note.trim() || unit.note,
    });
    setSavedUnitId(unit.id);
    window.setTimeout(() => setSavedUnitId(null), 2000);
  };

  return (
    <div className="py-12 lg:py-16 bg-[#1c050d]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#f48fb1] mb-2">
            Halaman Penyedia Layanan · Pengelolaan Unit
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f8ecec]">
            Kontrol Unit Layanan Aktif &amp; Persiapan
          </h1>
          <p className="text-sm sm:text-base text-[#d6b6c0] mt-2 leading-relaxed">
            Kelola status operasional <span className="text-[#f6e7cb] font-medium">Jasa Setrika Zona 1</span>,{' '}
            <span className="text-[#f6e7cb] font-medium">Zeevanna Jek</span>, serta pantau kesiapan layanan lanjutan.
          </p>
        </div>

        {/* Unit Aktif */}
        <section className="space-y-5">
          <h2 className="font-display text-xl font-bold text-[#f6e7cb]">
            01. Unit Layanan Aktif
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeUnits.map((unit) => {
              const draft = getDraft(unit);
              return (
                <div
                  key={unit.id}
                  className="bg-[#2f0916] border border-[#55162b] rounded-2xl p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#f48fb1] mb-1">
                        {unit.category} · {unit.zone}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#f8ecec]">
                        {unit.name}
                      </h3>
                    </div>

                    <select
                      aria-label={`Status ${unit.name}`}
                      value={unit.status}
                      onChange={(e) =>
                        onUpdateUnit(unit.id, {
                          status: e.target.value as ServiceUnitStatus,
                        })
                      }
                      className="h-10 px-3 rounded-lg border border-[#e11d48]/70 bg-[#3b0a1a] text-xs font-semibold text-[#f6e7cb] focus:outline-2 focus:outline-[#f48fb1]"
                    >
                      {ACTIVE_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-[#d6b6c0] mb-1">
                        Jam Operasional
                      </label>
                      <input
                        type="text"
                        value={draft.hours}
                        onChange={(e) =>
                          setDrafts((prev) => ({
                            ...prev,
                            [unit.id]: { ...draft, hours: e.target.value },
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#d6b6c0] mb-1">
                        Catatan Operasional Unit
                      </label>
                      <textarea
                        rows={2}
                        value={draft.note}
                        onChange={(e) =>
                          setDrafts((prev) => ({
                            ...prev,
                            [unit.id]: { ...draft, note: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] focus:outline-2 focus:outline-[#f48fb1]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#55162b]/80">
                    <span className="text-xs text-[#d6b6c0]">
                      Status saat ini:{' '}
                      <strong className="text-[#f48fb1]">{unit.status}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSave(unit)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-xs sm:text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                    >
                      {savedUnitId === unit.id ? (
                        <>
                          <Check className="w-4 h-4" />
                          Tersimpan
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          Simpan Catatan
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tahap Persiapan Layanan Lanjutan */}
        <section className="space-y-5">
          <h2 className="font-display text-xl font-bold text-[#f6e7cb]">
            02. Tahap Persiapan Layanan Lanjutan
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcomingUnits.map((unit) => {
              const draft = getDraft(unit);
              return (
                <div
                  key={unit.id}
                  className="bg-[#240611] border border-[#55162b] rounded-2xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#f48fb1] mb-1">
                        {unit.category} · {unit.zone}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#f8ecec]">
                        {unit.name}
                      </h3>
                    </div>

                    <select
                      aria-label={`Tahap ${unit.name}`}
                      value={unit.status}
                      onChange={(e) =>
                        onUpdateUnit(unit.id, {
                          status: e.target.value as ServiceUnitStatus,
                        })
                      }
                      className="h-10 px-3 rounded-lg border border-[#55162b] bg-[#2f0916] text-xs font-semibold text-[#f6e7cb] focus:outline-2 focus:outline-[#f48fb1]"
                    >
                      {UPCOMING_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <p className="text-sm text-[#d6b6c0] leading-relaxed">{draft.note}</p>

                  <div className="pt-3 border-t border-[#55162b]/80 flex items-center justify-between text-xs">
                    <span className="text-[#d6b6c0]">Jadwal / Jam</span>
                    <span className="font-mono text-[#f6e7cb]">{draft.hours}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Ringkasan Penanda Minat dari Ruang Santai */}
        <section className="bg-[#2f0916] border border-[#55162b] rounded-2xl p-6 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="font-display text-lg font-bold text-[#f6e7cb]">
              Ringkasan Minat dari Halaman Ruang Santai
            </h2>
            <span className="font-mono text-xs text-[#f48fb1] tabular-nums">
              {selectedInterests.length} layanan ditandai di perangkat ini
            </span>
          </div>

          {selectedInterests.length === 0 ? (
            <p className="text-sm text-[#d6b6c0]">
              Belum ada penanda minat layanan lanjutan yang dipilih dari halaman Ruang Santai.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {UPCOMING_INTERESTS.filter((item) =>
                selectedInterests.includes(item.id)
              ).map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#240611] border border-[#55162b]"
                >
                  <div className="text-sm font-semibold text-[#f8ecec]">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#d6b6c0] mt-0.5">
                    {item.targetArea}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
