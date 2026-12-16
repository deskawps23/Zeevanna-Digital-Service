import React, { useMemo, useState } from "react";

const ITEMS = [
  {
    id: "v1",
    tag: "HOT LIVE",
    tagBg: "linear-gradient(90deg, #ff2e88, #ff6b6b)",
    title: "Setrika Rapi & Wangi Zona 1",
    desc: "Layanan setrika rumahan Pilot Zona 1 Pandeglang — cepat, rapi, & wangi.",
    cta: "Pesan Layanan",
    ctaBg: "linear-gradient(90deg, #ff4d94, #ff85a2)",
    link: "https://wa.me/?text=Halo%20Zeevanna%2C%20saya%20mau%20pesan%20layanan%20setrika%20Zona%201"
  },
  {
    id: "v2",
    tag: "PROMO JALAN",
    tagBg: "linear-gradient(90deg, #00d2ff, #7c3aed)",
    title: "Antar Jemput Cepat Vanna Jek",
    desc: "Tarif per jarak, jemput maks. 2 km, tujuan bebas & settlement harian.",
    cta: "Order Jek",
    ctaBg: "linear-gradient(90deg, #38bdf8, #818cf8)",
    link: "https://wa.me/?text=Halo%20Zeevanna%2C%20saya%20mau%20order%20Vanna%20Jek"
  },
  {
    id: "v3",
    tag: "SLOT IKLAN",
    tagBg: "linear-gradient(90deg, #a855f7, #ec4899)",
    title: "Jualan & Promosi Konten TikTok",
    desc: "Titip promosi produk/UMKM Anda dalam konten video pendek & live Desk aWW STUDIO LIVE.",
    cta: "Pasang Iklan",
    ctaBg: "linear-gradient(90deg, #c084fc, #f472b6)",
    link: "https://wa.me/?text=Halo%20Zeevanna%2C%20saya%20mau%20titip%20iklan%20di%20Desk%20aWW%20STUDIO%20LIVE"
  }
];

export default function RuangSantaiLive({ compact = false }) {
  const [idx, setIdx] = useState(0);
  const [brand, setBrand] = useState("");
  const [produk, setProduk] = useState("");
  const [note, setNote] = useState("");

  const active = useMemo(() => ITEMS[idx] || ITEMS[0], [idx]);

  const kirimJualan = (e) => {
    e.preventDefault();
    if (!brand.trim() && !produk.trim()) {
      setNote("Isi nama usaha/brand atau produk jualan terlebih dahulu.");
      return;
    }
    const pesan = `Halo Zeevanna Digital & Service, saya mau jualan/promosi di Desk aWW STUDIO LIVE model TikTok. Brand: ${brand.trim() || "-"} | Produk/Promo: ${produk.trim() || "-"}`;
    setNote("Draft promosi/jualan siap dikirim ke WhatsApp.");
    if (typeof window !== "undefined") {
      window.open(`https://wa.me/?text=${encodeURIComponent(pesan)}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 12% 15%, rgba(255,46,136,0.45), transparent 42%), radial-gradient(circle at 88% 20%, rgba(56,189,248,0.35), transparent 45%), radial-gradient(circle at 50% 95%, rgba(168,85,247,0.42), transparent 50%), linear-gradient(145deg, #3b0818, #5e1326 45%, #3b0764)",
        border: "1.5px solid rgba(255,182,213,0.45)",
        borderRadius: "20px",
        padding: compact ? "16px" : "20px",
        color: "#FAF7F5",
        boxShadow: "0 14px 36px rgba(94,19,38,0.45), inset 0 1px 0 rgba(255,255,255,0.22)",
        backdropFilter: "blur(14px)"
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", marginBottom: "12px" }}>
        <div style={{ flex: "1 1 220px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "999px", padding: "3px 10px", fontSize: "10.5px", fontWeight: 800, letterSpacing: "0.04em", color: "#ffe4ef" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#ff2e88", boxShadow: "0 0 10px #ff2e88" }} />
            LIVE STUDIO • JUALAN & KONTEN
          </div>
          <h3 style={{ margin: "6px 0 0", fontSize: compact ? "18px" : "21px", fontWeight: 900, background: "linear-gradient(90deg, #ffffff, #fbcfe8, #c4b5fd, #7dd3fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Desk aWW STUDIO LIVE
          </h3>
          <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#F6E8EC", lineHeight: 1.5, maxWidth: "480px" }}>
            <strong>aWW...!! Ada yang seru di depan meja!</strong> Mampir sebentar yuk—dari balik meja sederhana ini, kita berbagi cerita hangat, promo pilihan, sampai etalase jualan lokal yang bikin harimu lebih praktis dan nyaman.
          </p>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            type="button"
            onClick={() => setIdx((p) => (p - 1 + ITEMS.length) % ITEMS.length)}
            style={{ cursor: "pointer", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.14)", color: "#FAF7F5", padding: "6px 12px", fontSize: "12px", fontWeight: 800 }}
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => setIdx((p) => (p + 1) % ITEMS.length)}
            style={{ cursor: "pointer", borderRadius: "10px", border: 0, background: "linear-gradient(90deg, #ff4d94, #a855f7)", color: "#FAF7F5", padding: "6px 12px", fontSize: "12px", fontWeight: 800, boxShadow: "0 4px 12px rgba(255,77,148,0.4)" }}
          >
            Next
          </button>
        </div>
      </div>

      <div
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,182,213,0.1))",
          border: "1px solid rgba(255,228,239,0.35)",
          borderRadius: "16px",
          padding: "13px",
          marginBottom: "12px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.18)"
        }}
      >
        <span style={{ display: "inline-block", fontSize: "10.5px", fontWeight: 800, background: active.tagBg, color: "#fff", padding: "3px 10px", borderRadius: "999px", marginBottom: "7px", boxShadow: "0 2px 10px rgba(0,0,0,0.22)" }}>
          {active.tag}
        </span>
        <div style={{ fontSize: "15.5px", fontWeight: 800, marginBottom: "4px", color: "#fff" }}>{active.title}</div>
        <div style={{ fontSize: "12px", color: "#fce7f3", lineHeight: 1.45, marginBottom: "10px" }}>{active.desc}</div>
        <a
          href={active.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-block", background: active.ctaBg, color: "#fff", textDecoration: "none", fontWeight: 800, fontSize: "12px", padding: "8px 14px", borderRadius: "10px", boxShadow: "0 4px 14px rgba(0,0,0,0.25)" }}
        >
          {active.cta} →
        </a>
      </div>

      <form
        onSubmit={kirimJualan}
        style={{
          background: "linear-gradient(180deg, rgba(250,247,245,0.97), rgba(252,231,243,0.95))",
          color: "#5E1326",
          borderRadius: "16px",
          padding: "13px",
          display: "grid",
          gap: "8px",
          border: "1px solid rgba(255,255,255,0.65)"
        }}
      >
        <div style={{ fontSize: "12.5px", fontWeight: 800, color: "#5E1326" }}>Titip Jualan / Promosi Konten Model TikTok</div>
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Nama toko / usaha / brand"
          style={{ padding: "8px 10px", borderRadius: "9px", border: "1px solid #f5b8d0", background: "#fff", color: "#5E1326", fontSize: "12px" }}
        />
        <input
          type="text"
          value={produk}
          onChange={(e) => setProduk(e.target.value)}
          placeholder="Produk atau promo yang ingin dijual"
          style={{ padding: "8px 10px", borderRadius: "9px", border: "1px solid #f5b8d0", background: "#fff", color: "#5E1326", fontSize: "12px" }}
        />
        <button
          type="submit"
          style={{ cursor: "pointer", justifySelf: "start", background: "linear-gradient(90deg, #7A1C33, #db2777, #7e22ce)", color: "#FAF7F5", border: 0, borderRadius: "9px", padding: "8px 14px", fontSize: "12px", fontWeight: 800, boxShadow: "0 4px 12px rgba(219,39,119,0.3)" }}
        >
          Kirim Draft Jualan via WA
        </button>
        {note && <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#7e22ce" }}>{note}</div>}
      </form>
    </section>
  );
}
