import { useState } from "react";

export default function RuangSantaiView({ onAddNotif }) {
  const [suasana, setSuasana] = useState("Tenang Pandeglang");
  const [playing, setPlaying] = useState(false);

  return (
    <section
      style={{
        background: "#ffffff",
        border: "1px solid #e5dce0",
        borderRadius: 16,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <h2 style={{ margin: 0, color: "#4a1026", fontSize: 18 }}>Ruang Santai</h2>
      <p style={{ margin: 0, fontSize: 13, color: "#686066" }}>
        Atur suasana audio dan kenyamanan sambil menunggu layanan.
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {["Tenang Pandeglang", "Pagi Produktif", "Malam Rileks"].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setSuasana(mode)}
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              border: suasana === mode ? "1px solid #6b1636" : "1px solid #d9cbd1",
              background: suasana === mode ? "#f6e3eb" : "#faf7f8",
              color: "#4a1026",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {mode}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          const next = !playing;
          setPlaying(next);
          onAddNotif?.({
            id: `notif-audio-${Date.now()}`,
            room: "notif",
            title: next ? "Audio Ruang Santai aktif" : "Audio dijeda",
            detail: `Suasana: ${suasana}`,
            status: "active",
          });
        }}
        style={{
          background: "#6b1636",
          color: "#ffffff",
          border: "none",
          borderRadius: 10,
          padding: "10px 14px",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {playing ? "Jeda Audio" : "Putar Suasana"}
      </button>
    </section>
  );
}
