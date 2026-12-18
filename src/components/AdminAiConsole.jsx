import React, { useState } from "react";
import { callGeminiAi } from "../services/geminiAi";

const MODES = [
  { id: "kasir", label: "AI Kasir" },
  { id: "admin", label: "AI Admin" },
  { id: "marketing", label: "AI Marketing" },
  { id: "audit", label: "AI Auditor" },
];

const QUICK = {
  kasir: ["Rekap kasir hari ini", "Cek selisih bayar"],
  admin: ["Cek antrean & mitra", "Cek layanan belum aktif"],
  marketing: ["Caption TikTok + hook 3s", "Naskah live Desk aWW"],
  audit: ["Cek tombol/UI rusak", "Audit error & sinkron"],
};

const SYSTEM = {
  kasir:
    "Anda AI Kasir & Keuangan Zeevanna Digital & Service. Rekap pesanan, pembayaran, pengeluaran, dan laporan tutup kasir harian secara singkat dalam bahasa Indonesia.",
  admin:
    "Anda AI Admin Operasional Zeevanna Digital & Service (Zee Trika, Vanna Laundry, Vanna Jek, Zee Clean, Desk aWW Studio Live). Pantau antrean, mitra, SLA, stok, dan beri instruksi praktis.",
  marketing:
    "Anda AI Marketing & Live Studio untuk Desk aWW Studio Live & Zeevanna. Buat caption TikTok/IG/FB/X, hook 3 detik, ide konten, dan naskah live selling untuk pasar Pandeglang.",
  audit:
    "Anda AI Auditor Web App Zeevanna. Analisa error, tombol/UI tidak tampil, sinkron gagal, dan beri prioritas perbaikan P1/P2/P3.",
};

export default function AdminAiConsole() {
  const [mode, setMode] = useState("audit");
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function tanya(teks) {
    const q = (teks || prompt || "").trim();
    if (!q || loading) return;
    setLoading(true);
    setErr("");
    setReply("");
    try {
      const fullPrompt = `${SYSTEM[mode] || SYSTEM.admin}\n\nPermintaan Owner:\n${q}`;
      const answerText = await callGeminiAi(fullPrompt, []);
      setReply(answerText?.reply || "Tidak ada jawaban.");
    } catch (e) {
      setErr(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  const chip = (active) => ({
    padding: "8px 12px",
    borderRadius: 999,
    fontSize: 11.5,
    fontWeight: 800,
    cursor: "pointer",
    border: active ? "1px solid #D4AF37" : "1px solid #EADFE3",
    background: active ? "linear-gradient(135deg,#6D1730,#E85D8A)" : "#FAF7F2",
    color: active ? "#fff" : "#6D1730",
  });

  return (
    <section
      className="zv-app"
      style={{
        background: "#fff",
        borderRadius: 18,
        padding: 16,
        boxShadow: "0 10px 28px rgba(109,23,48,0.10)",
        border: "1px solid #eadfe3",
        marginBottom: 14,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 10,
        }}
      >
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: 1.5, fontWeight: 800, color: "#6D1730" }}>
            ASISTEN AI ADMIN
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#2A1A1F" }}>
            Tanya AI Zeevanna
          </div>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 800,
            padding: "4px 10px",
            borderRadius: 999,
            background: "#F8DCE4",
            color: "#6D1730",
          }}
        >
          Khusus Super Admin
        </span>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {MODES.map((m) => (
          <button key={m.id} onClick={() => setMode(m.id)} style={chip(mode === m.id)}>
            {m.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {(QUICK[mode] || []).map((q) => (
          <button
            key={q}
            onClick={() => {
              setPrompt(q);
              tanya(q);
            }}
            style={{
              padding: "6px 10px",
              borderRadius: 999,
              fontSize: 11,
              cursor: "pointer",
              border: "1px solid #eadfe3",
              background: "#FAF7F2",
              color: "#6D1730",
              fontWeight: 700,
            }}
          >
            {q}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ketik pertanyaan untuk AI..."
          style={{
            flex: 1,
            minWidth: 0,
            padding: "10px 12px",
            borderRadius: 999,
            border: "1px solid #eadfe3",
            fontSize: 12.5,
            outline: "none",
            color: "#2A1A1F",
            background: "#fff",
          }}
        />
        <button
          onClick={() => tanya()}
          disabled={loading}
          style={{
            padding: "0 16px",
            borderRadius: 999,
            border: "none",
            fontWeight: 800,
            fontSize: 12.5,
            cursor: loading ? "default" : "pointer",
            background: "linear-gradient(135deg,#6D1730,#8B1E4B)",
            color: "#fff",
          }}
        >
          {loading ? "..." : "Tanya"}
        </button>
      </div>

      {err && (
        <div
          style={{
            padding: 10,
            borderRadius: 12,
            background: "#FDECEC",
            color: "#B42318",
            fontSize: 12,
            marginBottom: 8,
          }}
        >
          Error: {err}
        </div>
      )}

      {reply && (
        <div
          style={{
            padding: 12,
            borderRadius: 14,
            background: "#FAF7F2",
            border: "1px solid #eadfe3",
            color: "#2A1A1F",
            fontSize: 12.5,
            whiteSpace: "pre-wrap",
            lineHeight: 1.55,
          }}
        >
          {reply}
        </div>
      )}
    </section>
  );
}
