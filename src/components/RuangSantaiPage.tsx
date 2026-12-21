import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Radio,
  Headphones,
  Check,
  BookmarkPlus,
  Loader2,
  SkipBack,
  SkipForward,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import {
  BUSINESS_UNIT_SHOWCASE,
  UMKM_PREVIEW_FEED,
  UPCOMING_INTERESTS,
  type BusinessUnitShowcase,
} from '../data/zeevannaData';
import type {
  AuthSession,
  CustomerServiceTab,
  UmkmAdSubmission,
} from '../types/zeevanna';
import { ResilientImage } from './ResilientImage';
import { ZeevannaLogo } from './ZeevannaLogo';
import { YouTubePlayerSection } from './ruang-santai/YouTubePlayerSection';
import { LiveCommerceSection } from './ruang-santai/LiveCommerceSection';
import { UmkmAdRegistrationSection } from './ruang-santai/UmkmAdRegistrationSection';
import { MarketplaceSection } from './ruang-santai/MarketplaceSection';

type RuangSantaiTab =
  | 'all'
  | 'audio'
  | 'youtube'
  | 'live'
  | 'iklan'
  | 'marketplace';

const MODULE_TABS: { id: RuangSantaiTab; label: string }[] = [
  { id: 'all', label: 'Semua Modul' },
  { id: 'audio', label: 'Radio & Audio' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'live', label: 'Live UMKM' },
  { id: 'iklan', label: 'Daftar Iklan' },
  { id: 'marketplace', label: 'Marketplace' },
];

type ChannelKind = 'ambient' | 'radio';

interface UnifiedChannel {
  id: string;
  kind: ChannelKind;
  name: string;
  subtitle: string;
  description: string;
  badge: string;
  /** Frekuensi Web Audio API (dipakai untuk kanal suasana atau cadangan lembut radio) */
  frequency: number;
  harmonic: number;
  /** URL stream audio langsung (diutamakan HTTPS) */
  streamUrl?: string;
  /** Tautan resmi stasiun radio bila browser membatasi stream langsung */
  officialUrl?: string;
}

const UNIFIED_CHANNELS: UnifiedChannel[] = [
  // 6 Kanal Suasana (Web Audio API)
  {
    id: 'senja-lofi',
    kind: 'ambient',
    name: 'Senja Hangat',
    subtitle: 'Akustik & Lo-Fi',
    description: 'Alunan nada hangat untuk menemani sore sembari menunggu cucian rapi.',
    badge: '74 BPM',
    frequency: 196,
    harmonic: 293.66,
  },
  {
    id: 'kopi-pagi',
    kind: 'ambient',
    name: 'Kopi Pagi',
    subtitle: 'Instrumental Tenang',
    description: 'Harmoni lembut bernuansa pagi agar fokus bekerja dari rumah atau kedai.',
    badge: '82 BPM',
    frequency: 220,
    harmonic: 329.63,
  },
  {
    id: 'hujan-ringan',
    kind: 'ambient',
    name: 'Hujan Ringan',
    subtitle: 'Suasana Alam',
    description: 'Derau hujan halus yang menenangkan pikiran setelah aktivitas padat.',
    badge: 'Ambient',
    frequency: 146.83,
    harmonic: 220,
  },
  {
    id: 'malam-kota',
    kind: 'ambient',
    name: 'Malam Kota',
    subtitle: 'Jazz Lembut',
    description: 'Nuansa santai malam hari untuk menemani perjalanan pulang Vanna Jek.',
    badge: '68 BPM',
    frequency: 174.61,
    harmonic: 261.63,
  },
  {
    id: 'fokus-digital',
    kind: 'ambient',
    name: 'Ruang Kerja',
    subtitle: 'Minimal Synth',
    description: 'Latar suara minimalis tanpa lirik untuk produktivitas & desain UMKM.',
    badge: '90 BPM',
    frequency: 164.81,
    harmonic: 246.94,
  },
  {
    id: 'istirahat',
    kind: 'ambient',
    name: 'Rehat Sejenak',
    subtitle: 'Relaksasi',
    description: 'Frekuensi rendah yang halus untuk melepas lelah sejenak.',
    badge: 'Slow',
    frequency: 130.81,
    harmonic: 196,
  },

  // 8 Kanal Radio Siaran
  {
    id: 'radio-iradio-jakarta',
    kind: 'radio',
    name: 'I-Radio Jakarta',
    subtitle: '89.6 FM · Pop Indonesia',
    description: 'Siaran musik Indonesia terbaik menemani waktu santai dan aktivitas harian.',
    badge: 'Live FM',
    frequency: 196,
    harmonic: 293.66,
    streamUrl: 'https://stream.radiojar.com/4ywdgup3bnzuv',
    officialUrl: 'https://onlineradiobox.com/id/iradio/',
  },
  {
    id: 'radio-suara-giri',
    kind: 'radio',
    name: 'Suara Giri 98.4 FM',
    subtitle: '98.4 FM · Gresik',
    description: 'Kanal hiburan dan lagu populer Jawa Timur untuk suasana hangat.',
    badge: '98.4 FM',
    frequency: 185,
    harmonic: 277.18,
    streamUrl: 'http://streaming.girifm.com:8010/;stream.mp3',
    officialUrl: 'https://zeno.fm/radio/suara-giri-fm-98-4/',
  },
  {
    id: 'radio-wijaya',
    kind: 'radio',
    name: 'Wijaya FM 103.5 FM',
    subtitle: '103.5 FM · Surabaya',
    description: 'Siaran musik hits dan informasi ringan dari Surabaya.',
    badge: '103.5 FM',
    frequency: 207.65,
    harmonic: 311.13,
    officialUrl: 'https://zeno.fm/radio/wijaya-103-5-fm-langsung/',
  },
  {
    id: 'radio-retjo-buntung',
    kind: 'radio',
    name: 'Retjo Buntung 99.4',
    subtitle: '99.4 FM · Yogyakarta',
    description: 'Bincang santai, budaya, dan lagu pilihan bernuansa Yogyakarta.',
    badge: '99.4 FM',
    frequency: 174.61,
    harmonic: 261.63,
    officialUrl: 'https://zeno.fm/radio/retjo-buntung-99-4-fm/',
  },
  {
    id: 'radio-v-radio',
    kind: 'radio',
    name: 'V Radio',
    subtitle: '106.6 FM · Jakarta',
    description: 'Hiburan modern, informasi gaya hidup, dan lagu pilihan masa kini.',
    badge: '106.6 FM',
    frequency: 220,
    harmonic: 329.63,
    streamUrl: 'http://202.147.199.100:8000/;stream.nsv',
    officialUrl: 'https://onlineradiobox.com/id/vradio/',
  },
  {
    id: 'radio-rri-pro3',
    kind: 'radio',
    name: 'RRI Pro 3 KBRN',
    subtitle: 'Jaringan Berita Nasional',
    description: 'Informasi nasional, dialog aktual, dan warta langsung dari RRI Pro 3.',
    badge: 'KBRN',
    frequency: 164.81,
    harmonic: 246.94,
    streamUrl: 'http://pvstreaming.rri.co.id:9014/kbrn.mp3',
    officialUrl: 'https://rri.co.id/streaming',
  },
  {
    id: 'radio-iradio-fm',
    kind: 'radio',
    name: 'Iradio FM',
    subtitle: 'Musik Indonesia Nonstop',
    description: 'Pilihan lagu pop dan akustik nusantara yang ramah didengar sepanjang hari.',
    badge: 'Live FM',
    frequency: 196,
    harmonic: 246.94,
    streamUrl: 'https://stream.radiojar.com/4ywdgup3bnzuv',
    officialUrl: 'https://onlineradiobox.com/id/iradio/',
  },
  {
    id: 'radio-sb-fm',
    kind: 'radio',
    name: 'SB FM tembang kena',
    subtitle: 'Parepare · Tembang Kenangan',
    description: 'Lagu-lagu kenangan dan nostalgia hangat era 80-an hingga 90-an.',
    badge: 'Kenangan',
    frequency: 146.83,
    harmonic: 220,
    officialUrl: 'https://onlineradiobox.com/id/sbfmparepare/',
  },
];

const EQ_BARS = [
  38, 62, 48, 84, 54, 92, 66, 44, 78, 58, 88, 50, 72, 40, 82, 60, 74, 46, 68, 52, 76, 42, 86, 56,
];

interface RuangSantaiPageProps {
  session: AuthSession | null;
  selectedInterests: string[];
  onSaveInterest: (id: string, label: string, note?: string) => Promise<'supabase' | 'local'>;
  onRemoveInterest: (id: string) => void;
  onOpenVideoPreview: (unit: BusinessUnitShowcase) => void;
  onOpenCustomerTab: (tab: CustomerServiceTab) => void;
  umkmAds: UmkmAdSubmission[];
  onSubmitAd: (
    payload: Omit<UmkmAdSubmission, 'id' | 'status' | 'createdAt' | 'syncSource'>
  ) => Promise<UmkmAdSubmission>;
}

export function RuangSantaiPage({
  session,
  selectedInterests,
  onSaveInterest,
  onRemoveInterest,
  onOpenVideoPreview,
  onOpenCustomerTab,
  umkmAds,
  onSubmitAd,
}: RuangSantaiPageProps) {
  const [activeModule, setActiveModule] = useState<RuangSantaiTab>('all');
  const [filterKind, setFilterKind] = useState<'all' | ChannelKind>('all');
  const [activeChannelId, setActiveChannelId] = useState<string>(UNIFIED_CHANNELS[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [playbackMode, setPlaybackMode] = useState<'idle' | 'ambient' | 'stream'>('idle');
  const [streamNotice, setStreamNotice] = useState<string>('');
  const [volume, setVolume] = useState<number>(0.5);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  // Penanda minat layanan lanjutan
  const [interestNote, setInterestNote] = useState<string>('');
  const [savingInterestId, setSavingInterestId] = useState<string | null>(null);
  const [interestFeedback, setInterestFeedback] = useState<string>('');

  // Audio refs (single synchronized player engine)
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRefs = useRef<OscillatorNode[]>([]);
  const noiseRef = useRef<AudioBufferSourceNode | null>(null);

  const activeChannel =
    UNIFIED_CHANNELS.find((ch) => ch.id === activeChannelId) ?? UNIFIED_CHANNELS[0];

  const visibleChannels =
    filterKind === 'all'
      ? UNIFIED_CHANNELS
      : UNIFIED_CHANNELS.filter((ch) => ch.kind === filterKind);

  const stopAmbientAudio = () => {
    oscRefs.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Already stopped
      }
    });
    oscRefs.current = [];
    if (noiseRef.current) {
      try {
        noiseRef.current.stop();
        noiseRef.current.disconnect();
      } catch {
        // Already stopped
      }
      noiseRef.current = null;
    }
  };

  const stopRadioStream = () => {
    const audio = audioElRef.current;
    if (!audio) return;
    try {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    } catch {
      // Ignore media stop issues
    }
  };

  const stopAllAudio = () => {
    stopAmbientAudio();
    stopRadioStream();
    setIsConnecting(false);
    setPlaybackMode('idle');
    setIsPlaying(false);
  };

  const startAmbientAudio = (channel: UnifiedChannel) => {
    stopRadioStream();
    stopAmbientAudio();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      setStreamNotice('Browser tidak mendukung pemutar suara Web Audio.');
      return;
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const masterGain = gainRef.current ?? ctx.createGain();
    if (!gainRef.current) {
      masterGain.connect(ctx.destination);
      gainRef.current = masterGain;
    }
    masterGain.gain.setTargetAtTime(isMuted ? 0 : volume * 0.14, ctx.currentTime, 0.08);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = channel.id === 'hujan-ringan' ? 900 : 480;
    filter.connect(masterGain);

    if (channel.id === 'hujan-ringan') {
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 1.8;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;
      noise.connect(filter);
      noise.start();
      noiseRef.current = noise;
    }

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = channel.frequency;

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = channel.harmonic;

    const subGain = ctx.createGain();
    subGain.gain.value = 0.25;

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);

    osc1.start();
    osc2.start();
    oscRefs.current = [osc1, osc2];

    setIsConnecting(false);
    setPlaybackMode('ambient');
    setIsPlaying(true);
  };

  const playChannel = (channel: UnifiedChannel) => {
    setStreamNotice('');
    setElapsedSec(0);

    if (channel.kind === 'ambient') {
      startAmbientAudio(channel);
      return;
    }

    // Channel radio siaran
    stopAmbientAudio();
    const isHttpsPage = window.location.protocol === 'https:';
    const isInsecureStream = Boolean(channel.streamUrl && /^http:\/\//i.test(channel.streamUrl));

    if (!channel.streamUrl) {
      stopRadioStream();
      setIsConnecting(false);
      setIsPlaying(false);
      setPlaybackMode('idle');
      setStreamNotice(
        `Siaran ${channel.name} diputar melalui portal resmi stasiun. Buka tautan resmi di bawah atau nyalakan suasana lembut pendamping.`
      );
      return;
    }

    if (isHttpsPage && isInsecureStream) {
      stopRadioStream();
      setIsConnecting(false);
      setIsPlaying(false);
      setPlaybackMode('idle');
      setStreamNotice(
        `Browser membatasi tautan HTTP langsung pada halaman HTTPS. Buka siaran resmi ${channel.name} atau putar suasana lembut pendamping.`
      );
      return;
    }

    const audio = audioElRef.current;
    if (!audio) return;

    setIsConnecting(true);
    setPlaybackMode('stream');
    setIsPlaying(false);

    audio.src = channel.streamUrl;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;

    audio
      .play()
      .then(() => {
        setIsConnecting(false);
        setIsPlaying(true);
      })
      .catch(() => {
        setIsConnecting(false);
        setIsPlaying(false);
        setPlaybackMode('idle');
        setStreamNotice(
          `Siaran langsung ${channel.name} sedang sibuk atau dibatasi browser. Silakan buka tautan resmi atau putar suasana lembut.`
        );
      });
  };

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(
        isMuted ? 0 : volume * 0.14,
        audioCtxRef.current.currentTime,
        0.06
      );
    }
    if (audioElRef.current) {
      audioElRef.current.volume = isMuted ? 0 : volume;
      audioElRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      stopAmbientAudio();
      stopRadioStream();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying || isConnecting) {
      stopAllAudio();
    } else {
      playChannel(activeChannel);
    }
  };

  const handleSelectChannel = (channel: UnifiedChannel) => {
    setActiveChannelId(channel.id);
    if (channel.id === activeChannelId && isPlaying) {
      return;
    }
    if (isPlaying || isConnecting || channel.kind === 'radio') {
      playChannel(channel);
    } else {
      setElapsedSec(0);
      setStreamNotice('');
    }
  };

  const handleStepChannel = (dir: -1 | 1) => {
    const idx = UNIFIED_CHANNELS.findIndex((ch) => ch.id === activeChannelId);
    const nextIdx = (idx + dir + UNIFIED_CHANNELS.length) % UNIFIED_CHANNELS.length;
    const nextChannel = UNIFIED_CHANNELS[nextIdx];
    setActiveChannelId(nextChannel.id);
    if (isPlaying || isConnecting) {
      playChannel(nextChannel);
    } else {
      setElapsedSec(0);
      setStreamNotice('');
    }
  };

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const playbackStatusLabel = isConnecting
    ? 'Menghubungkan siaran...'
    : isPlaying
      ? playbackMode === 'stream'
        ? `Live Siaran · ${formatDuration(elapsedSec)}`
        : `Memutar Suasana · ${formatDuration(elapsedSec)}`
      : 'Siap Diputar';

  return (
    <section
      id="ruang-santai"
      className="py-10 lg:py-14 bg-gradient-to-b from-[#1c050d] via-[#240611] to-[#1c050d]"
    >
      {/* Hidden synchronized HTML5 audio element for radio streams */}
      <audio
        ref={audioElRef}
        preload="none"
        onPlaying={() => {
          setIsConnecting(false);
          setIsPlaying(true);
          setPlaybackMode('stream');
        }}
        onWaiting={() => setIsConnecting(true)}
        onError={() => {
          if (activeChannel.kind === 'radio' && (isPlaying || isConnecting)) {
            setIsConnecting(false);
            setIsPlaying(false);
            setPlaybackMode('idle');
            setStreamNotice(
              `Siaran ${activeChannel.name} belum dapat diputar langsung di browser ini. Buka tautan resmi atau gunakan suasana lembut pendamping.`
            );
          }
        }}
      />

      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Satu Kontainer Terpadu Ruang Santai */}
        <div className="rounded-3xl border border-[#55162b] bg-[#2f0916]/75 shadow-[0_24px_64px_rgba(0,0,0,0.45)] overflow-hidden">
          {/* Header Terpadu */}
          <div className="px-6 sm:px-8 pt-7 pb-6 border-b border-[#55162b]/80 flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-[#240611]/70">
            <div className="flex items-start gap-4">
              <ZeevannaLogo variant="mark" size="md" mode="alternating" className="mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#f48fb1] mb-2">
                  Identitas Merek Zeevanna · Pilot Zona 1 Kabupaten Pandeglang
                </p>
                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#f8ecec]">
                  Ruang Santai Terpadu Zeevanna
                </h1>
              </div>
            </div>
            <p className="text-sm text-[#d6b6c0] max-w-md lg:text-right leading-relaxed">
              Radio &amp; audio suasana, embed YouTube, jualan live vertikal, pendaftaran iklan UMKM, dan Marketplace Zeevanna dalam satu ruang terstruktur.
            </p>
          </div>

          {/* Bar Navigasi Modul Ruang Santai */}
          <div
            role="tablist"
            aria-label="Pilih modul Ruang Santai"
            className="px-6 sm:px-8 py-3.5 border-b border-[#55162b] bg-[#1c050d] flex gap-2 overflow-x-auto"
          >
            {MODULE_TABS.map((tab) => {
              const active = activeModule === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveModule(tab.id)}
                  className={`px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#c2185b] border-[#e11d48] text-[#f8ecec]'
                      : 'bg-[#240611] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/55 hover:text-[#f8ecec]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Modul 01: Radio Streaming & Audio Suasana */}
          {(activeModule === 'all' || activeModule === 'audio') && (
          <div className="p-6 sm:p-8 space-y-7">
            {/* Pemutar Utama Sinkron */}
            <div className="rounded-2xl border border-[#55162b] bg-[#1c050d] p-5 sm:p-7 space-y-5">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#d6b6c0]">
                    {activeChannel.kind === 'radio' ? (
                      <Radio className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                    ) : (
                      <Headphones className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                    )}
                    <span className="text-[#f48fb1] font-medium">
                      {activeChannel.kind === 'radio' ? 'Radio Siaran' : 'Kanal Suasana'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeChannel.subtitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-[#f6e7cb]">
                      {activeChannel.badge}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f6e7cb]">
                    {activeChannel.name}
                  </h2>
                  <p className="text-sm text-[#d6b6c0] max-w-2xl leading-relaxed">
                    {activeChannel.description}
                  </p>
                </div>

                <div className="text-xs font-mono tabular-nums text-[#f48fb1] shrink-0 md:text-right">
                  {playbackStatusLabel}
                </div>
              </div>

              {/* Equalizer */}
              <div
                aria-hidden="true"
                className="w-full h-16 rounded-xl bg-[#240611] border border-[#55162b] px-4 sm:px-5 flex items-end justify-between gap-1 sm:gap-1.5 py-3"
              >
                {EQ_BARS.map((heightPct, idx) => (
                  <span
                    key={idx}
                    className={`flex-1 rounded-sm transition-all duration-300 ${
                      isPlaying
                        ? 'bg-gradient-to-t from-[#c2185b] via-[#e11d48] to-[#f48fb1]'
                        : isConnecting
                          ? 'bg-[#c2185b]/60 animate-pulse'
                          : 'bg-[#55162b]'
                    }`}
                    style={{
                      height: isPlaying
                        ? `${Math.max(18, (heightPct + ((elapsedSec * 19 + idx * 13) % 35)) % 92)}%`
                        : `${Math.max(14, Math.round(heightPct * 0.28))}%`,
                    }}
                  />
                ))}
              </div>

              {/* Pesan Bantuan Stream Radio */}
              {streamNotice && (
                <div className="rounded-xl border border-[#e11d48]/45 bg-[#2f0916] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#f8ecec]/90">
                    <AlertCircle className="w-4 h-4 text-[#f48fb1] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{streamNotice}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setStreamNotice('');
                        startAmbientAudio(activeChannel);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-xs font-semibold text-[#f8ecec] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Putar Suasana Serupa
                    </button>
                    {activeChannel.officialUrl && (
                      <a
                        href={activeChannel.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#55162b] bg-[#240611] hover:border-[#f48fb1]/60 text-xs font-medium text-[#f6e7cb] transition-colors whitespace-nowrap"
                      >
                        Siaran Resmi
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Kontrol Pemutar Utama */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-[#55162b]/80">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleStepChannel(-1)}
                    aria-label="Kanal sebelumnya"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#55162b] bg-[#240611] hover:bg-[#3b0a1a] text-[#f6e7cb] transition-colors cursor-pointer"
                  >
                    <SkipBack className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center justify-center gap-2.5 px-6 h-11 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-[#f8ecec] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isConnecting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        Menghubungkan...
                      </>
                    ) : isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" aria-hidden="true" />
                        {activeChannel.kind === 'radio' && playbackMode === 'stream'
                          ? 'Hentikan Radio'
                          : 'Jeda Suara'}
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" aria-hidden="true" />
                        {activeChannel.kind === 'radio' ? 'Putar Radio' : 'Putar Suasana'}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStepChannel(1)}
                    aria-label="Kanal berikutnya"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#55162b] bg-[#240611] hover:bg-[#3b0a1a] text-[#f6e7cb] transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {activeChannel.officialUrl && !streamNotice && (
                    <a
                      href={activeChannel.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 h-11 rounded-lg border border-[#55162b] bg-[#240611] hover:border-[#f48fb1]/60 text-xs font-medium text-[#d6b6c0] hover:text-[#f6e7cb] transition-colors whitespace-nowrap"
                    >
                      Portal Resmi
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto md:min-w-[230px]">
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-label={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#55162b] bg-[#240611] hover:bg-[#3b0a1a] text-[#f8ecec] cursor-pointer shrink-0"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-[#f48fb1]" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#f48fb1]" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    aria-label="Volume Ruang Santai"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setVolume(next);
                      if (next > 0 && isMuted) setIsMuted(false);
                    }}
                    className="w-full accent-[#e11d48] cursor-pointer"
                  />
                  <span className="font-mono text-xs text-[#f6e7cb] tabular-nums w-9 text-right shrink-0">
                    {Math.round((isMuted ? 0 : volume) * 100)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Filter & Grid Kanal Suasana + Radio Siaran */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-[#f6e7cb]">
                  Pilih Kanal Suasana &amp; Radio Siaran
                </h3>

                <div
                  role="tablist"
                  aria-label="Filter kanal Ruang Santai"
                  className="inline-flex gap-1 p-1 rounded-lg border border-[#55162b] bg-[#1c050d] self-start sm:self-auto"
                >
                  {(
                    [
                      { id: 'all', label: `Semua (${UNIFIED_CHANNELS.length})` },
                      {
                        id: 'ambient',
                        label: `Suasana (${UNIFIED_CHANNELS.filter((c) => c.kind === 'ambient').length})`,
                      },
                      {
                        id: 'radio',
                        label: `Radio (${UNIFIED_CHANNELS.filter((c) => c.kind === 'radio').length})`,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={filterKind === tab.id}
                      onClick={() => setFilterKind(tab.id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        filterKind === tab.id
                          ? 'bg-[#c2185b] text-[#f8ecec]'
                          : 'text-[#d6b6c0] hover:text-[#f8ecec]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {visibleChannels.map((channel) => {
                  const selected = channel.id === activeChannelId;
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => handleSelectChannel(channel)}
                      className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between gap-3 cursor-pointer ${
                        selected
                          ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f8ecec]'
                          : 'bg-[#240611] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/55 hover:text-[#f8ecec]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#f48fb1]">
                          {channel.kind === 'radio' ? (
                            <Radio className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Headphones className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>{channel.kind === 'radio' ? 'Radio' : 'Suasana'}</span>
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#f6e7cb]/90">
                          {channel.badge}
                        </span>
                      </div>

                      <div>
                        <div className="font-display text-sm sm:text-base font-bold text-[#f6e7cb] leading-snug">
                          {channel.name}
                        </div>
                        <div className="text-xs text-[#d6b6c0] mt-0.5 line-clamp-1">
                          {channel.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          )}

          {/* Modul 02: Embed YouTube & BGM Santai */}
          {(activeModule === 'all' || activeModule === 'youtube') && (
            <YouTubePlayerSection />
          )}

          {/* Modul 03: Jualan Live Interaktif (Vertikal) */}
          {(activeModule === 'all' || activeModule === 'live') && (
            <LiveCommerceSection
              selectedInterests={selectedInterests}
              onOrderNow={onOpenCustomerTab}
              onMarkInterest={async (id, label) => {
                await onSaveInterest(id, label, 'Ditandai dari sesi Live Ruang Santai');
              }}
              senderName={session?.name}
            />
          )}

          {/* Modul 04: Pendaftaran Iklan UMKM Lokal */}
          {(activeModule === 'all' || activeModule === 'iklan') && (
            <UmkmAdRegistrationSection
              submissions={umkmAds}
              onSubmitAd={onSubmitAd}
            />
          )}

          {/* Modul 05: Marketplace Zeevanna */}
          {(activeModule === 'all' || activeModule === 'marketplace') && (
            <MarketplaceSection
              selectedInterests={selectedInterests}
              onOrderItem={onOpenCustomerTab}
              onMarkInterest={async (id, label) => {
                await onSaveInterest(id, label, 'Ditandai dari Marketplace Ruang Santai');
              }}
            />
          )}

          {/* Feed Pratinjau UMKM & Konsep Video 15 Detik */}
          {activeModule === 'all' && (
          <div className="px-6 sm:px-8 py-8 border-t border-[#55162b] bg-[#1c050d]/85 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#f48fb1] mb-1">
                  Feed Pratinjau UMKM &amp; Video Pendek
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f6e7cb]">
                  Cuplikan 15 Detik Unit Layanan Zeevanna
                </h2>
              </div>
              <p className="text-xs text-[#d6b6c0] max-w-sm sm:text-right">
                Klik salah satu kartu untuk memutar storyboard 15 detik tanpa meninggalkan Ruang Santai.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {UMKM_PREVIEW_FEED.map((item) => {
                const targetUnit = BUSINESS_UNIT_SHOWCASE.find((u) => u.id === item.unitId);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (targetUnit) onOpenVideoPreview(targetUnit);
                    }}
                    className="group text-left rounded-2xl border border-[#55162b] bg-[#240611] hover:border-[#f48fb1]/65 overflow-hidden transition-colors flex flex-col justify-between cursor-pointer"
                  >
                    <div className="relative aspect-[16/9] w-full bg-[#3b0a1a] overflow-hidden border-b border-[#55162b]">
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="zvn-overlay-caption absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded bg-[#1c050d]/85 border border-[#f48fb1]/45 font-mono text-[11px] font-semibold text-[#f8ecec] tabular-nums">
                        <Play className="w-3 h-3 text-[#f48fb1]" aria-hidden="true" />
                        {item.durationLabel}
                      </span>
                    </div>
                    <div className="p-4 space-y-1.5 flex-1">
                      <div className="text-[11px] font-semibold text-[#f48fb1]">
                        {item.tag}
                      </div>
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#f6e7cb] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#d6b6c0] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          )}

          {/* Blok 3 (Tetap Menyatu di Dalam Kontainer yang Sama): Pratinjau & Penanda Minat Be Laundry */}
          <div className="px-6 sm:px-8 py-8 border-t border-[#55162b] bg-[#240611]/75 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#f48fb1] mb-1.5">
                  Tahap Persiapan · Segera Hadir
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f8ecec]">
                  Pratinjau &amp; Penanda Minat Jasa Laundry (Be Laundry)
                </h2>
                <p className="text-sm text-[#d6b6c0] mt-1">
                  Delapan layanan utama Zeevanna (termasuk <span className="text-[#f6e7cb]">Lainufa Radio</span>,{' '}
                  <span className="text-[#f6e7cb]">Jasa Pijat / Massage</span>,{' '}
                  <span className="text-[#f6e7cb]">Bi RApi</span>,{' '}
                  <span className="text-[#f6e7cb]">Lari Sambil Belanja</span>,{' '}
                  <span className="text-[#f6e7cb]">Gasha Nitip</span>, dan{' '}
                  <span className="text-[#f6e7cb]">Iam Pay</span>) sudah berstatus{' '}
                  <strong className="text-[#f6e7cb]">Aktif</strong>. Saat ini hanya{' '}
                  <strong className="text-[#f6e7cb]">Jasa Laundry (Be Laundry)</strong> yang masih
                  dalam tahap persiapan akhir dan tersimpan ke{' '}
                  <code className="font-mono text-xs text-[#f6e7cb]">
                    zeevanna_service_interests
                  </code>
                  .
                </p>
              </div>

              <div className="w-full lg:max-w-xs">
                <label
                  htmlFor="interest-note"
                  className="block text-xs font-medium text-[#d6b6c0] mb-1.5"
                >
                  Catatan singkat kebutuhan <span className="text-[#a8828e]">(opsional)</span>
                </label>
                <input
                  id="interest-note"
                  type="text"
                  value={interestNote}
                  onChange={(e) => setInterestNote(e.target.value)}
                  placeholder="Contoh: Jadwal akhir pekan Zona 1"
                  className="w-full h-10 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
                />
              </div>
            </div>

            {interestFeedback && (
              <p className="text-xs font-medium text-[#f48fb1]" role="status">
                {interestFeedback}
              </p>
            )}

            <div className="grid grid-cols-1 gap-4">
              {UPCOMING_INTERESTS.map((item) => {
                const marked = selectedInterests.includes(item.id);
                const isSaving = savingInterestId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`p-6 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
                      marked
                        ? 'bg-[#3b0a1a] border-[#e11d48]'
                        : 'bg-[#1c050d] border-dashed border-[#f6e7cb]/40'
                    }`}
                  >
                    <div className="max-w-2xl">
                      <div className="text-xs font-medium text-[#f6e7cb] mb-1">
                        {item.targetArea}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#f6e7cb]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#d6b6c0] mt-1.5 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={async () => {
                        if (marked) {
                          onRemoveInterest(item.id);
                          setInterestFeedback(
                            `Penanda "${item.serviceLabel}" dilepas dari daftar.`
                          );
                          return;
                        }
                        setSavingInterestId(item.id);
                        const savedTo = await onSaveInterest(
                          item.id,
                          item.serviceLabel,
                          interestNote
                        );
                        setSavingInterestId(null);
                        setInterestFeedback(
                          savedTo === 'supabase'
                            ? `Minat "${item.serviceLabel}" tersimpan ke Supabase (zeevanna_service_interests).`
                            : `Minat "${item.serviceLabel}" tersimpan aman di perangkat ini.`
                        );
                        if (session?.userId || interestNote.trim()) {
                          setInterestNote('');
                        }
                      }}
                      className={`self-start sm:self-center shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
                        marked
                          ? 'bg-[#c2185b] hover:bg-[#e11d48] text-[#f8ecec]'
                          : 'border border-[#55162b] bg-[#240611] hover:border-[#f48fb1]/60 text-[#f6e7cb]'
                      }`}
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          Menyimpan...
                        </>
                      ) : marked ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          Minat Tercatat
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-4 h-4 text-[#f48fb1]" aria-hidden="true" />
                          Tandai Minat
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
