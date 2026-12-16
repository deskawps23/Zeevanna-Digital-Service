import React, { useState } from "react";
import {
  buildCampaignPackage,
  ZEEVANNA_PROMO_CONTEXT,
} from "../services/zeevannaAiStudio";

export default function AdminAiStudio() {
  const [serviceKey, setServiceKey] = useState("zeeTrika");
  const [campaignGoal, setCampaignGoal] = useState("Peluncuran Layanan");
  const [channel, setChannel] = useState("WhatsApp Warga");
  const [copiedKey, setCopiedKey] = useState("");

  const paket = buildCampaignPackage({ serviceKey, campaignGoal, channel });

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 1800);
    } catch {
      setCopiedKey("gagal");
    }
  };

  return (
    <section
      style={{
        background: ZEEVANNA_PROMO_CONTEXT.palette.surface,
        border: `1px solid ${ZEEVANNA_PROMO_CONTEXT.palette.primary}`,
        borderRadius: "12px",
        padding: "12x",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      <div>
        <strong
          style={{
            color: ZEEVANNA_PROMO_CONTEXT.palette.primary,
            fontSize: "14px",
          }}
        >
          Admin AI Studio — {ZEEVANNA_PROMO_CONTEXT.brandName}
        </strong>
        <div style={{ fontSize: "12px", color: "#444" }}>
          Zee Trika ({ZEEVANNA_PROMO_CONTEXT.pilotZone1Label}) &amp; Vanna Jek (
          {ZEEVANNA_PROMO_CONTEXT.vannaJekCoverage})
        </div>
      </div>

      <div style={{ display: "grid", gap: "8px" }}>
        <label style={{ fontSize: "12px", fontWeight: 600 }}>
          Layanan
          <select
            value={serviceKey}
            onChange={(e) => setServiceKey(e.target.value)}
            style={{
              width: "100%",
              padding: "6px 8px",
              borderRadius: "8px",
              marginTop: "4px",
            }}
          >
            <option value="zeeTrika">Zee Trika — Pilot Zona 1</option>
            <option value="vannaJek">Vanna Jek — Kabupaten Pandeglang</option>
            <option value="previewServices">
              Pratinjau Cleaning Service &amp; Laundry
            </option>
          </select>
        </label>

        <label style={{ fontSize: "12px", fontWeight: 600 }}>
          Fokus Kampanye
          <select
            value={campaignGoal}
            onChange={(e) => setCampaignGoal(e.target.value)}
            style={{
              width: "100%",
              padding: "6px 8px",
              borderRadius: "8px",
              marginTop: "4px",
            }}
          >
            <option value="Peluncuran Layanan">Peluncuran Layanan</option>
            <option value="Promo Harian Warga">Promo Harian Warga</option>
            <option value="Aktivasi Driver & Layanan">
              Aktivasi Driver &amp; Layanan
            </option>
          </select>
        </label>

        <label style={{ fontSize: "12px", fontWeight: 600 }}>
          Kanal Distribusi
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            style={{
              width: "100%",
              padding: "6px 8px",
              borderRadius: "8px",
              marginTop: "4px",
            }}
          >
            <option value="WhatsApp Warga">WhatsApp Warga</option>
            <option value="Status & Grup Lokal">Status &amp; Grup Lokal</option>
            <option value="Poster / Banner 3D">Poster / Banner 3D</option>
          </select>
        </label>
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: "8px",
          padding: "8px",
          border: "1px solid #ddd",
        }}
      >
        <div style={{ fontSize: "12px", fontWeight: 700, marginBottom: "4px" }}>
          Draf Caption / Teks Promosi
        </div>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            fontSize: "12px",
            margin: 0,
            fontFamily: "inherit",
          }}
        >
          {paket.caption}
        </pre>
        <button
          type="button"
          onClick={() => handleCopy(paket.caption, "caption")}
          style={{
            marginTop: "6px",
            padding: "6px 10px",
            borderRadius: "8px",
            border: "none",
            background: ZEEVANNA_PROMO_CONTEXT.palette.primary,
            color: "#fff",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {copiedKey === "caption" ? "Caption Tersalin" : "Salin Caption"}
        </button>
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: "8px",
          padding: "8px",
          border: "1px solid #ddd",
        }}
      >
        <div style={{ fontSize: "12px", fontWeight: 700, marginBottom: "4px" }}>
          Prompt Visual 3D Siap Pakai
        </div>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            fontSize: "12px",
            margin: 0,
            fontFamily: "inherit",
          }}
        >
          {paket.prompt3d}
        </pre>
        <button
          type="button"
          onClick={() => handleCopy(paket.prompt3d, "prompt3d")}
          style={{
            marginTop: "6px",
            padding: "6px 10px",
            borderRadius: "8px",
            border: `1px solid ${ZEEVANNA_PROMO_CONTEXT.palette.primary}`,
            background: ZEEVANNA_PROMO_CONTEXT.palette.accentSoft,
            color: ZEEVANNA_PROMO_CONTEXT.palette.primary,
            fontSize: "12px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {copiedKey === "prompt3d" ? "Prompt 3D Tersalin" : "Salin Prompt 3D"}
        </button>
      </div>
    </section>
  );
}
