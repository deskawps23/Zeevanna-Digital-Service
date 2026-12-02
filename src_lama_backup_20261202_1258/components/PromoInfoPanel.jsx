import React, { useState } from "react";

const ITEMS = [
  {
    id: "poster",
    label: "Poster",
    title: "Layanan Aktif Zona 1 Pandeglang",
    src: "/promo/poster-zona1.svg",
  },
  {
    id: "brosur",
    label: "Brosur",
    title: "Zeevanna Jek • Tarif Jarak & Settlement Harian",
    src: "/promo/brosur-zeevanna-jek.svg",
  },
  {
    id: "pamflet",
    label: "Pamflet",
    title: "Jasa Setrika & Pratinjau Layanan",
    src: "/promo/pamflet-layanan.svg",
  },
];

export default function PromoInfoPanel() {
  const [selectedId, setSelectedId] = useState("poster");
  const [broken, setBroken] = useState(false);
  const current = ITEMS.find((item) => item.id === selectedId) || ITEMS[0];

  const handleSelect = (id) => {
    setSelectedId(id);
    setBroken(false);
  };

  return (
    <section
      id="zeevanna-single-media-room"
      aria-label="Ruangan Khusus Brosur, Pamflet dan Poster"
      style={{
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: "#FAF6F5",
        border: "1px solid #D9CFD4",
        borderRadius: "16px",
        padding: "14px",
        margin: "14px 0",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          marginBottom: "10px",
        }}
      >
        <strong style={{ fontSize: "14px", color: "#5E162B" }}>
          Media Info • {current.label}
        </strong>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {ITEMS.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                style={{
                  border: active ? "1px solid #6E1D34" : "1px solid #CFC3C9",
                  backgroundColor: active ? "#6E1D34" : "#FFFFFF",
                  color: active ? "#FAF6F5" : "#4B2B6B",
                  borderRadius: "999px",
                  padding: "4px 12px",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <figure
        style={{
          margin: 0,
          backgroundColor: "#FFFFFF",
          border: "1px solid #DFD6DA",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        {!broken ? (
          <img
            src={current.src}
            alt={current.title}
            onError={() => setBroken(true)}
            style={{
              width: "100%",
              maxHeight: "340px",
              objectFit: "contain",
              display: "block",
              backgroundColor: "#F3EBF7",
            }}
          />
        ) : (
          <div
            style={{
              padding: "28px 16px",
              textAlign: "center",
              backgroundColor: "#F3EBF7",
              color: "#4B2B6B",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            {current.title}
          </div>
        )}
        <figcaption
          style={{
            padding: "8px 12px",
            fontSize: "12.5px",
            fontWeight: 700,
            color: "#262124",
          }}
        >
          {current.title}
        </figcaption>
      </figure>
    </section>
  );
}
