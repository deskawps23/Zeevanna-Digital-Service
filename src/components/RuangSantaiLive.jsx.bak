import React, { useState } from "react";
import "../zv-metaverse.css";
import RuangSantaiPlayer from "./RuangSantaiPlayer";
import DeskAwwStudioLive from "./DeskAwwStudioLive";
import "../zv-theme.css";

const G = "#D4AF37", C = "#F6E7CB";

export default function RuangSantaiLive({ compact = false }) {
  const [tab, setTab] = useState("santai");

  return (
    <section className="zv-app zv-metaverse" style={{ maxWidth: 460, margin: "12px auto", padding: 16, borderRadius: 26, background: "linear-gradient(180deg,#3B0D24 0%,#1A0611 60%,#0D0308 100%)", color: C, border: "1px solid rgba(212,175,55,0.45)", fontFamily: "system-ui,sans-serif", boxShadow: "0 24px 60px rgba(20,4,11,0.45), inset 0 1px 0 rgba(255,255,255,0.06)" }}>
      <div style={{ background: "transparent", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div className="zv-head"><small>ZEEVANNA • RUANG SANTAI</small><div style={{ fontSize: 17, fontWeight: 800, color: "#F6E7CB" }}>Santai & Live</div></div>
        <span className="zv-badge-live" style={{ padding: "5px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800 }}>● LIVE</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <button className={"zv-tab" + (tab === "santai" ? " active" : "")} onClick={() => setTab("santai")}>Santai</button>
        <button className={"zv-tab" + (tab === "studio" ? " active" : "")} onClick={() => setTab("studio")}>Desk aWW</button>
        <button className={"zv-tab" + (tab === "trika" ? " active" : "")} onClick={() => setTab("trika")}>Zee Trika</button>
      </div>

      {tab === "santai" && <RuangSantaiPlayer />}

      {tab === "studio" && <DeskAwwStudioLive />}

      {tab === "trika" && (
        <div style={{ padding: 14, borderRadius: 18, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(212,175,55,0.28)" }}>
          <div style={{ fontSize: 10.5, letterSpacing: 1.5, color: G, fontWeight: 800 }}>HOT LIVE • ZONA 1 PANDEGLANG</div>
          <h3 style={{ margin: "6px 0", color: C, fontSize: 18, fontWeight: 800 }}>Setrika Rapi & Wangi</h3>
          <p style={{ fontSize: 12.5, color: C, opacity: 0.82, margin: "0 0 10px" }}>Reguler Rp 6.000/kg • Express Rp 9.000/kg • Wangi premium +Rp 2.000/kg</p>
          <button className="zv-btn" style={{ width: "100%" }} onClick={() => window.dispatchEvent(new CustomEvent("zeevanna:select-service", { detail: "Zee Trika" }))}>Pesan Setrika</button>
        </div>
      )}
    </section>
  );
}
