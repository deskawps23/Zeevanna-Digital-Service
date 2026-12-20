import React from 'react';

const LAYANAN_ITEMS = [
  'Setrika — Pilot Zona 1 Pandeglang',
  'Zeevanna jek — tarif per jarak',
  'Cleaning service — rapi & terjadwal',
  'Laundry — bersih & wangi',
];

export function RunningTextLayanan() {
  return (
    <div
      className="zv-running-banner"
      role="region"
      aria-label="Informasi layanan Zeevanna Digital & Service"
    >
      <div className="zv-running-track">
        {[0, 1].map((dupIndex) => (
          <React.Fragment key={dupIndex}>
            {LAYANAN_ITEMS.map((label, idx) => (
              <span
                key={`${dupIndex}-${idx}`}
                className="zv-running-item"
                aria-hidden={dupIndex === 1 ? true : undefined}
              >
                <span>{label}</span>
                <span className="zv-running-dot" aria-hidden="true">
                  •
                </span>
              </span>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default RunningTextLayanan;
