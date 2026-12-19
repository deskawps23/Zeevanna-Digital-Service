import React, { useEffect, useRef, useState } from "react";

const BASE = [
  { nama: "Prambors FM", url: "https://masima.rastream.com/pramborsfm" },
  { nama: "I-Radio Jakarta", url: "https://n02.radiojar.com/4ywdgup3bnzuv" },
  { nama: "RRI Pro 3 KBRN", url: "https://stream.radiojar.com/8s5u5tpdtwzuv" },
];

export default function RuangSantaiPlayer() {
  const [radios, setRadios] = useState(BASE);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const cur = radios[idx] || radios[0];

  // Ambil radio otomatis dari API, filter HTTPS & buang non-radio / Suara Giri
  useEffect(() => {
    let alive = true;
    fetch("https://de1.api.radio-browser.info/json/stations/search?limit=30&country=Indonesia&hidebroken=true")
      .then((r) => r.json())
      .then((list) => {
        if (!alive || !Array.isArray(list)) return;
        const mapped = list
          .filter((s) => s.url_resolved && s.url_resolved.startsWith("https://"))
          .filter((s) => !/lofi|fokus|kopi|tidur|giri/i.test(s.name || ""))
          .slice(0, 8)
          .map((s) => ({ nama: s.name || "Radio", url: s.url_resolved }));
        if (mapped.length) {
          const merged = [...BASE, ...mapped.filter(m => !BASE.some(b => b.nama.trim().toLowerCase() === m.nama.trim().toLowerCase()))];
          setRadios(merged);
        }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  // Autoplay setelah sentuhan pertama (unlock audio browser HP)
  useEffect(() => {
    const unlock = () => {
      if (audioRef.current && !playing) {
        audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
      }
      document.removeEventListener("click", unlock);
      document.removeEventListener("touchstart", unlock);
    };
    document.addEventListener("click", unlock);
    document.addEventListener("touchstart", unlock);
    return () => {
      document.removeEventListener("click", unlock);
      document.removeEventListener("touchstart", unlock);
    };
  }, [playing]);

  // Ganti stasiun saat idx berubah dan sedang playing
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = cur?.url || "";
      if (playing) audioRef.current.play().catch(() => {});
    }
  }, [idx, cur?.url]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const prev = () => setIdx((i) => (i - 1 + radios.length) % radios.length);
  const next = () => setIdx((i) => (i + 1) % radios.length);

  return (
    <div style={{ padding: 16 }}>
      <audio ref={audioRef} preload="none" />
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 12, opacity: 0.7 }}>Sedang diputar • Streaming audio</div>
        <h2>{cur?.nama || "Radio"}</h2>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
        <button onClick={prev}>‹</button>
        <button onClick={togglePlay} style={{ fontSize: 20, padding: "8px 16px" }}>
          {playing ? "❚❚" : "▶"}
        </button>
        <button onClick={next}>›</button>
      </div>

      <div style={{ fontSize: 12, marginBottom: 8 }}>PILIH KANAL & RADIO</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {radios.map((s, i) => (
          <button
            key={s.url + i}
            onClick={() => { setIdx(i); }}
            style={{
              padding: "8px 12px",
              borderRadius: 999,
              border: i === idx ? "1px solid #ec4899" : "1px solid #444",
              background: i === idx ? "#be185d" : "transparent",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {s.nama}
          </button>
        ))}
      </div>
    </div>
  );
}
