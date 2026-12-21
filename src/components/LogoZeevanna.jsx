<<<<<<< HEAD
export default function LogoZeevanna({
  tampilkanTeks = true,
  animasiMasuk = false,
  className = "",
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none ${
        animasiMasuk ? "animasi-masuk-lembut" : ""
      } ${className}`}
    >
      <span
        style={{
          backgroundColor: "var(--burgundy-utama)",
          color: "var(--permukaan-kartu)",
        }}
        className="w-10 h-10 rounded-2xl inline-flex items-center justify-center shrink-0 transition-colors duration-150"
      >
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="7"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M8.2 8.5H15.8L8.2 15.5H13.6"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="15.8"
            cy="15.5"
            r="1.7"
            fill="#f4a6be"
          />
        </svg>
      </span>

      {tampilkanTeks && (
        <div className="min-w-0 leading-tight">
          <div
            style={{ color: "var(--teks-utama)" }}
            className="text-sm font-semibold tracking-tight truncate"
          >
            Zeevanna
          </div>
          <div
            style={{ color: "var(--teks-redup)" }}
            className="text-[11px] font-medium truncate"
          >
            Digital &amp; Service
          </div>
        </div>
      )}
=======
import { useEffect, useRef, useState } from "react";

const TICKER_ITEMS = [
  { key: "iron", kind: "iron", text: "Setrika — Pilot Zona 1 Pandeglang" },
  { key: "jek", kind: "jek", text: "Zeevanna jek — tarif per jarak" },
  { key: "cleaning", kind: "cleaning", text: "Cleaning service — rapi & terjadwal" },
  { key: "laundry", kind: "laundry", text: "Laundry — bersih & wangi" },
];

function TickerArtwork({ kind }) {
  if (kind === "cleaning") {
    return (
      <span className="zv-ticker-glyph" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M18 4L11.2 13.5" stroke="#6D1D3A" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M6.5 14.5H15.5L17.2 19.5H5.2L6.5 14.5Z" fill="#E8B8C8" stroke="#6D1D3A" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }

  if (kind === "laundry") {
    return (
      <span className="zv-ticker-glyph" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="4.5" y="3.5" width="15" height="17" rx="3" fill="#F9F6F2" stroke="#6D1D3A" strokeWidth="1.8" />
          <circle cx="12" cy="13.5" r="3.6" fill="#E8B8C8" stroke="#6D1D3A" strokeWidth="1.6" />
        </svg>
      </span>
    );
  }

  if (kind === "jek") {
    return (
      <span className="zv-ticker-glyph" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="6.2" cy="17.2" r="2.6" fill="#F9F6F2" stroke="#6D1D3A" strokeWidth="1.8" />
          <circle cx="17.8" cy="17.2" r="2.6" fill="#F9F6F2" stroke="#6D1D3A" strokeWidth="1.8" />
          <path d="M8.5 16.8H12.5L15.6 12.2H18L16.4 8.2H13.5" stroke="#6E4B8B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }

  return (
    <span className="zv-ticker-glyph" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M3.5 17.5H20.5L17.8 12H10.5C6.6 12 3.5 14.5 3.5 17.5Z"
          fill="#E8B8C8"
          stroke="#6D1D3A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M9.8 12V8.8C9.8 7.5 10.8 6.5 12.1 6.5H16.8L17.8 12" stroke="#6E4B8B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default LogoZeevanna;

export function RunningTextBanner() {
  const items = [
    "Setrika — Pilot Zona 1 Pandeglang",
    "Zeevanna jek — tarif per jarak",
    "Cleaning service — rapi & terjadwal",
    "Laundry — bersih & wangi",
  ];
  return (
    <div className="zv-running-banner" role="region" aria-label="Informasi layanan Zeevanna Digital & Service">
      <div className="zv-running-track">
        {[0, 1].map((dup) =>
          items.map((label, idx) => (
            <span key={`${dup}-${idx}`} className="zv-running-item" aria-hidden={dup === 1 ? true : undefined}>
              <span>{label}</span>
              <span className="zv-running-dot" aria-hidden="true">•</span>
            </span>
          ))
        )}
      </div>
>>>>>>> origin/main
    </div>
  );
}
