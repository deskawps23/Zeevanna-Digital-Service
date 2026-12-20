import React, { useState } from 'react';
import { Play, ChevronDown, ChevronUp, Sparkles, Radio, Tv } from 'lucide-react';

interface TikTokClipItem {
  id: string;
  tag: string;
  title: string;
  creatorLabel: string;
  caption: string;
  youtubeId: string;
  serviceRef: string;
}

const TIKTOK_CLIPS: TikTokClipItem[] = [
  {
    id: 'clip-gasha-1',
    tag: 'Gasha nitip · Feed UMKM',
    title: 'Etalase Singkat UMKM & Jualan Online Ala TikTok',
    creatorLabel: '@zeevanna.zona1',
    caption: 'Pratinjau promosi UMKM, iklan, dan jualan online di Ruang Santai sebelum rilis bertahap.',
    youtubeId: 'jfKfPfyJRdk',
    serviceRef: 'Gasha nitip',
  },
  {
    id: 'clip-belanja-2',
    tag: 'Lari Sambil Belanja',
    title: 'Jualan Online & Belanja Santai di Ruang Santai',
    creatorLabel: '@lainufa.ruangsantai',
    caption: 'Alur jualan online ringan yang menyatu di dalam Ruang Santai.',
    youtubeId: '5qap5aO4i9A',
    serviceRef: 'Lari Sambil Belanja',
  },
  {
    id: 'clip-lainufa-3',
    tag: 'Lainufa Radio (Ruang Santai)',
    title: 'Suasana Audio & Siaran Pendamping Ruang Santai',
    creatorLabel: '@lainufa.radio',
    caption: 'Tayangan embed YouTube dan kontrol geser cepat ala TikTok di dalam satu kontainer terpadu.',
    youtubeId: '4xDzrJKXOOY',
    serviceRef: 'Lainufa Radio (Ruang Santai)',
  },
];

const ECOSYSTEM_SERVICES = [
  { no: 1, name: 'Vanna Jek (Ojol)', status: 'Aktif · Seluruh Kab. Pandeglang' },
  { no: 2, name: 'Zee Trika (Jasa Setrika)', status: 'Aktif · Pilot Zona 1 Kab. Pandeglang' },
  { no: 3, name: 'BI RApi (Jasa Housekeeping)', status: 'Segera Hadir' },
  { no: 4, name: 'Lainufa Radio (Ruang Santai)', status: 'Segera Hadir' },
  { no: 5, name: 'Lari Sambil Belanja', status: 'Segera Hadir' },
  { no: 6, name: 'Gasha nitip', status: 'Segera Hadir' },
  { no: 7, name: 'Dirham Pay', status: 'Segera Hadir' },
  { no: 8, name: 'Jasa laundry (Be Laundry)', status: 'Segera Hadir' },
];

export function RuangSantaiTikTokFeed() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TIKTOK_CLIPS[activeIndex] || TIKTOK_CLIPS[0];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + TIKTOK_CLIPS.length) % TIKTOK_CLIPS.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % TIKTOK_CLIPS.length);

  return (
    <div className="mt-8 rounded-2xl bg-[#260612] border border-[#5d1830] p-5 sm:p-6 text-[#ffffff] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#491225] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#ff9bb8] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#ff8fb1]" />
            <span>Ruang Santai Feed (Ala TikTok) &amp; Embed YouTube</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold mt-1 text-[#ffffff]">
            Feed Interaktif Ruang Santai &amp; Daftar Layanan Zeevanna
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Konten sebelumnya"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#380b1c] hover:bg-[#4c0f26] border border-[#6e1c38] text-xs font-semibold text-[#ffffff] cursor-pointer"
          >
            <ChevronUp className="w-4 h-4 text-[#ff9bb8]" />
            Sebelumnya
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Konten berikutnya"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#e13d73] hover:bg-[#f04f84] text-xs font-semibold text-white cursor-pointer"
          >
            Berikutnya
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-[#19030b] border border-[#52142b] overflow-hidden">
          <div className="aspect-video w-full bg-black">
            <iframe
              key={current.id}
              src={`https://www.youtube.com/embed/${current.youtubeId}?rel=0`}
              title={current.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="p-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#3b0e1f] text-xs text-[#ffffff]">
            <span className="font-semibold text-[#ff9bb8]">{current.tag}</span>
            <span>{current.creatorLabel}</span>
            <a
              href={`https://www.youtube.com/watch?v=${current.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#ffffff] hover:underline"
            >
              <Tv className="w-3.5 h-3.5" />
              Buka di YouTube
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#2f0816] border border-[#5a172f] p-4 sm:p-5 flex flex-col justify-between min-h-[240px] space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[11px] text-[#ffffff]">
              <span className="px-2.5 py-1 rounded-full bg-[#440d21] border border-[#721d3b] font-medium">
                Slide {activeIndex + 1} / {TIKTOK_CLIPS.length}
              </span>
              <span className="inline-flex items-center gap-1 text-[#ff9bb8]">
                <Play className="w-3 h-3" />
                {current.serviceRef}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-[#ffffff]">{current.title}</h4>
            <p className="text-xs sm:text-sm text-[#ffffff] leading-relaxed">{current.caption}</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#4b1226]">
            {TIKTOK_CLIPS.map((clip, idx) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#e13d73] border-[#ff8fb1] text-white'
                    : 'bg-[#21050f] border-[#57162d] text-[#ffffff] hover:bg-[#380a1b]'
                }`}
              >
                #{idx + 1} {clip.serviceRef.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-[#491225] space-y-3">
        <h4 className="text-sm sm:text-base font-bold text-[#ffffff]">
          Daftar Layanan Zeevanna (Aktif Bertahap &amp; Segera Hadir)
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ECOSYSTEM_SERVICES.map((svc) => (
            <div key={svc.no} className="rounded-xl bg-[#1e050e] border border-[#54152c] p-3 text-xs space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[#ff9bb8]">0{svc.no}</span>
                <span className="text-[11px] font-semibold text-[#ffffff]">{svc.status}</span>
              </div>
              <div className="font-bold text-sm text-[#ffffff]">{svc.name}</div>
              <div className="inline-flex items-center gap-1 text-[11px] text-[#ff9bb8]">
                <Radio className="w-3 h-3" />
                <span>Zeevanna Digital &amp; Service</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
