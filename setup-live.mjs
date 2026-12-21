import fs from "node:fs";

const componentCode = `import React, { useState } from "react";

const SALURAN_LIVE = [
  {
    id: "lofi-live",
    judul: "Lofi Chill 24/7",
    nuansa: "Live Radio • Santai Menunggu",
    vid: "jfKfPfyJRdk"
  },
  {
    id: "akustik-live",
    judul: "Akustik & Kafe Sore",
    nuansa: "Live Stream • Hangat & Tenang",
    vid: "4xDzrJKXOOY"
  },
  {
    id: "jazz-live",
    judul: "Smooth Jazz Lounge",
    nuansa: "Live Stream • Elegan Zeevanna",
    vid: "Dx5qFachd3A"
  },
  {
    id: "hujan-live",
    judul: "Gerimis & Piano Tenang",
    nuansa: "Live Stream • Relaksasi Pandeglang",
    vid: "mPZkdNFkNps"
  }
];

export default function RuangSantaiPlayer({ isMini = false, onOpenRuangSantai }) {
  const [saluran, setSaluran] = useState(SALURAN_LIVE[0]);
  const [aktifLive, setAktifLive] = useState(false);
  const [linkInput, setLinkInput] = useState("");
  const [customSrc, setCustomSrc] = useState("");

  const pilihSaluran = (item) => {
    setSaluran(item);
    setCustomSrc("");
    setAktifLive(true);
  };

  const handleMuat = (e) => {
    e.preventDefault();
    const val = linkInput.trim();
    if (!val) return;

    if (val.includes("open.spotify.com")) {
      const embedSpotify = val.includes("/embed/")
        ? val
        : val.replace("open.spotify.com/", "open.spotify.com/embed/");
      setCustomSrc(embedSpotify);
      setAktifLive(true);
    } else if (val.includes("v=") || val.includes("youtu.be/")) {
      const videoId = val.includes("v=")
        ? val.split("v=")[1].split("&")[0]
        : val.split("youtu.be/")[1].split("?")[0];
      setCustomSrc("https://www.youtube.com/embed/" + videoId + "?autoplay=1&rel=0");
      setAktifLive(true);
    }
  };

  const streamUrl =
    customSrc ||
    (aktifLive ? "https://www.youtube.com/embed/" + saluran.vid + "?autoplay=1&rel=0" : "");

  if (isMini) {
    if (!aktifLive) return null;
    return (
      <div
        className="zv-music-card zv-music-mini"
        onClick={onOpenRuangSantai}
        style={{
          cursor: "pointer",
          borderLeft: "4px solid var(--burgundy-utama, #5b142c)"
        }}
      >
        <div className="zv-music-top">
          <div>
            <div
              className="zv-music-tag"
              style={{ color: "var(--burgundy-utama, #5b142c)", fontWeight: 700 }}
            >
              ● LIVE STREAMING • RUANG SANTAI
            </div>
            <div className="zv-music-title">
              {customSrc ? "Siaran Pilihan Pelanggan" : saluran.judul}
            </div>
          </div>
          <span
            style={{
              backgroundColor: "var(--burgundy-utama, #5b142c)",
              color: "#fffdfb",
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 600
            }}
          >
            Buka Player
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="zv-music-card"
      aria-label="Pemutar Musik Live Streaming Ruang Santai"
      style={{
        backgroundColor: "var(--permukaan-kartu, #fffdfb)",
        border: "1px solid var(--garis-halus, #dfd8d3)",
        borderRadius: 16,
        padding: 16
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "var(--burgundy-utama, #5b142c)",
              letterSpacing: "0.06em"
            }}
          >
            ● LIVE STREAMING • RUANG SANTAI
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>
            {customSrc ? "Siaran Pilihan Pelanggan" : saluran.judul}
          </div>
          <div style={{ fontSize: 13, color: "var(--teks-redup, #7a7276)" }}>
            {customSrc ? "Link Eksternal Aktif" : saluran.nuansa}
          </div>
        </div>
        <span
          style={{
            backgroundColor: aktifLive
              ? "var(--burgundy-utama, #5b142c)"
              : "var(--ungu-lembut, #ede6f2)",
            color: aktifLive ? "#fffdfb" : "var(--burgundy-gelap, #420b1f)",
            padding: "5px 12px",
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 700,
            whiteSpace: "nowrap"
          }}
        >
          {aktifLive ? "● ON AIR" : "Siap Live"}
        </span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        {SALURAN_LIVE.map((item) => {
          const isSel = !customSrc && item.id === saluran.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => pilihSaluran(item)}
              style={{
                backgroundColor: isSel
                  ? "var(--burgundy-utama, #5b142c)"
                  : "var(--pink-lembut, #f7e4ea)",
                color: isSel ? "#fffdfb" : "var(--burgundy-gelap, #420b1f)",
                border: "1px solid var(--garis-halus, #dfd8d3)",
                borderRadius: 999,
                padding: "7px 14px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              {item.judul}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button
          type="button"
          onClick={() => setAktifLive(!aktifLive)}
          style={{
            backgroundColor: "var(--burgundy-utama, #5b142c)",
            color: "#fffdfb",
            border: "none",
            borderRadius: 10,
            padding: "9px 16px",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer"
          }}
        >
          {aktifLive ? "Hentikan Live" : "Mulai Live Streaming"}
        </button>
        <button
          type="button"
          onClick={() => {
            const idx =
              (SALURAN_LIVE.findIndex((s) => s.id === saluran.id) + 1) %
              SALURAN_LIVE.length;
            pilihSaluran(SALURAN_LIVE[idx]);
          }}
          style={{
            backgroundColor: "var(--ungu-lembut, #ede6f2)",
            color: "var(--burgundy-gelap, #420b1f)",
            border: "1px solid var(--garis-halus, #dfd8d3)",
            borderRadius: 10,
            padding: "9px 14px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Ganti Saluran
        </button>
      </div>

      {streamUrl && (
        <iframe
          src={streamUrl}
          width="100%"
          height="170"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{
            borderRadius: 12,
            marginTop: 12,
            backgroundColor: "#1a0a10"
          }}
          title="Live Streaming Ruang Santai Zeevanna"
        />
      )}

      <form onSubmit={handleMuat} style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input
          type="url"
          value={linkInput}
          onChange={(e) => setLinkInput(e.target.value)}
          placeholder="Tempel link YouTube atau Spotify..."
          style={{
            flex: 1,
            padding: "8px 12px",
            borderRadius: 10,
            border: "1px solid var(--garis-halus, #dfd8d3)",
            backgroundColor: "var(--bg-tulang, #faf6f2)",
            fontSize: 13
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "var(--burgundy-gelap, #420b1f)",
            color: "#fffdfb",
            border: "none",
            borderRadius: 10,
            padding: "8px 14px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Putar Link
        </button>
      </form>
    </div>
  );
}
`;

fs.writeFileSync("src/components/RuangSantaiPlayer.jsx", componentCode, "utf8");
console.log("Sukses menulis src/components/RuangSantaiPlayer.jsx!");
