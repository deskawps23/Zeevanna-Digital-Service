import React, { useEffect, useState } from 'react';
import { MessageSquareWarning, Send, CheckCircle2, ArrowLeft } from 'lucide-react';
import type { ComplaintRecord, PageId } from '../types/zeevanna';
import { ZONA_1_PANDEGLANG_AREAS } from '../data/zeevannaData';

const COMPLAINTS_STORAGE_KEY = 'zeevanna_complaints_v1';

function readComplaints(): ComplaintRecord[] {
  try {
    const raw = window.localStorage.getItem(COMPLAINTS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ComplaintRecord[]) : [];
  } catch {
    return [];
  }
}

function writeComplaints(items: ComplaintRecord[]): void {
  try {
    window.localStorage.setItem(COMPLAINTS_STORAGE_KEY, JSON.stringify(items.slice(0, 30)));
  } catch {
    // Abaikan kendala kuota penyimpanan browser
  }
}

interface LayananAduanPageProps {
  onNavigate: (page: PageId) => void;
}

export function LayananAduanPage({ onNavigate }: LayananAduanPageProps) {
  const [role, setRole] = useState<'pelanggan' | 'mitra' | 'penyedia'>('pelanggan');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [serviceUnit, setServiceUnit] = useState('Jasa Setrika Uap (Pilot Zona 1)');
  const [areaZone, setAreaZone] = useState(ZONA_1_PANDEGLANG_AREAS[0] || 'Pandeglang Kota');
  const [summary, setSummary] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [latestTicket, setLatestTicket] = useState<ComplaintRecord | null>(null);
  const [history, setHistory] = useState<ComplaintRecord[]>([]);

  useEffect(() => {
    setHistory(readComplaints());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !contact.trim() || !summary.trim()) {
      setErrorMsg('Lengkapi nama, kontak/WhatsApp atau email, serta uraian aduan terlebih dahulu.');
      return;
    }

    const ticketCode = `ADU-${Date.now().toString().slice(-6)}`;
    const record: ComplaintRecord = {
      id: ticketCode,
      ticket_code: ticketCode,
      reporter_role: role,
      reporter_name: name.trim(),
      contact: contact.trim(),
      service_unit: serviceUnit,
      area_zone: `${areaZone} · Pilot Zona 1 Kab. Pandeglang`,
      summary: summary.trim(),
      status: 'active',
      created_at: new Date().toISOString(),
    };

    const next = [record, ...history];
    writeComplaints(next);
    setHistory(next);
    setLatestTicket(record);
    setSummary('');
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-[#fff8fa]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#f3b6c8] font-semibold">
            Pusat Bantuan &amp; Pengaduan · Pilot Zona 1 Kab. Pandeglang
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mt-1 text-[#fff8fa]">
            Layanan Aduan
          </h1>
          <p className="text-sm sm:text-base text-[#ebd4dc] mt-2 max-w-2xl">
            Sampaikan kendala layanan, koreksi titik koordinat/alamat penjemputan, atau masukan operasional untuk
            ditindaklanjuti pada jalur pencatatan terpisah Zeevanna Digital &amp; Service.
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl bg-[#2c0815] border border-[#5b172e] p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <MessageSquareWarning className="w-5 h-5 text-[#f59cb6]" />
            <h2 className="text-lg font-semibold">Form Pengajuan Aduan</h2>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-[#5c1129] border border-[#b8325a] px-4 py-3 text-xs text-[#ffe5ed]">
              {errorMsg}
            </div>
          )}

          {latestTicket && (
            <div className="rounded-xl bg-[#3a0d1d] border border-[#d64d79] px-4 py-3 text-xs text-[#fff0f5] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#ff8fb1] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">
                  Tiket aduan tercatat: <span className="font-mono">{latestTicket.ticket_code}</span> ({latestTicket.status})
                </div>
                <div className="text-[#f3c6d4] mt-0.5">
                  {latestTicket.service_unit} · {latestTicket.area_zone}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#f3c6d4] mb-1.5">Peran Pelapor</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'pelanggan' | 'mitra' | 'penyedia')}
                className="w-full rounded-xl bg-[#1d040d] border border-[#6b1b37] px-3.5 py-2.5 text-sm text-[#fff8fa]"
              >
                <option value="pelanggan">Pelanggan</option>
                <option value="mitra">Mitra</option>
                <option value="penyedia">Penyedia Layanan</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#f3c6d4] mb-1.5">Unit Layanan</label>
              <select
                value={serviceUnit}
                onChange={(e) => setServiceUnit(e.target.value)}
                className="w-full rounded-xl bg-[#1d040d] border border-[#6b1b37] px-3.5 py-2.5 text-sm text-[#fff8fa]"
              >
                <option value="Jasa Setrika Uap (Pilot Zona 1)">Jasa Setrika Uap (Pilot Zona 1)</option>
                <option value="Zeevanna Jek & Kurir Lokal">Zeevanna Jek &amp; Kurir Lokal</option>
                <option value="Ruang Santai & Informasi">Ruang Santai &amp; Informasi</option>
                <option value="Akun & Akses Portal">Akun &amp; Akses Portal</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#f3c6d4] mb-1.5">Nama Lengkap</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full rounded-xl bg-[#1d040d] border border-[#6b1b37] px-3.5 py-2.5 text-sm text-[#fff8fa]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#f3c6d4] mb-1.5">WhatsApp atau Email</label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="08xxxxxxxxxx atau nama@email.com"
                className="w-full rounded-xl bg-[#1d040d] border border-[#6b1b37] px-3.5 py-2.5 text-sm text-[#fff8fa]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#f3c6d4] mb-1.5">Area Zona 1 Pandeglang</label>
            <select
              value={areaZone}
              onChange={(e) => setAreaZone(e.target.value)}
              className="w-full rounded-xl bg-[#1d040d] border border-[#6b1b37] px-3.5 py-2.5 text-sm text-[#fff8fa]"
            >
              {ZONA_1_PANDEGLANG_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#f3c6d4] mb-1.5">Uraian Aduan / Catatan</label>
            <textarea
              rows={4}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Jelaskan kendala, nomor pesanan/booking bila ada, atau patokan lokasi..."
              className="w-full rounded-xl bg-[#1d040d] border border-[#6b1b37] px-3.5 py-2.5 text-sm text-[#fff8fa]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-[#e13d73] hover:bg-[#f04f84] text-white text-sm font-semibold transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Kirim Aduan
          </button>
        </form>

        <aside className="lg:col-span-5 rounded-2xl bg-[#2c0815] border border-[#5b172e] p-6 space-y-4">
          <h2 className="text-lg font-semibold">Riwayat Tiket Aduan Perangkat Ini</h2>
          {history.length === 0 ? (
            <p className="text-sm text-[#d9b8c3]">
              Belum ada tiket aduan yang tersimpan di perangkat ini.
            </p>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#1d040d] border border-[#52152b] p-3.5 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-[#ff9bb8]">{item.ticket_code}</span>
                    <span className="uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-full bg-[#3b0c1d] text-[#f8d7e2]">
                      {item.status}
                    </span>
                  </div>
                  <div className="font-medium text-[#fff8fa]">
                    {item.service_unit} · <span className="text-[#e6cbd4]">{item.reporter_role}</span>
                  </div>
                  <p className="text-[#d9b8c3] leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
