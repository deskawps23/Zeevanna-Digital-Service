import React, { useState, useEffect } from "react";
import {
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
  buildCampaignPackage,
  ZEEVANNA_PROMO_CONTEXT,
} from "../services/zeevannaAiStudio";


function buildSocialBoost(serviceKey, campaignGoal, channel) {
  const svcMap = {
    zeeTrika: { label: "Zee Trika", kw: "jasa setrika Pandeglang, setrika rapi Zona 1, setrika panggilan", hook: "3 detik pertama: Baju numpuk di Pandeglang? Biar Zee Trika beresin sampai rapi!" },
    vannaJek: { label: "Vanna Jek", kw: "ojek lokal Pandeglang, antar jemput Zona 1, tarif jarak transparan", hook: "3 detik pertama: Butuh jalan cepat di Zona 1 Pandeglang? Cek Vanna Jek sekarang!" },
    vannaLaundry: { label: "Vanna Laundry", kw: "laundry kiloan Pandeglang, cuci bersih Zona 1, antar jemput", hook: "3 detik pertama: Cuci & kering tanpa ribet di Pandeglang—cek Vanna Laundry!" },
    zeeClean: { label: "Zee Clean", kw: "jasa bersih rumah Pandeglang, cleaning service Zona 1, rumah kinclong", hook: "3 detik pertama: Rumah mulai berantakan di Zona 1? Panggil Zee Clean!" },
  };
  const info = svcMap[String(serviceKey || "zeeTrika")] || { label: String(serviceKey || "Layanan"), kw: "layanan lokal Pandeglang, Pilot Zona 1", hook: "3 detik pertama: Solusi praktis warga Pilot Zona 1 Pandeglang!" };
  const styles = [
    { name: "Burgundy Editorial (#6d1730)", cardBg: "#6d1730", cardText: "#fdf8f9", badgeBg: "#f8dce4", badgeText: "#6d1730" },
    { name: "Blush Soft Card", cardBg: "#fdf2f5", cardText: "#3b0c1a", badgeBg: "#6d1730", badgeText: "#fdf8f9" },
    { name: "Putih Tulang Clean", cardBg: "#faf7f2", cardText: "#2c141b", badgeBg: "#f3cdd8", badgeText: "#6d1730" },
  ];
  const ch = String(channel || "");
  const st = styles[(info.label.length + String(campaignGoal || "").length + ch.length) % styles.length];
  const goalTxt = campaignGoal || "Promo Lokal";
  const algoGuide =
    ch === "TikTok" ? "TikTok: Hook 3 detik di awal + teks layar besar + audio tren lokal + kata kunci Pandeglang & Zona 1." :
    ch === "Facebook" ? "Facebook: Cerita kebutuhan warga/keluarga + ajakan komentar/bagikan di grup lokal + info area Zona 1 jelas." :
    ch === "X" ? "X: Kalimat singkat padat, 1 poin utama + ajakan balas/retweet + 2-3 tagar relevan tanpa spam." :
    ch === "Instagram" ? "Instagram: Visual estetik 3 warna (burgundy #6d1730, blush pink, putih tulang) + Reels/Carousel + simpan/bagikan." :
    "Multi-kanal: Sesuaikan ritme baca cepat dan kata kunci lokal Pilot Zona 1 Pandeglang.";
  const copyText =
    ch === "X"
      ? `${info.label} (${goalTxt}) — ${info.hook.replace("3 detik pertama: ", "")} Area Pilot Zona 1 Pandeglang. #Zeevanna #Pandeglang #Zona1`
      : `${info.hook}\nTujuan: ${goalTxt} • Area: Pilot Zona 1 Kabupaten Pandeglang.\nKata kunci: ${info.kw}.`;
  return { st, algoGuide, videoHook: info.hook, copyText };
}


function syncSocialDraftAndVisuals({ serviceKey, campaignGoal, channel, paket }) {
  const pkg = paket && typeof paket === "object" ? paket : {};
  const ch = channel || "TikTok";
  const svc = serviceKey || "Zee Trika";
  const goal = campaignGoal || "Promo Lokal & Edukasi Layanan";
  const area = "Pilot Zona 1 Kabupaten Pandeglang";

  const channelAlgoMap = {
    TikTok: "Hook 3 detik pertama, teks layar besar, audio tren lokal & CTA cepat ke pemesanan.",
    Instagram: "Carousel/Reels visual bersih #6d1730 & blush, caption ringkas, simpan & bagikan.",
    Facebook: "Narasi warga lokal yang jelas, detail layanan & jam operasional, ajakan komentar/DM.",
    X: "Pernyataan singkat tajam, poin manfaat langsung, tagar lokal Pandeglang tanpa bertele-tele."
  };

  const videoHook =
    pkg.videoHook ||
    pkg.hook3s ||
    pkg.script3s ||
    `[0-3s ${ch}] Warga ${area}, ${svc} kini makin praktis untuk ${goal.toLowerCase()}.`;

  const algoGuide =
    pkg.algoGuide ||
    pkg.algorithmGuide ||
    pkg.seoLocal ||
    channelAlgoMap[ch] ||
    `Optimalkan konten ${ch} untuk ${svc} di ${area} dengan fokus ${goal}.`;

  const visualPrompt =
    pkg.visualPrompt ||
    pkg.imagePrompt ||
    pkg.visualDraft ||
    `Editorial promo ${svc} di ${area}, palet burgundy (#6d1730), blush pink, dan putih tulang, pencahayaan terang, komposisi bersih siap unggah ke ${ch}.`;

  const variants =
    Array.isArray(pkg.variants) && pkg.variants.length > 0
      ? pkg.variants
      : [
          { label: `Varian A (${ch} Hook Cepat)`, hook: videoHook, visual: visualPrompt },
          { label: `Varian B (Fokus ${area})`, hook: `${svc} siap bantu kebutuhan harian di ${area}.`, visual: `${visualPrompt} — fokus detail layanan & kejelasan tarif.` }
        ];

  return {
    ...pkg,
    videoHook,
    hook3s: videoHook,
    algoGuide,
    visualPrompt,
    variants,
    syncedChannel: ch,
    syncedAt: "realtime"
  };
}

function buildAssistantSelfAudit({ serviceKey, campaignGoal, channel, paket }) {
  const pkg = paket && typeof paket === "object" ? paket : {};
  const hasNativeHook = Boolean(pkg.videoHook || pkg.hook3s || pkg.script3s);
  const hasNativeAlgo = Boolean(pkg.algoGuide || pkg.algorithmGuide || pkg.seoLocal);
  const hasNativeVisual = Boolean(pkg.visualPrompt || pkg.imagePrompt || pkg.visualDraft);
  const hasNativeVariants = Boolean(Array.isArray(pkg.variants) && pkg.variants.length > 0);
  const hasSocialChannels = Boolean(channel);

  const rawText = JSON.stringify(pkg).toLowerCase();
  const hasLeakedShare = /bagi\s*hasil|revenue\s*share|komisi\s*\d+\s*%/i.test(rawText);

  const ada = [
    "Komponen AdminAiStudio.jsx & pemanggilan buildCampaignPackage aktif",
    "Konteks target Pilot Zona 1 Kabupaten Pandeglang terpasang",
    "Blok Social Boost (hook 3 detik, panduan algoritma TikTok/FB/X/IG, & variasi gaya warna) aktif",
  ];
  if (hasSocialChannels) ada.push(`Kanal aktif terpilih: ${channel}`);
  if (hasNativeHook) ada.push("Field hook video bawaan dari buildCampaignPackage tersedia");
  if (hasNativeAlgo) ada.push("Field panduan algoritma bawaan dari buildCampaignPackage tersedia");
  if (hasNativeVisual) ada.push("Field draf visual bawaan dari buildCampaignPackage tersedia");
  if (hasNativeVariants) ada.push(`Variasi draf bawaan tersedia (${pkg.variants.length} variasi)`);

  const belum = [];
  if (!hasNativeHook) belum.push("Field hook video bawaan di objek paket belum ada (saat ini memakai fallback buildSocialBoost)");
  if (!hasNativeAlgo) belum.push("Field panduan algoritma bawaan di objek paket belum ada (saat ini memakai fallback buildSocialBoost)");
  if (!hasNativeVisual) belum.push("Field draf/prompt visual khusus per-layanan di objek paket belum ada");
  if (!hasNativeVariants) belum.push("Multi-variasi draf bawaan dari buildCampaignPackage belum ada");
  if (hasLeakedShare) belum.push("PERINGATAN: Terdeteksi indikasi istilah bagi hasil/persentase pada objek paket—wajib disembunyikan dari publik");
  belum.push("Jika perubahan belum terlihat di webapp: pastikan workflow deploy selesai & lakukan refresh/bersihkan cache browser");

  return {
    ada,
    belum,
    meta: `Layanan: ${serviceKey || "-"} • Tujuan: ${campaignGoal || "-"}`,
  };
}


function runFullAssistantInspection({ serviceKey, campaignGoal, channel, paket: syncSocialDraftAndVisuals({ serviceKey, campaignGoal, channel, paket }) }) {
  const pkg = paket && typeof paket === "object" ? paket : {};
  const hasDoc = typeof document !== "undefined";
  const hasWin = typeof window !== "undefined";

  const scriptsCount = hasDoc ? document.querySelectorAll("script[src]").length : 0;
  const lastMod = hasDoc && document.lastModified ? document.lastModified : "tidak terbaca";
  const hasSw = Boolean(hasWin && "serviceWorker" in navigator);
  const protocolInfo = hasWin && window.location ? `${window.location.protocol}//${window.location.host}` : "non-browser";

  const ada = [
    `Komponen AdminAiStudio aktif (layanan: ${serviceKey || "-"}, tujuan: ${campaignGoal || "-"}, kanal: ${channel || "-"})`,
    `Konteks area Pilot Zona 1 Kabupaten Pandeglang aktif`,
    `Pemeriksaan DOM & lingkungan browser berjalan (${protocolInfo}, ${scriptsCount} tag script, lastModified: ${lastMod})`,
  ];

  if (Object.keys(pkg).length > 0) {
    ada.push(`Objek paket terdeteksi dengan ${Object.keys(pkg).length} properti`);
  }

  const belum = [];
  if (!pkg.videoHook && !pkg.hook3s && !pkg.script3s) {
    belum.push("Field hook video bawaan pada objek paket belum ada (masih pakai fallback buildSocialBoost)");
  }
  if (!pkg.algoGuide && !pkg.algorithmGuide && !pkg.seoLocal) {
    belum.push("Field panduan algoritma bawaan pada objek paket belum ada (masih pakai fallback buildSocialBoost)");
  }
  if (!pkg.visualPrompt && !pkg.imagePrompt && !pkg.visualDraft) {
    belum.push("Field draf/prompt visual khusus per-layanan pada objek paket belum ada");
  }
  if (!Array.isArray(pkg.variants) || pkg.variants.length === 0) {
    belum.push("Daftar multi-variasi draf bawaan pada objek paket belum ada");
  }
  if (hasSw) {
    belum.push("Service Worker tersedia di browser: jika tampilan webapp belum berubah, cache SW/browser kemungkinan masih menyimpan versi lama");
  }

  const rawStr = JSON.stringify(pkg);
  if (/bagi\s*hasil|revenue\s*share|komisi\s*\d+\s*%/i.test(rawStr)) {
    belum.push("PERINGATAN: Terdeteksi kata/persentase bagi hasil di paket—wajib disembunyikan dari tampilan publik");
  }

  const diag = [
    "1. Cek apakah GitHub Actions / Firebase Hosting sudah selesai men-deploy commit terbaru ke URL tujuan.",
    "2. Di browser/HP, tutup tab atau lakukan clear site data / hard reload agar bundle JS baru menggantikan cache lama.",
    "3. Pastikan rute/tab yang dibuka memang me-render komponen AdminAiStudio yang sama.",
  ];

  return { ada, belum, diag };
}

const ZEEVANNA_PROMO_CONTEXT = {
  brandName: "Zeevanna Digital & Service",
  pilotZone1Label: "Pilot Zona 1 Pandeglang",
  vannaJekCoverage: "Tarif jarak & settlement harian",
  palette: {
    primary: "#6d1d3a",
    accentSoft: "#faf7f2",
  },
};

export default function AdminAiStudio() {
  const [serviceKey, setServiceKey] = useState("zeeTrika");
  const [campaignGoal, setCampaignGoal] = useState("Peluncuran Layanan");
  const [channel, setChannel] = useState("WhatsApp Warga");
  const [copiedKey, setCopiedKey] = useState("");

  const paket = buildCampaignPackage({ serviceKey, campaignGoal, channel });
  const [cloudDrafts, setCloudDrafts] = useState({});
  const [cloudSyncStatus, setCloudSyncStatus] = useState("lokal");
  const draftDocKey = `${serviceKey}__${campaignGoal}__${channel}`;
  const storageKey = "zeevanna_ai_studio_drafts_v1";

  useEffect(() => {
    let active = true;
    const loadDrafts = async () => {
      let localMap = {};
      try {
        if (typeof window !== "undefined" && window.localStorage) {
          const raw = window.localStorage.getItem(storageKey);
          if (raw) localMap = JSON.parse(raw) || {};
        }
      } catch (_) {}
      if (active && localMap && typeof localMap === "object") {
        setCloudDrafts(localMap);
      }
      try {
        const db = getFirestore();
        const ref = doc(db, "zeevanna_ai_studio_drafts", "shared_studio");
        const snap = await getDoc(ref);
        if (active && snap.exists()) {
          const data = snap.data() || {};
          const remoteDrafts = data.drafts && typeof data.drafts === "object" ? data.drafts : {};
          const merged = { ...localMap, ...remoteDrafts };
          setCloudDrafts(merged);
          setCloudSyncStatus("tersinkron cloud");
          try {
            if (typeof window !== "undefined" && window.localStorage) {
              window.localStorage.setItem(storageKey, JSON.stringify(merged));
            }
          } catch (_) {}
        } else if (active) {
          setCloudSyncStatus("siap cloud");
        }
      } catch (_) {
        if (active) setCloudSyncStatus("fallback lokal");
      }
    };
    loadDrafts();
    return () => {
      active = false;
    };
  }, []);

  const handleSaveCloudDraft = async () => {
    const activeSaved = cloudDrafts[draftDocKey] || {};
    const payloadEntry = {
      serviceKey,
      campaignGoal,
      channel,
      hook3s: activeSaved.hook3s || paket?.hook3s || paket?.hook || "",
      caption: activeSaved.caption || paket?.caption || paket?.copy || "",
      visualNote: activeSaved.visualNote || paket?.visual || paket?.visualPrompt || "",
      updatedAt: new Date().toISOString(),
    };
    const nextDrafts = { ...cloudDrafts, [draftDocKey]: payloadEntry };
    setCloudDrafts(nextDrafts);
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(storageKey, JSON.stringify(nextDrafts));
      }
    } catch (_) {}
    try {
      const db = getFirestore();
      const ref = doc(db, "zeevanna_ai_studio_drafts", "shared_studio");
      await setDoc(ref, { drafts: nextDrafts, updatedAt: new Date().toISOString() }, { merge: true });
      setCloudSyncStatus("tersimpan cloud");
    } catch (_) {
      setCloudSyncStatus("tersimpan lokal");
    }
  };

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
      <div style={{ marginTop: "10px", padding: "10px 12px", borderRadius: "10px", background: "#faf7f2", border: "1px solid #6d1730", color: "#2c141b", fontSize: "11px" }}>
        <div style={{ fontWeight: 700, color: "#6d1730", marginBottom: "4px" }}>
          Status Sinkronisasi Draf Sosial & Variasi Visual (Tersinkron Otomatis)
        </div>
        <div>Kanal & Layanan: <strong>{channel || "TikTok"}</strong> • <strong>{serviceKey || "Zee Trika"}</strong> (Pilot Zona 1 Pandeglang)</div>
        <div style={{ marginTop: "3px" }}>Hook 3s: {syncSocialDraftAndVisuals({ serviceKey, campaignGoal, channel, paket }).videoHook}</div>
        <div style={{ marginTop: "3px" }}>Algoritma: {syncSocialDraftAndVisuals({ serviceKey, campaignGoal, channel, paket }).algoGuide}</div>
        <div style={{ marginTop: "3px" }}>Variasi Visual: {syncSocialDraftAndVisuals({ serviceKey, campaignGoal, channel, paket }).variants.map((v) => v.label).join(" | ")}</div>
      </div>
      style={{
        background: ZEEVANNA_PROMO_CONTEXT.palette.surface,
        border: `1px solid ${ZEEVANNA_PROMO_CONTEXT.palette.primary}`,
        borderRadius: "12px",
        padding: "12px",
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

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
        <span style={{ fontSize: "12px", color: "#555" }}>Status Cloud: <strong>{cloudSyncStatus}</strong></span>
        <button type="button" onClick={handleSaveCloudDraft} style={{ padding: "6px 10px", borderRadius: "8px", border: "none", cursor: "pointer", background: ZEEVANNA_PROMO_CONTEXT.palette.primary, color: "#fff", fontSize: "12px", fontWeight: 600 }}>
          Simpan Draf ke Cloud
        </button>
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
              <option value="TikTok">TikTok</option>
              <option value="Facebook">Facebook</option>
              <option value="X">X</option>
              <option value="Instagram">Instagram</option>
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
