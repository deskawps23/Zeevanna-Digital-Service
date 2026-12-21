import { useState, type FormEvent } from 'react';
import { Play, Tv, Square, PlusCircle } from 'lucide-react';
import {
  YOUTUBE_PLAYLIST,
  type YouTubeChannelItem,
} from '../../data/ruangSantaiData';

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/** Ekstrak ID video YouTube 11 karakter secara aman dari tautan atau ID langsung */
function extractSafeYouTubeId(raw: string): string | null {
  const input = raw.trim();
  if (!input) return null;
  if (YOUTUBE_ID_REGEX.test(input)) return input;

  try {
    const parsed = new URL(input);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const seg = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
      return YOUTUBE_ID_REGEX.test(seg) ? seg : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = parsed.searchParams.get('v') ?? '';
      if (YOUTUBE_ID_REGEX.test(vParam)) return vParam;
      const parts = parsed.pathname.split('/').filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
      if (embedIdx >= 0 && parts[embedIdx + 1] && YOUTUBE_ID_REGEX.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function YouTubePlayerSection() {
  const [selectedVideo, setSelectedVideo] = useState<YouTubeChannelItem>(YOUTUBE_PLAYLIST[0]);
  const [playerActive, setPlayerActive] = useState<boolean>(false);
  const [customUrl, setCustomUrl] = useState<string>('');
  const [urlError, setUrlError] = useState<string>('');

  const handleLoadCustom = (e: FormEvent) => {
    e.preventDefault();
    const safeId = extractSafeYouTubeId(customUrl);
    if (!safeId) {
      setUrlError('Masukkan tautan YouTube yang valid atau ID video 11 karakter.');
      return;
    }
    setUrlError('');
    setSelectedVideo({
      id: `custom-${safeId}`,
      videoId: safeId,
      title: 'Video Pilihan Pengguna',
      channel: 'Tautan YouTube',
      category: 'BGM Santai',
      durationNote: 'Embed Aman',
      description: 'Diputar melalui youtube-nocookie.com langsung di Ruang Santai Zeevanna.',
    });
    setPlayerActive(true);
    setCustomUrl('');
  };

  const safeEmbedUrl = YOUTUBE_ID_REGEX.test(selectedVideo.videoId)
    ? `https://www.youtube-nocookie.com/embed/${selectedVideo.videoId}?rel=0&modestbranding=1&autoplay=1`
    : '';

  return (
    <div className="px-6 sm:px-8 py-8 border-t border-[#55162b] bg-[#1c050d]/85 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#f48fb1] mb-1">
            Modul 02 · Embed YouTube &amp; BGM Santai
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f6e7cb]">
            Pemutar Video &amp; Kanal Santai YouTube
          </h2>
        </div>

        <form onSubmit={handleLoadCustom} className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto lg:min-w-[380px]">
          <input
            type="text"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="Tempel tautan / ID video YouTube..."
            aria-label="Masukkan tautan atau ID video YouTube"
            className="flex-1 h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#240611] text-xs sm:text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-xs font-semibold text-[#f8ecec] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5" aria-hidden="true" />
            Putar Tautan
          </button>
        </form>
      </div>

      {urlError && (
        <p role="alert" className="text-xs font-medium text-[#f48fb1]">
          {urlError}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Responsive 16:9 YouTube Player */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#55162b] bg-[#240611]">
            {playerActive && safeEmbedUrl ? (
              <iframe
                key={selectedVideo.videoId}
                src={safeEmbedUrl}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full border-0"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-4 bg-gradient-to-br from-[#240611] via-[#2f0916] to-[#1c050d]">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#3b0a1a] border border-[#f48fb1]/40 text-[#f48fb1]">
                  <Tv className="w-7 h-7" aria-hidden="true" />
                </span>
                <div className="space-y-1 max-w-md">
                  <div className="text-xs font-semibold text-[#f48fb1]">
                    {selectedVideo.category} · {selectedVideo.channel}
                  </div>
                  <div className="font-display text-lg font-bold text-[#f6e7cb]">
                    {selectedVideo.title}
                  </div>
                  <p className="text-xs text-[#d6b6c0] leading-relaxed">
                    {selectedVideo.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlayerActive(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  Muat &amp; Putar Video YouTube
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#f6e7cb] truncate">
                {selectedVideo.title}
              </div>
              <div className="text-xs text-[#d6b6c0]">
                {selectedVideo.channel} · {selectedVideo.durationNote}
              </div>
            </div>
            {playerActive && (
              <button
                type="button"
                onClick={() => setPlayerActive(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#55162b] bg-[#240611] hover:bg-[#3b0a1a] text-xs font-semibold text-[#f6e7cb] transition-colors cursor-pointer shrink-0"
              >
                <Square className="w-3 h-3 text-[#f48fb1]" aria-hidden="true" />
                Hentikan Embed
              </button>
            )}
          </div>
        </div>

        {/* Playlist Pilihan */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="text-xs font-semibold text-[#d6b6c0] px-1">
            Daftar Video &amp; BGM Santai ({YOUTUBE_PLAYLIST.length})
          </div>
          {YOUTUBE_PLAYLIST.map((item) => {
            const active = selectedVideo.videoId === item.videoId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedVideo(item);
                  setPlayerActive(true);
                }}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                  active
                    ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f8ecec]'
                    : 'bg-[#240611] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/55'
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[11px] font-semibold text-[#f48fb1]">
                    {item.category} · {item.durationNote}
                  </div>
                  <div className="text-sm font-bold text-[#f6e7cb] leading-snug line-clamp-1">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#d6b6c0] truncate">{item.channel}</div>
                </div>
                <Play
                  className={`w-4 h-4 shrink-0 mt-1 ${
                    active ? 'text-[#f48fb1]' : 'text-[#a8828e]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
