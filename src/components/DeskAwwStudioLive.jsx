import React, { useEffect, useState } from "react";
import "../zv-metaverse.css";
import { supabase, isSupabaseConfigured } from "../supabaseClient";
import "../zv-theme.css";

const FALLBACK = [
  { id: "f1", name: "Parfum aWW Signature", price: 89000, compare_price: 129000, stock: 18, is_pinned: true },
  { id: "f2", name: "Bundling Laundry + Pewangi", price: 45000, compare_price: 65000, stock: 25 },
  { id: "f3", name: "Hijab Voal Premium", price: 75000, compare_price: 99000, stock: 12 }
];

export default function DeskAwwStudioLive() {
  const [products, setProducts] = useState(FALLBACK);
  const [pinnedId, setPinnedId] = useState(null);
  const [chats, setChats] = useState([]);
  const [text, setText] = useState("");
  const [likes, setLikes] = useState(128);
  const [liked, setLiked] = useState(false);
  const [liveUrl, setLiveUrl] = useState("");

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let alive = true;
    supabase.from("live_products").select("*").eq("studio", "desk_aww").order("id")
      .then(({ data }) => {
        if (alive && data && data.length) {
          setProducts(data);
          const p = data.find((x) => x.is_pinned) || data[0];
          setPinnedId(p.id);
        }
      });
    supabase.from("live_chat").select("*").eq("studio", "desk_aww").order("id", { ascending: false }).limit(10)
      .then(({ data }) => { if (alive && data) setChats(data.reverse()); });

    const ch = supabase.channel("desk_aww_live")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "live_chat" }, (payload) => {
        if (payload.new && payload.new.studio === "desk_aww") setChats((p) => [...p, payload.new].slice(-10));
      }).subscribe();
    return () => { alive = false; supabase.removeChannel(ch); };
  }, []);

  const pinned = products.find((p) => p.id === pinnedId) || products[0] || FALLBACK[0];

  async function sendChat(e) {
    e.preventDefault();
    const m = text.trim(); if (!m) return; setText("");
    if (isSupabaseConfigured && supabase) await supabase.from("live_chat").insert({ studio: "desk_aww", user_name: "Tamu", message: m });
    else setChats((p) => [...p, { id: Date.now(), user_name: "Tamu", message: m }]);
  }

  function buy() {
    window.dispatchEvent(new CustomEvent("zeevanna:open-vannapay", { detail: pinned }));
    alert("Membuka Vanna Pay untuk: " + pinned.name);
  }

  const embedUrl = liveUrl.includes("youtube.com/watch?v=")
    ? "https://www.youtube.com/embed/" + liveUrl.split("watch?v=")[1].split("&")[0]
    : liveUrl;

  return (
    <div className="zv-app" style={{ display: "flex", gap: 12 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ height: 150, borderRadius: 16, overflow: "hidden", background: "linear-gradient(135deg,#5B1638,#2A0818)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12, border: "1px solid rgba(212,175,55,0.25)" }}>
          {embedUrl ? (
            <iframe src={embedUrl} title="Live Desk aWW" style={{ width: "100%", height: "100%", border: "none" }} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Georgia,serif", fontSize: 32, color: "#F2B544", letterSpacing: 3 }}>aWW</div>
              <div style={{ fontSize: 11, color: "rgba(246,231,203,0.8)", marginTop: 4 }}>Slot video live (isi link YouTube Live)</div>
            </div>
          )}
        </div>

        <div className="zv-card zv-glass zv-tilt" style={{ padding: 14, marginBottom: 12 }}>
          <div style={{ fontSize: 10.5, letterSpacing: 1.4, color: "#6D1730", fontWeight: 800 }}>PRODUK PINNED • LIVE</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#2A1A1F", marginTop: 4 }}>{pinned.name}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, margin: "6px 0 10px", flexWrap: "wrap" }}>
            <b style={{ color: "#6D1730", fontSize: 17 }}>Rp {Number(pinned.price).toLocaleString("id-ID")}</b>
            {pinned.compare_price ? <s style={{ color: "#9A8A90", fontSize: 12 }}>Rp {Number(pinned.compare_price).toLocaleString("id-ID")}</s> : null}
            <span style={{ fontSize: 11.5, color: "#7A6A70" }}>Stok {pinned.stock}</span>
          </div>
          <button className="zv-btn" onClick={buy} style={{ width: "100%" }}>Beli via Vanna Pay</button>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          {products.map((p) => (
            <button key={p.id} className="zv-tab" onClick={() => setPinnedId(p.id)} style={{ flex: "none", padding: "6px 10px", fontSize: 11 }}>
              {String(p.name).split(" ").slice(0, 2).join(" ")}
            </button>
          ))}
        </div>

        <div style={{ maxHeight: 60, overflowY: "auto", fontSize: 11.5, color: "rgba(246,231,203,0.85)", marginBottom: 8 }}>
          {chats.slice(-3).map((c, i) => <div key={c.id || i}><b>{c.user_name || "Tamu"}:</b> {c.message}</div>)}
        </div>

        <form onSubmit={sendChat} style={{ display: "flex", gap: 8 }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Tulis chat live..." style={{ flex: 1, minWidth: 0, padding: "10px 14px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.22)", background: "rgba(255,255,255,0.10)", color: "#F6E7CB", fontSize: 12.5, outline: "none" }} />
          <button type="submit" className="zv-btn" style={{ padding: "0 16px" }}>Kirim</button>
        </form>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, flexShrink: 0, alignItems: "center" }}>
        <button onClick={() => { if (!liked) { setLiked(true); setLikes((n) => n + 1); } }} className="zv-rail">♥</button>
        <div style={{ fontSize: 10.5, color: "#F6E7CB", marginTop: -6 }}>{likes}</div>
        <button onClick={buy} className="zv-rail">🛒</button>
      </div>
    </div>
  );
}
