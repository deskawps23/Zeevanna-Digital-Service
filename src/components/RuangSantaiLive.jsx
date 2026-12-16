import React, { useState } from "react";

// Struktur data ini siap dihubungkan ke Supabase / Cloudflare R2 nanti
const FEED_ITEMS = [
  {
    id: "feed-1",
    tag: "HOT LIVE",
    title: "Setrika Rapi & Wangi Zona 1",
    desc: "Layanan setrika rumahan Pilot Zona 1 Pandeglang — cepat, rapi, & wangi.",
    cta: "Pesan Setrika",
    waText: "Halo Zeevanna, saya mau pesan layanan Setrika Zona 1",
    gradient: "linear-gradient(160deg, #4a0d24, #9d174d 55%, #3b0764)",
    // Isi youtubeEmbed dengan ID video YouTube (misal: "dQw4w9WgXcQ") jika sudah ada
    youtubeEmbed: ""
  },
  {
    id: "feed-2",
    tag: "PROMO JALAN",
    title: "Antar Jemput Cepat Vanna Jek",
    desc: "Tarif per jarak, jemput maks. 2 km, tujuan bebas & siap antar cepat.",
    cta: "Order Vanna Jek",
    waText: "Halo Zeevanna, saya mau order Vanna Jek",
    gradient: "linear-gradient(160deg, #0c4a6e, #2563eb 55%, #4c1d95)",
    youtubeEmbed: ""
  },
  {
    id: "feed-3",
    tag: "SLOT IKLAN",
    title: "Promosi Usaha & UMKM Lokal",
    desc: "Titip promosi produk atau usaha Anda untuk tampil di etalase & siaran Desk aWW STUDIO LIVE.",
    cta: "Pasang Iklan",
    waText: "Halo Zeevanna, saya mau titip promosi di Desk aWW STUDIO LIVE",
    gradient: "linear-gradient(160deg, #581c87, #be185d 55%, #1e1b4b)",
    youtubeEmbed: ""
  }
];

export default function RuangSantaiLive({ compact = false }) {
  const [likes, setLikes] = useState({});
  const [brand, setBrand] = useState("");
  const [produk, setProduk] = useState("");
  const [note, setNote] = useState("");

  const toggleLike = (id) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const kirimJualan = (e) => {
    e.preventDefault();
    if (!brand.trim() && !produk.trim()) {
      setNote("Isi nama usaha/brand atau produk terlebih dahulu.");
      return;
    }
    const pesan = `Halo Zeevanna Digital & Service, saya mau titip jualan/promosi di Desk aWW STUDIO LIVE. Brand: ${brand.trim() || "-"} | Produk/Promo: ${produk.trim() || "-"}`;
    setNote("Draft promosi siap dikirim ke WhatsApp.");
    if (typeof window !== "undefined") {
      window.open(`https://wa.me/?text=${encodeURIComponent(pesan)}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="desk-aww-studio-live"
      style={{
        background: "linear-gradient(145deg, #1b040c, #3f0c1d 55%, #1f0538)",
        border: "1.5px solid rgba(255,182,213,0.4)",
        borderRadius: "20px",
        padding: compact ? "14px" : "18px",
        color: "#FFFFFF",
        boxShadow: "0 14px 36px rgba(42,6,19,0.45)",
        textAlign: "left"
      }}
    >
      <style>{`
        #desk-aww-studio-live * { box-sizing: border-box; }
        #desk-aww-studio-live .aww-feed {
          height: 360px;
          overflow-y: auto;
          scroll-snap-type: y mandatory;
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.2);
          background: #120309;
        }
        #desk-aww-studio-live .aww-slide {
          height: 360px;
          scroll-snap-align: start;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 16px;
          background-color: transparent;
        }
        #desk-aww-studio-live .aww-transparent {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        #desk-aww-studio-live .aww-like-btn {
          background: rgba(0,0,0,0.45) !important;
          color: #FFFFFF !important;
          border: 1px solid rgba(255,255,255,0.35) !important;
        }
      `}</style>

      <div className="aww-transparent" style={{ marginBottom: "10px" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.16)", borderRadius: "999px", padding: "3px 10px", fontSize: "10px", fontWeight: 800, color: "#FFE4EF" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#ff2e88", boxShadow: "0 0 8px #ff2e88" }} />
          FEED VIDEO • SCROLL KE BAWAH
        </span>
        <h3 className="aww-transparent" style={{ margin: "6px 0 0", fontSize: "18px", fontWeight: 900, color: "#FFFFFF" }}>
          Desk aWW STUDIO LIVE
        </h3>
      </div>

      {/* Vertical Scroll-Snap Feed */}
      <div className="aww-feed">
        {FEED_ITEMS.map((item, i) => {
          const isLiked = !!likes[item.id];
          return (
            <div
              key={item.id}
              className="aww-slide"
              style={{ background: item.gradient }}
            >
              {item.youtubeEmbed ? (
                <iframe
                  title={item.title}
                  src={`https://www.youtube.com/embed/${item.youtubeEmbed}?rel=0`}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : null}

              <div className="aww-transparent" style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "10px" }}>
                <div className="aww-transparent" style={{ flex: 1 }}>
                  <span style={{ display: "inline-block", fontSize: "10px", fontWeight: 800, background: "rgba(255,255,255,0.22)", color: "#FFFFFF", padding: "3px 9px", borderRadius: "999px", marginBottom: "6px" }}>
                    {item.tag} • {i + 1}/{FEED_ITEMS.length}
                  </span>
                  <div className="aww-transparent" style={{ fontSize: "17px", fontWeight: 900, color: "#FFFFFF", marginBottom: "4px" }}>
                    {item.title}
                  </div>
                  <div className="aww-transparent" style={{ fontSize: "12px", color: "#FCE7F3", lineHeight: 1.4, marginBottom: "10px" }}>
                    {item.desc}
                  </div>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(item.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "inline-block", background: "linear-gradient(90deg, #ff4d94, #a855f7)", color: "#FFFFFF", textDecoration: "none", fontWeight: 800, fontSize: "12px", padding: "8px 14px", borderRadius: "10px" }}
                  >
                    {item.cta} →
                  </a>
                </div>

                <button
                  type="button"
                  className="aww-like-btn"
                  onClick={() => toggleLike(item.id)}
                  style={{ cursor: "pointer", borderRadius: "12px", padding: "8px 10px", fontSize: "12px", fontWeight: 800, minWidth: "54px" }}
                >
                  {isLiked ? "❤️ 1" : "🤍"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <form
        onSubmit={kirimJualan}
        style={{
          marginTop: "12px",
          background: "#FAF7F5",
          color: "#5E1326",
          borderRadius: "14px",
          padding: "12px",
          display: "grid",
          gap: "8px"
        }}
      >
        <div style={{ fontSize: "12px", fontWeight: 800, color: "#5E1326" }}>Titip Jualan / Promosi di Studio Live</div>
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Nama toko / usaha / brand"
          style={{ padding: "8px 10px", borderRadius: "8px", border: "1px solid #e5b8c7", background: "#FFFFFF", color: "#5E1326", fontSize: "12px" }}
        />
        <input
          type="text"
          value={produk}
          onChange={(e) => setProduk(e.target.value)}
          placeholder="Produk atau promo yang ingin dijual"
          style={{ padding: "8px 10px", borderRadius: "8px", border: "1px solid #e5b8c7", background: "#FFFFFF", color: "#5E1326", fontSize: "12px" }}
        />
        <button
          type="submit"
          style={{ cursor: "pointer", background: "linear-gradient(90deg, #7A1C33, #db2777, #7e22ce)", color: "#FFFFFF", border: 0, borderRadius: "9px", padding: "9px 12px", fontSize: "12px", fontWeight: 800 }}
        >
          Kirim Draft Jualan via WA
        </button>
        {note && <div style={{ fontSize: "11px", fontWeight: 700, color: "#7e22ce" }}>{note}</div>}
      </form>
    </section>
  );
}
