import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ALBUMS_100 from "../data/deskawpsAlbums100.json";

const NORMAL_VOL = 0.8;
const DUCK_VOL = 0.16;
const SONGS_PER_BREAK = 2;
const SEGMENT_ROTATION = ["promo", "news", "promo"];
const NEWS_ENDPOINT = import.meta.env.VITE_NEWS_FEED_URL || "";

const ZONA1_PROMOS = [
  {
    id: "promo-setrika-zona1",
    category: "promosi",
    label: "Jasa Setrika Zona 1",
    startHour: 6,
    endHour: 21,
    script:
      "Promo layanan Zona 1 Kabupaten Pandeglang. Jasa setrika rapi, wangi, dan tepat waktu dari Zeevanna Digital dan Service siap membantu pakaian harian keluarga Anda.",
  },
  {
    id: "promo-aspirasi-ruang-santai",
    category: "promosi",
    label: "Aspirasi Ruang Santai",
    startHour: 0,
    endHour: 23,
    script:
      "Dukung layanan lanjutan di Ruang Santai Zeevanna untuk wilayah Kabupaten Pandeglang. Tandai layanan yang paling Anda nantikan agar prioritas pengembangan semakin tepat sasaran.",
  },
  {
    id: "promo-sore-komunitas",
    category: "promosi",
    label: "Siaran Komunitas Pandeglang",
    startHour: 15,
    endHour: 22,
    script:
      "Temani waktu santai Anda di Kabupaten Pandeglang bersama Deskawps Radio. Nikmati musik band indie, informasi layanan lokal, dan berita terverifikasi secara otomatis.",
  },
];

const FALLBACK_VERIFIED_NEWS = [
  {
    id: "news-ekonomi",
    category: "ekonomi",
    verified: true,
    script:
      "Berita ekonomi terverifikasi: penguatan ekosistem UMKM lokal dan kelancaran distribusi kebutuhan pokok terus dipantau untuk menjaga stabilitas usaha daerah.",
  },
  {
    id: "news-budaya",
    category: "budaya",
    verified: true,
    script:
      "Berita budaya terverifikasi: pelestarian seni tradisi, musik band lokal, dan ruang ekspresi komunitas terus dikembangkan untuk merawat identitas budaya.",
  },
  {
    id: "news-politik",
    category: "politik",
    verified: true,
    script:
      "Berita kebijakan publik terverifikasi: transparansi layanan publik dan partisipasi warga terus didorong agar pelayanan masyarakat berjalan tertib dan akuntabel.",
  },
];

function formatDuration(sec = 195) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function cleanScript(text = "") {
  return String(text)
    .replace(/<[^>]*>/g, " ")
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 340);
}

function getActivePromos(promos, now = new Date()) {
  const hour = now.getHours();
  const matched = promos.filter((p) => {
    const start = typeof p.startHour === "number" ? p.startHour : 0;
    const end = typeof p.endHour === "number" ? p.endHour : 23;
    return start <= end ? hour >= start && hour <= end : hour >= start || hour <= end;
  });
  return matched.length > 0 ? matched : promos;
}

export default function DeskawpsRadio() {
  const audioRef = useRef(null);
  const playRequestSeqRef = useRef(0);
  const activeItemRef = useRef(null);

  const [tracks, setTracks] = useState(() =>
    ALBUMS_100.filter((item) => Boolean(item.audioUrl)).slice(0, 100)
  );
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(NORMAL_VOL);
  const [autoDJ, setAutoDJ] = useState(true);

  const [songsInCycle, setSongsInCycle] = useState(0);
  const [rotationStep, setRotationStep] = useState(0);
  const [promoIdx, setPromoIdx] = useState(0);
  const [newsIdx, setNewsIdx] = useState(0);

  const [verifiedNews, setVerifiedNews] = useState(FALLBACK_VERIFIED_NEWS);
  const [activeSegment, setActiveSegment] = useState(null);
  const [isSpeakingAI, setIsSpeakingAI] = useState(false);
  const [statusMsg, setStatusMsg] = useState("Siap mengudara");

  const currentTrack = tracks[trackIndex] || null;

  const idVoice = useMemo(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.find((v) => /id[-_]/i.test(v.lang)) || null;
  }, [activeSegment]);

  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [trackIndex]);

  useEffect(() => {
    if (!NEWS_ENDPOINT || NEWS_ENDPOINT.includes("GANTI_DENGAN")) return;
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch(NEWS_ENDPOINT, { signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        const raw = Array.isArray(data) ? data : data.items || [];
        const valid = raw
          .filter((n) => n && n.verified === true && cleanScript(n.script).length >= 25)
          .map((n, i) => ({
            id: n.id || `live-news-${i}`,
            category: String(n.category || "umum").toLowerCase(),
            verified: true,
            script: cleanScript(n.script),
          }));
        if (valid.length > 0) setVerifiedNews(valid);
      } catch {
        // Gunakan berita terverifikasi cadangan jika feed belum aktif
      }
    })();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isSpeakingAI ? DUCK_VOL : volume;
  }, [isSpeakingAI, volume]);

  const playTrack = useCallback(
    async (targetIdx) => {
      if (!tracks.length || !audioRef.current) return;
      const safeIdx = ((targetIdx % tracks.length) + tracks.length) % tracks.length;
      const reqId = ++playRequestSeqRef.current;

      setTrackIndex(safeIdx);
      setStatusMsg("Memuat audio...");

      const audio = audioRef.current;
      const nextUrl = tracks[safeIdx].audioUrl;
      audio.volume = isSpeakingAI ? DUCK_VOL : volume;

      if (audio.getAttribute("src") !== nextUrl) {
        audio.pause();
        audio.src = nextUrl;
        audio.load();
      }

      try {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === "function") {
          await playPromise;
        }
        if (reqId !== playRequestSeqRef.current) return;
        setIsPlaying(true);
        setStatusMsg("Sedang mengudara");
      } catch (err) {
        if (reqId !== playRequestSeqRef.current) return;
        if (err && err.name === "AbortError") {
          return;
        }
        setIsPlaying(false);
        setStatusMsg(`Audio belum dapat diputar (${err?.message || "cek file audio"}).`);
      }
    },
    [tracks, isSpeakingAI, volume]
  );

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      playRequestSeqRef.current += 1;
      audioRef.current.pause();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      setIsSpeakingAI(false);
      setStatusMsg("Dijeda");
    } else {
      playTrack(trackIndex);
    }
  }, [isPlaying, playTrack, trackIndex]);

  const speakSegment = useCallback(
    (segment, onDone) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        onDone?.();
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(segment.script);
      utter.lang = "id-ID";
      if (idVoice) utter.voice = idVoice;
      utter.rate = 1.0;

      setActiveSegment(segment);
      setIsSpeakingAI(true);
      setStatusMsg(
        segment.category === "promosi"
          ? "Penyiar AI • Promo Zona 1"
          : `Penyiar AI • Berita ${segment.category}`
      );

      utter.onend = () => {
        setIsSpeakingAI(false);
        setActiveSegment(null);
        onDone?.();
      };
      utter.onerror = () => {
        setIsSpeakingAI(false);
        setActiveSegment(null);
        onDone?.();
      };

      window.speechSynthesis.speak(utter);
    },
    [idVoice]
  );

  const triggerPromoNow = useCallback(() => {
    const activeList = getActivePromos(ZONA1_PROMOS);
    if (!activeList.length) return;
    const chosen = activeList[promoIdx % activeList.length];
    setPromoIdx((prev) => prev + 1);

    speakSegment(chosen, () => {
      if (audioRef.current) {
        audioRef.current.volume = volume;
      }
      setStatusMsg(isPlaying ? "Sedang mengudara" : "Siap mengudara");
    });
  }, [promoIdx, speakSegment, volume, isPlaying]);

  const handleTrackEnded = useCallback(() => {
    const nextIdx = tracks.length ? (trackIndex + 1) % tracks.length : 0;
    const count = songsInCycle + 1;

    if (autoDJ && count >= SONGS_PER_BREAK) {
      setSongsInCycle(0);
      const kind = SEGMENT_ROTATION[rotationStep % SEGMENT_ROTATION.length];
      setRotationStep((prev) => prev + 1);

      const activePromos = getActivePromos(ZONA1_PROMOS);
      let seg = null;
      if (kind === "promo" && activePromos.length > 0) {
        seg = activePromos[promoIdx % activePromos.length];
        setPromoIdx((p) => p + 1);
      } else if (verifiedNews.length > 0) {
        seg = verifiedNews[newsIdx % verifiedNews.length];
        setNewsIdx((n) => n + 1);
      }

      if (seg) {
        speakSegment(seg, () => playTrack(nextIdx));
        return;
      }
    }

    setSongsInCycle(count);
    playTrack(nextIdx);
  }, [
    tracks.length,
    trackIndex,
    songsInCycle,
    autoDJ,
    rotationStep,
    promoIdx,
    verifiedNews,
    newsIdx,
    speakSegment,
    playTrack,
  ]);

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "[]"));
        const list = (Array.isArray(parsed) ? parsed : parsed.tracks || [])
          .filter((x) => x && x.title && x.audioUrl)
          .slice(0, 100);
        if (list.length > 0) {
          setTracks(list);
          setTrackIndex(0);
          setStatusMsg(`Memuat ${list.length} trek`);
        }
      } catch {
        setStatusMsg("Format JSON tidak valid");
      }
    };
    reader.readAsText(file);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="my-4 rounded-xl border border-[#3b2330] bg-[#190d13] text-[#f6eef2] overflow-hidden shadow-md font-mono">
      <audio ref={audioRef} onEnded={handleTrackEnded} preload="metadata" />

      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-gradient-to-r from-[#4A1224] via-[#5d1b35] to-[#361022] border-b border-[#4e2d3f]">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#e879a9]" />
          <span className="text-[11px] font-bold tracking-wider uppercase text-[#ffe4ef]">
            PLAYLIST • DESKAWPS ({tracks.length})
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={triggerPromoNow}
            title="Siarkan promosi Zona 1 Pandeglang sekarang"
            className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#7e366d] text-white hover:bg-[#944181] transition"
          >
            Promo Z1
          </button>
          <button
            type="button"
            onClick={() => setAutoDJ((v) => !v)}
            className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
              autoDJ ? "bg-[#e879a9] text-[#190d13]" : "bg-[#2e1722] text-[#d8c4ce]"
            }`}
          >
            DJ:{autoDJ ? "ON" : "OFF"}
          </button>
          <label className="px-2 py-0.5 rounded text-[10px] bg-[#12080d] text-[#f3dce6] border border-[#49293a] cursor-pointer hover:bg-[#26111c]">
            +JSON
            <input type="file" accept=".json" className="hidden" onChange={handleImportJson} />
          </label>
        </div>
      </div>

      <div className="max-h-56 overflow-y-auto bg-[#14090f] divide-y divide-[#25131c]">
        {tracks.map((item, idx) => {
          const active = idx === trackIndex;
          return (
            <button
              key={item.albumId || idx}
              ref={active ? activeItemRef : null}
              type="button"
              onClick={() => playTrack(idx)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 text-left text-[11px] transition ${
                active
                  ? "bg-[#5a1c36] text-[#fff0f6] font-bold"
                  : "text-[#cbb8c2] hover:bg-[#221019] hover:text-white"
              }`}
            >
              <span className="w-7 shrink-0 text-[#9b7e8c] tabular-nums">
                {active && isPlaying ? "▶" : `${idx + 1}.`}
              </span>
              <span className="flex-1 truncate">
                {item.title}{" "}
                <span className={active ? "text-[#f7bdd6] font-normal" : "text-[#8e7482]"}>
                  - {item.band} ({item.album})
                </span>
              </span>
              <span className="shrink-0 text-[#b59aa8] tabular-nums">
                {formatDuration(item.durationSec)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="px-3 py-1.5 bg-[#23111a] border-t border-[#3b2330] text-[10px] flex items-center justify-between gap-2">
        <span className="truncate text-[#f3dce6]">
          <strong className="text-[#f48fb1]">
            {isSpeakingAI ? "[AI DJ]" : "[INFO]"}
          </strong>{" "}
          {activeSegment
            ? activeSegment.script
            : "Tiap 2 lagu: Promo Zona 1 & Berita Terverifikasi (Politik, Budaya, Ekonomi)"}
        </span>
        <span className="shrink-0 px-1.5 py-0.5 rounded bg-[#7e57c2]/25 text-[#d7c4ff]">
          {isSpeakingAI ? "DUCK" : statusMsg}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 bg-[#1e0f17] border-t border-[#3b2330]">
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold text-white truncate">
            {currentTrack ? `${trackIndex + 1}. ${currentTrack.title}` : "Playlist Kosong"}
          </div>
          <div className="text-[10px] text-[#b498a6] truncate">
            {currentTrack
              ? `${currentTrack.band} • ${currentTrack.album} • ${trackIndex + 1}/${tracks.length}`
              : "Tambahkan audio full-band di public/audio/"}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => playTrack(trackIndex - 1)}
            className="px-2 py-1 rounded bg-[#2d1722] border border-[#4c2c3d] text-[10px] text-[#f6eef2] hover:bg-[#3d202f]"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="px-3 py-1 rounded bg-[#e879a9] text-[#190d13] text-[10px] font-bold hover:bg-[#f28eb9]"
          >
            {isPlaying ? "Jeda" : "Putar"}
          </button>
          <button
            type="button"
            onClick={() => playTrack(trackIndex + 1)}
            className="px-2 py-1 rounded bg-[#2d1722] border border-[#4c2c3d] text-[10px] text-[#f6eef2] hover:bg-[#3d202f]"
          >
            Next
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] text-[#cbb8c2]">
          <span>VOL</span>
          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(volume * 100)}
            onChange={(e) => setVolume(Number(e.target.value) / 100)}
            className="w-16 accent-[#e879a9]"
          />
          <span className="w-7 text-right tabular-nums">{Math.round(volume * 100)}%</span>
        </div>
      </div>
    </div>
  );
}
