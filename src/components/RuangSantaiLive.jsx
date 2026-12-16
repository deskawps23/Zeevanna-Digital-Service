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
          "radial-gradient(circle at 12% 15%, rgba(255,46,136,0.45), transparent 45%), radial-gradient(circle at 88% 20%, rgba(56,189,248,0.35), transparent 45%), linear-gradient(145deg, #2a0613, #5e1326 48%, #2e0652)",
        border: "1.5px solid rgba(255,182,213,0.45)",
        borderRadius: "20px",
        padding: compact ? "16px" : "20px",
        color: "#FFFFFF",
        boxShadow: "0 14px 36px rgba(42,6,19,0.5)",
        textAlign: "left"
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", marginBottom: "12px", background: "transparent" }}>
        <div style={{ flex: "1 1 200px", background: "transparent" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.16)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: "999px", padding: "3px 10px", fontSize: "10px", fontWeight: 800, color: "#FFE4EF" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#ff2e88", boxShadow: "0 0 8px #ff2e88" }} />
            LIVE STUDIO • ON AIR
          </span>
          <h3 style={{ margin: "6px 0 0", fontSize: "19px", fontWeight: 900, color: "#FFFFFF", background: "transparent", lineHeight: 1.2 }}>
            Desk aWW STUDIO LIVE
          </h3>
          <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#F9E6ED", lineHeight: 1.5, background: "transparent" }}>
            <strong style={{ color: "#FFE4EF" }}>aWW...!! Ada yang seru di depan meja!</strong> Mampir sebentar yuk—cerita hangat, promo pilihan, sampai etalase jualan lokal.
          </p>
        </div>

        <div style={{ display: "flex", gap: "6px", background: "transparent" }}>
          <button
            type="button"
            onClick={() => setIdx((p) => (p - 1 + ITEMS.length) % ITEMS.length)}
            style={{ cursor: "pointer", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.45)", background: "rgba(255,255,255,0.18)", color: "#FFFFFF", padding: "6px 12px", fontSize: "12px", fontWeight: 800 }}
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => setIdx((p) => (p + 1) % ITEMS.length)}
            style={{ cursor: "pointer", borderRadius: "10px", border: 0, background: "linear-gradient(90deg, #ff4d94, #a855f7)", color: "#FFFFFF", padding: "6px 12px", fontSize: "12px", fontWeight: 800 }}
          >
            Next
          </button>
        </div>
      </div>

      {/* Frame Layar Studio Live */}
      <div
        style={{
          position: "relative",
          background: "linear-gradient(160deg, #16050c, #2d0b1a 60%, #1d0933)",
          border: "1px solid rgba(255,182,213,0.35)",
          borderRadius: "16px",
          padding: "16px 14px",
          marginBottom: "12px",
          textAlign: "center"
        }}
      >
        <div style={{ display: "inline-block", fontSize: "10px", fontWeight: 800, background: active.tagBg, color: "#FFFFFF", padding: "3px 10px", borderRadius: "999px", marginBottom: "8px" }}>
          {active.tag}
        </div>
        <div style={{ fontSize: "16px", fontWeight: 800, marginBottom: "4px", color: "#FFFFFF", background: "transparent" }}>{active.title}</div>
        <div style={{ fontSize: "12px", color: "#FCE7F3", lineHeight: 1.45, marginBottom: "12px", background: "transparent" }}>{active.desc}</div>
        <a
          href={active.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-block", background: active.ctaBg, color: "#FFFFFF", textDecoration: "none", fontWeight: 800, fontSize: "12px", padding: "9px 16px", borderRadius: "10px" }}
        >
          {active.cta} →
        </a>
      </div>

      <form
        onSubmit={kirimJualan}
        style={{
          background: "#FAF7F5",
          color: "#5E1326",
          borderRadius: "16px",
          padding: "13px",
          display: "grid",
          gap: "8px"
        }}
      >
        <div style={{ fontSize: "12.5px", fontWeight: 800, color: "#5E1326", background: "transparent" }}>Titip Jualan / Promosi Konten Model TikTok</div>
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Nama toko / usaha / brand"
          style={{ padding: "9px 10px", borderRadius: "9px", border: "1px solid #e5b8c7", background: "#FFFFFF", color: "#5E1326", fontSize: "12px" }}
        />
        <input
          type="text"
          value={produk}
          onChange={(e) => setProduk(e.target.value)}
          placeholder="Produk atau promo yang ingin dijual"
          style={{ padding: "9px 10px", borderRadius: "9px", border: "1px solid #e5b8c7", background: "#FFFFFF", color: "#5E1326", fontSize: "12px" }}
        />
        <button
          type="submit"
          style={{ cursor: "pointer", background: "linear-gradient(90deg, #7A1C33, #db2777, #7e22ce)", color: "#FFFFFF", border: 0, borderRadius: "10px", padding: "10px 14px", fontSize: "12.5px", fontWeight: 800 }}
        >
          Kirim Draft Jualan via WA
        </button>
        {note && <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#7e22ce" }}>{note}</div>}
      </form>
    </section>
  );
}
