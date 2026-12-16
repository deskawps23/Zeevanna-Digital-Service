import React, { useEffect, useRef, useState } from "react";

const STASIUN = [
  { id: "deskawps-radio", nama: "Deskawps Radio Full Band", nuansa: "Live Audio • Santai Menunggu", url: "https://stream.zeno.fm/0r0xa792kwzuv" },
  { id: "chill", nama: "Indie & Alternative Band", nuansa: "Live Audio • Hangat & Tenang", url: "https://stream.zeno.fm/f3wvbbt7af8uv" },
  { id: "jazz", nama: "Pop Rock Band", nuansa: "Live Audio • Elegan Zeevanna", url: "https://stream.zeno.fm/5413v3t7af8uv" },
  { id: "akustik", nama: "Nusantara Band", nuansa: "Live Audio • Relaksasi Sore", url: "https://stream.zeno.fm/9e95t77af8uv" }
];

const IKLAN_BAWAAN = [
  { id: "perumahan", kategori: "IKLAN PERUMAHAN", judul: "Hunian Nyaman & Strategis Area Pandeglang", ringkas: "Cicilan ringan, lokasi asri dekat akses kota & fasilitas umum. Cocok untuk keluarga muda.", cta: "Tanya Promo Rumah WA", wa: "6285695272863", aktif: true },
  { id: "musik", kategori: "PROMO MUSIK & SIARAN", judul: "Promosikan Lagu, Kanal Live & Request Musik", ringkas: "Tayangkan rilis lagu, cover, atau kanal siaran musik langsung di Ruang Santai Zeevanna.", cta: "Promo Musik via WA", wa: "6285695272863", aktif: true },
  { id: "jasa", kategori: "SPOTLIGHT ZONA 1", judul: "Zee Trika & Layanan Harian Pandeglang", ringkas: "Layanan rapi & tepat waktu untuk area Pandeglang, Majasari, Karangtanjung, Cadasari, Koroncong & Kaduhejo.", cta: "Pesan Layanan WA", wa: "6285695272863", aktif: true }
];

const STORAGE_KEY = "zv_ruang_promo_v1";

export default function RuangSantaiPlayer() {
  const audioRef = useRef(null);
  const [aktif, setAktif] = useState(STASIUN[0]);
  const [putar, setPutar] = useState(false);
  const [linkCustom, setLinkCustom] = useState("");
  const [urlAktif, setUrlAktif] = useState(STASIUN[0].url);

  const [daftarPromo, setDaftarPromo] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) && parsed.length ? parsed : IKLAN_BAWAAN;
    } catch {
      return IKLAN_BAWAAN;
    }
  });
  const [idxAktif, setIdxAktif] = useState(0);
  const [bukaKelola, setBukaKelola] = useState(false);
  const [autoRotasi, setAutoRotasi] = useState(false);
  const [katBaru, setKatBaru] = useState("IKLAN PERUMAHAN");
  const [judulBaru, setJudulBaru] = useState("");
  const [ringkasBaru, setRingkasBaru] = useState("");
  const [ctaBaru, setCtaBaru] = useState("Hubungi via WA");

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarPromo)); } catch {}
  }, [daftarPromo]);

  const promoTayang = daftarPromo.filter((x) => x.aktif);
  const slotSekarang = promoTayang.length ? promoTayang[idxAktif % promoTayang.length] : null;

  useEffect(() => {
    if (!autoRotasi || promoTayang.length <= 1) return;
    const t = setInterval(() => {
      setIdxAktif((prev) => (prev + 1) % promoTayang.length);
    }, 7000);
    return () => clearInterval(t);
  }, [autoRotasi, promoTayang.length]);

  const mainkan = (urlBaru, stObj = null) => {
    if (stObj) setAktif(stObj);
    setUrlAktif(urlBaru);
    setPutar(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.src = urlBaru;
        audioRef.current.play().catch(() => {});
      }
    }, 50);
  };

  const togglePutar = () => {
    if (!audioRef.current) return;
    if (putar) {
      audioRef.current.pause();
      setPutar(false);
    } else {
      audioRef.current.src = urlAktif;
      audioRef.current.play().catch(() => {});
      setPutar(true);
    }
  };

  const onSubmitLink = (e) => {
    e.preventDefault();
    const v = linkCustom.trim();
    if (!v) return;
    mainkan(v, null);
  };

  const tambahIklanCepat = (e) => {
    e.preventDefault();
    if (!judulBaru.trim()) return;
    const item = {
      id: "promo-" + Date.now(),
      kategori: katBaru.trim() || "PROMO SPESIAL",
      judul: judulBaru.trim(),
      ringkas: ringkasBaru.trim() || "Promo langsung aktif di Ruang Santai Zeevanna Digital & Service.",
      cta: ctaBaru.trim() || "Hubungi via WA",
      wa: "6285695272863",
      aktif: true
    };
    setDaftarPromo((prev) => [item, ...prev]);
    setIdxAktif(0);
    setJudulBaru("");
    setRingkasBaru("");
  };

  const toggleAktifItem = (idItem) => {
    setDaftarPromo((prev) => prev.map((it) => (it.id === idItem ? { ...it, aktif: !it.aktif } : it)));
    setIdxAktif(0);
  };

  const resetBawaan = () => {
    setDaftarPromo(IKLAN_BAWAAN);
    setIdxAktif(0);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  };

  return (
    <div style={{ background: "var(--permukaan-kartu, #fffdfb)", border: "1px solid var(--garis-halus, #dfd8d3)", borderRadius: 16, padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#5b142c", letterSpacing: "0.06em" }}>LIVE STREAMING RADIO • RUANG SANTAI</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#2b0914", marginTop: 2 }}>{aktif ? aktif.nama : "Siaran Link Langsung"}</div>
          <div style={{ fontSize: 13, color: "#5c4d52" }}>{aktif ? aktif.nuansa : urlAktif}</div>
        </div>
        <span style={{ background: putar ? "#5b142c" : "#ede6f2", color: putar ? "#fffdfb" : "#420b1f", padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 800 }}>{putar ? "● ON AIR" : "SIAP LIVE"}</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        {STASIUN.map((item) => {
          const terpilih = aktif && item.id === aktif.id;
            const mediaEmbed = getMediaEmbed(urlAktif || linkCustom);
return (
            <button key={item.id} type="button" onClick={() => mainkan(item.url, item)} style={{ background: terpilih ? "#5b142c" : "#f7e4ea", color: terpilih ? "#ffffff" : "#420b1f", border: "1px solid #5b142c", borderRadius: 999, padding: "8px 14px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
              {item.nama}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        <button type="button" onClick={togglePutar} style={{ background: "#5b142c", color: "#ffffff", border: "none", borderRadius: 10, padding: "9px 16px", fontSize: 13, fontWeight: 800, cursor: "pointer" }}>
          {putar ? "Jeda Live" : "Putar Live Streaming"}
        </button>
        <button type="button" onClick={() => { const idx = aktif ? (STASIUN.findIndex((s) => s.id === aktif.id) + 1) % STASIUN.length : 0; mainkan(STASIUN[idx].url, STASIUN[idx]); }} style={{ background: "#ede6f2", color: "#420b1f", border: "1px solid #c9bdd4", borderRadius: 10, padding: "9px 14px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
          Ganti Stasiun
        </button>
      </div>

      <audio ref={audioRef} controls preload="none" style={{ width: "100%", marginTop: 12, borderRadius: 10 }} />

      <form onSubmit={onSubmitLink} style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input type="url" value={linkCustom} onChange={(e) => setLinkCustom(e.target.value)} placeholder="Tempel link YouTube atau Spotify..." style={{ flex: 1, padding: "8px 12px", borderRadius: 10, border: "1px solid #cfc4bf", background: "#faf6f2", color: "#2b0914", fontSize: 13 }} />
        <button type="submit" style={{ background: "#420b1f", color: "#ffffff", border: "none", borderRadius: 10, padding: "8px 14px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
          Putar
        </button>
      </form>

      <div style={{ marginTop: 14, padding: 14, borderRadius: 14, background: "#faf6f2", border: "1px solid #e6d6dc" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: "#5b142c", background: "#f7e4ea", padding: "4px 10px", borderRadius: 999, letterSpacing: "0.05em" }}>RUANG PROMO OTOMATIS</span>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <button type="button" onClick={() => setAutoRotasi((v) => !v)} style={{ background: autoRotasi ? "#5b142c" : "#ede6f2", color: autoRotasi ? "#ffffff" : "#420b1f", border: "1px solid #c9bdd4", borderRadius: 8, padding: "5px 10px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
              {autoRotasi ? "Auto ON" : "Auto OFF"}
            </button>
            <button type="button" onClick={() => setBukaKelola((v) => !v)} style={{ background: "#5b142c", color: "#ffffff", border: "none", borderRadius: 8, padding: "5px 10px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
              {bukaKelola ? "Tutup Kelola" : "Kelola Iklan"}
            </button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
          {daftarPromo.filter((x) => x.aktif).map((it, i) => (
            <button key={it.id} type="button" onClick={() => setIdxAktif(i)} style={{ background: slotSekarang && slotSekarang.id === it.id ? "#5b142c" : "#f7e4ea", color: slotSekarang && slotSekarang.id === it.id ? "#ffffff" : "#420b1f", border: "1px solid #5b142c", borderRadius: 999, padding: "5px 11px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
              {it.kategori}
            </button>
          ))}
        </div>

        {slotSekarang ? (
          <div style={{ marginTop: 10, padding: 12, borderRadius: 12, background: "#ffffff", border: "1px solid #e6d6dc" }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: "#5b142c", letterSpacing: "0.05em" }}>{slotSekarang.kategori}</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#2b0914", marginTop: 4 }}>{slotSekarang.judul}</div>
            <div style={{ fontSize: 12, color: "#5c4d52", marginTop: 4, lineHeight: 1.45 }}>{slotSekarang.ringkas}</div>
            <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <a href={"https://wa.me/" + (slotSekarang.wa || "6285695272863") + "?text=" + encodeURIComponent("Halo Admin Zeevanna (085695272863), saya tertarik promo " + slotSekarang.kategori + ": " + slotSekarang.judul)} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", textDecoration: "none", background: "#5b142c", color: "#ffffff", borderRadius: 10, padding: "8px 14px", fontSize: 12, fontWeight: 800 }}>
                {slotSekarang.cta}
              </a>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: 10, padding: 12, borderRadius: 12, background: "#ffffff", border: "1px dashed #d6c4cc", fontSize: 12, color: "#5c4d52" }}>
            Semua slot promo sedang dijeda. Klik <b>Kelola Iklan</b> untuk mengaktifkan kembali iklan perumahan, musik, atau lainnya.
          </div>
        )}

        {bukaKelola && (
          <div style={{ marginTop: 12, padding: 12, borderRadius: 12, background: "#ffffff", border: "1px solid #d8c7cf" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#2b0914", marginBottom: 8 }}>Saklar ON / OFF Iklan Langsung</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {daftarPromo.map((it) => (
                <div key={it.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 8, background: "#faf6f2" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#2b0914" }}>{it.kategori} — {it.judul}</span>
                  <button type="button" onClick={() => toggleAktifItem(it.id)} style={{ background: it.aktif ? "#5b142c" : "#ede6f2", color: it.aktif ? "#ffffff" : "#420b1f", border: "1px solid #5b142c", borderRadius: 8, padding: "4px 10px", fontSize: 11, fontWeight: 800, cursor: "pointer" }}>
                    {it.aktif ? "ON" : "OFF"}
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={tambahIklanCepat} style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#2b0914" }}>Tambah Iklan Baru Sekali Klik</div>
              <select value={katBaru} onChange={(e) => setKatBaru(e.target.value)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #cfc4bf", fontSize: 12 }}>
                <option value="IKLAN PERUMAHAN">IKLAN PERUMAHAN</option>
                <option value="PROMO MUSIK & SIARAN">PROMO MUSIK & SIARAN</option>
                <option value="SPOTLIGHT ZONA 1">SPOTLIGHT ZONA 1</option>
                <option value="SPONSOR LIVE">SPONSOR LIVE</option>
              </select>
              <input type="text" value={judulBaru} onChange={(e) => setJudulBaru(e.target.value)} placeholder="Judul iklan (mis. Perumahan Asri Pandeglang / Rilis Single Baru)" style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #cfc4bf", fontSize: 12 }} />
              <input type="text" value={ringkasBaru} onChange={(e) => setRingkasBaru(e.target.value)} placeholder="Deskripsi singkat promo / harga / info kontak" style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #cfc4bf", fontSize: 12 }} />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button type="submit" style={{ background: "#5b142c", color: "#ffffff", border: "none", borderRadius: 8, padding: "7px 12px", fontSize: 12, fontWeight: 800, cursor: "pointer" }}>Simpan & Tayangkan</button>
                <button type="button" onClick={resetBawaan} style={{ background: "#ede6f2", color: "#420b1f", border: "1px solid #c9bdd4", borderRadius: 8, padding: "7px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Reset Bawaan</button>
              </div>
            </form>
          </div>
        )}
      </div>
    {mediaEmbed ? (
  <div style={{ marginTop: 10, borderRadius: 12, overflow: "hidden", border: "1px solid #cfc4bf", background: "#140b0e" }}>
    <iframe
      title={`Ruang Santai ${mediaEmbed.kind}`}
      src={mediaEmbed.src}
      width="100%"
      height={mediaEmbed.kind === "spotify" ? "152" : "210"}
      style={{ border: 0, display: "block" }}
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
    />
  </div>
) : null}
</div>
  );
}
