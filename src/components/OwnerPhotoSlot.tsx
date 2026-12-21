import { useState } from 'react';

interface OwnerPhotoSlotProps {
  className?: string;
}

/**
 * Slot foto khusus milik pemilik Zeevanna (/foto-profil-zeevanna.jpg).
 * Jika file foto belum diunggah ke folder public/, otomatis menampilkan
 * monogram tipografis "Z" tanpa gambar rusak dan tanpa sosok orang lain.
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
          aria-label="Monogram resmi Zeevanna — slot foto pemilik siap diisi di /foto-profil-zeevanna.jpg"
          className="w-full h-full flex flex-col items-center justify-center text-center px-3 select-none"
        >
          <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f6e7cb] leading-none">
            Z
          </span>
          <span className="text-[10px] font-medium tracking-wide text-[#f48fb1] mt-1.5">
            Zeevanna
          </span>
        </div>
      )}
    </div>
  );
}
