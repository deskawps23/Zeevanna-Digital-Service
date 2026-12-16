import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/animasiMasuk.css";
import RoleRouter from "./components/RoleRouter.jsx";
import "./styles/mobile-responsive.css";
import "./styles/mobile-overflow-fixes.css";
import "./styles/marquee-heading.css";
import "./styles/ticker-fix.css";

function renderFatalBox(title, detail) {
  const root = document.getElementById("root");
  if (!root) return;
  root.innerHTML = `
    <div style="min-height:100vh;padding:24px;background:#faf7f8;color:#2b121b;font-family:system-ui,-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;">
      <div style="max-width:520px;width:100%;background:#ffffff;border:1px solid #e6d6dd;border-radius:14px;padding:20px;box-shadow:0 8px 24px rgba(74,16,38,0.08);">
        <div style="font-size:12px;font-weight:700;letter-spacing:.04em;color:#7a1c3b;text-transform:uppercase;">Deteksi Otomatis Zeevanna</div>
        <h2 style="margin:8px 0 6px;font-size:18px;">${title}</h2>
        <p style="margin:0 0 14px;font-size:13px;line-height:1.5;color:#523b44;">Halaman dicegah agar tidak tampil kosong. Detail kendala terdeteksi:</p>
        <pre style="white-space:pre-wrap;word-break:break-word;background:#f7f1f4;color:#4a1026;padding:12px;border-radius:10px;font-size:12px;max-height:220px;overflow:auto;">${detail}</pre>
        <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;">
          <button id="zv-reload-btn" style="background:#7a1c3b;color:#ffffff;background:#7a1c3b;border:0;padding:10px 14px;border-radius:8px;font-weight:600;cursor:pointer;">Muat Ulang</button>
          <button id="zv-clear-btn" style="background:#efe4e9;color:#4a1026;border:0;padding:10px 14px;border-radius:8px;font-weight:600;cursor:pointer;">Reset Penyimpanan Lokal</button>
        </div>
      </div>
    </div>
  `;
  const reloadBtn = document.getElementById("zv-reload-btn");
  const clearBtn = document.getElementById("zv-clear-btn");
  if (reloadBtn) reloadBtn.onclick = () => window.location.reload();
  if (clearBtn) {
    clearBtn.onclick = async () => {
      try { sessionStorage.clear(); localStorage.clear(); } catch (_) {}
      if ("serviceWorker" in navigator) {
        try {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        } catch (_) {}
      }
      window.location.reload();
    };
  }
}

window.addEventListener("error", (event) => {
  const msg = event?.error?.stack || event?.message || "Terjadi kesalahan skrip saat memuat halaman.";
  renderFatalBox("Kendala Saat Memuat Aplikasi", String(msg));
});

window.addEventListener("unhandledrejection", (event) => {
  const reason = event?.reason?.stack || event?.reason?.message || String(event?.reason || "Promise gagal dijalankan.");
  renderFatalBox("Proses Asinkron Gagal", reason);
});

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    renderFatalBox(
      "Komponen Gagal Dirender",
      `${error?.stack || error?.message || String(error)}\n\nComponent Stack:${info?.componentStack || "-"}`
    );
  }
  render() {
    if (this.state.error) return null;
    return this.props.children;
  }
}

const rootEl = document.getElementById("root");
if (!rootEl) {
  document.body.innerHTML = "<p style='padding:20px'>Elemen #root tidak ditemukan.</p>";
} else {
  createRoot(rootEl).render(
    <React.StrictMode>
      <ErrorBoundary>
        <RoleRouter />
      </ErrorBoundary>
    </React.StrictMode>
  );
}
