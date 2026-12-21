import { useState } from 'react';
import { ZeevannaLogo } from './ZeevannaLogo';

interface OwnerPhotoSlotProps {
  className?: string;
}

/**
 * Slot foto & emblem identitas resmi pemilik Zeevanna (/foto-profil-zeevanna.jpg).
 * Jika file foto belum diunggah ke folder public/, otomatis menampilkan
 * emblem monogram resmi Z ↔ V Zeevanna yang tajam dan bergantian halus.
 */
export function OwnerPhotoSlot({ className = '' }: OwnerPhotoSlotProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#7A1C33] bg-gradient-to-br from-[#2f0916] via-[#3b0a1a] to-[#7A1C33] flex items-center justify-center shrink-0 ${className}`}
    >
      {!hasError ? (
        <img
          src="/foto-profil-zeevanna.jpg"
          alt="Foto profil resmi pemilik Zeevanna Digital & Service"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label="Emblem resmi Zeevanna Digital & Service (Z V)"
          className="w-full h-full flex flex-col items-center justify-center text-center p-2 select-none"
        >
          <ZeevannaLogo variant="mark" size="md" mode="alternating" />
          <span className="text-[10px] font-semibold tracking-wide text-[#f48fb1] mt-1">
            Zeevanna
          </span>
        </div>
      )}
    </div>
  );
}
