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

export function RunningTextBanner() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="zv-strip" role="region" aria-label="Running text layanan">
      <div className="zv-strip-rail">
        {repeated.map((item, idx) => (
          <span className="zv-strip-pill" key={`${item.key}-${idx}`}>
            <TickerArtwork kind={item.kind} />
            <span className="zv-strip-label">{item.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LogoZeevanna({ subtitle = "Digital & Service" }) {
  const wrapRef = useRef(null);
  const [pointerTilt, setPointerTilt] = useState(null);
  const [showV, setShowV] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowV((prev) => !prev);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const handlePointerMove = (event) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({
      x: Number((-ny * 18).toFixed(1)),
      y: Number((nx * 22).toFixed(1)),
    });
  };

  const clearPointerTilt = () => setPointerTilt(null);

  const rx = pointerTilt ? pointerTilt.x : 6;
  const ry = pointerTilt ? pointerTilt.y : showV ? 14 : -14;

  return (
    <span
      ref={wrapRef}
      className="zv-logo-4d"
      onPointerMove={handlePointerMove}
      onPointerLeave={clearPointerTilt}
      style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}
    >
      <span
        style={{
          position: "relative",
          width: "42px",
          height: "42px",
          borderRadius: "12px",
          background: "#F9F6F2",
          border: "1.5px solid rgba(109, 29, 58, 0.28)",
          boxShadow: "0 6px 14px rgba(109, 29, 58, 0.18), inset 0 1px 0 rgba(255,255,255,0.85)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `perspective(420px) rotateX(${rx}deg) rotateY(${ry}deg)`,
          transition: "transform 280ms ease",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontWeight: 900,
            fontSize: "22px",
            lineHeight: 1,
            color: showV ? "#E8B8C8" : "#6D1D3A",
            textShadow: showV
              ? "0 2px 6px rgba(110, 75, 139, 0.35), -1px 1px 0 #6D1D3A"
              : "0 2px 6px rgba(109, 29, 58, 0.28), 1px 1px 0 #E8B8C8",
            userSelect: "none",
          }}
        >
          {showV ? "V" : "Z"}
        </span>
      </span>

      <span className="zv-logo-copy">
        <span className="zv-logo-name">Zeevanna</span>
        {subtitle ? <span className="zv-logo-tagline">{subtitle}</span> : null}
      </span>
    </span>
  );
}
