import UploadFotoHasil from "./UploadFotoHasil";
import { kirimFormTimMitraZeevanna } from "../config/kirimSpreadsheetZeevanna";
import { useEffect, useState } from "react";
import { SAFETY_KIT_ZONA_1, hitungEstimasiOperasional } from "../config/operasionalFormUi";
import {
  KATEGORI_PERAN,
  susunPayloadPratinjau,
} from "../config/strukturPeran";

export default function FormTimMitra({
  mode,
  peran,
  onGantiPeran,
  onHasilPratinjau,
}) {
  const [nama, setNama] = useState("");
  const [kontak, setKontak] = useState("");
  const [isianKhusus, setIsianKhusus] = useState("");
  const [pesanValidasi, setPesanValidasi] = useState("");
  const [sedangMemproses, setSedangMemproses] = useState(false);
  const [jarakKm, setJarakKm] = useState(3);
  const [fotoHasil, setFotoHasil] = useState(null);
  useEffect(()=>{if(!sedangMemproses)return;const t=setTimeout(()=>setSedangMemproses(false),280);return()=>clearTimeout(t);},[sedangMemproses]);

  function handlePilihPeran(peranBaru) {
    if (peranBaru === peran) return;
    setNama("");
    setKontak("");
    setIsianKhusus("");
    setPesanValidasi("");
    onHasilPratinjau(null);
    onGantiPeran(peranBaru);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSedangMemproses(true);
    setSedangMemproses(true); setTimeout(() => setSedangMemproses(false), 280); const hasil = susunPayloadPratinjau({
      mode,
      peran,
      nama,
      kontak,
      isianUtama: isianKhusus,
      fotoHasil,
    });

    if (!hasil.ok) {
      setPesanValidasi(hasil.pesan);
      onHasilPratinjau(null);
      return;
    }

    setPesanValidasi("");
    onHasilPratinjau(hasil.data);
    kirimFormTimMitraZeevanna(hasil.data).catch(() => {});
  }

  const adalahMitra = peran === KATEGORI_PERAN.MITRA;

  return (
    <section
      style={{
        backgroundColor: "var(--permukaan-kartu)",
        borderColor: "var(--garis-halus)",
      }}
      className="rounded-2xl border p-4 sm:p-5 space-y-4 animasi-masuk-lembut"
    >
      <div>
        <span
          style={{
            backgroundColor: "var(--ungu-lembut)",
            color: "var(--ungu-aksen)",
          }}
          className="inline-flex items-center px-2.5 py-0.5 rounded-xl text-[11px] font-semibold"
        >
          Jalur Tim &amp; Mitra • tm-
        </span>
        <h2
          style={{ color: "var(--teks-utama)" }}
          className="text-base font-semibold mt-1.5"
        >
          Pendataan Staf Tim &amp; Mitra
        </h2>
        <p
          style={{ color: "var(--teks-redup)" }}
          className="text-xs mt-0.5"
        >
          Pilih kategori peran terlebih dahulu; perpindahan peran akan membersihkan isian lama
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handlePilihPeran(KATEGORI_PERAN.STAF_TIM)}
          style={{
            backgroundColor: !adalahMitra
              ? "var(--burgundy-utama)"
              : "var(--bg-tulang)",
            color: !adalahMitra
              ? "var(--permukaan-kartu)"
              : "var(--teks-utama)",
            borderColor: "var(--garis-halus)",
          }}
          className="min-h-[44px] px-3 py-2 rounded-xl border text-xs font-medium transition-colors duration-150"
        >
          Staf / Tim
        </button>

        <button
          type="button"
          onClick={() => handlePilihPeran(KATEGORI_PERAN.MITRA)}
          style={{
            backgroundColor: adalahMitra
              ? "var(--burgundy-utama)"
              : "var(--bg-tulang)",
            color: adalahMitra
              ? "var(--permukaan-kartu)"
              : "var(--teks-utama)",
            borderColor: "var(--garis-halus)",
          }}
          className="min-h-[44px] px-3 py-2 rounded-xl border text-xs font-medium transition-colors duration-150"
        >
          Mitra
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="space-y-1">
          <label
            htmlFor="tm-nama"
            style={{ color: "var(--teks-utama)" }}
            className="block text-xs font-medium"
          >
            Nama Lengkap
          </label>
          <input
            id="tm-nama"
            type="text"
            value={nama}
            onChange={(e) => {
              setNama(e.target.value);
              if (pesanValidasi) setPesanValidasi("");
            }}
            placeholder="Masukkan nama lengkap"
            style={{
              backgroundColor: "var(--bg-tulang)",
              borderColor: "var(--garis-halus)",
              color: "var(--teks-utama)",
            }}
            className="w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#5c162e]/30"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="tm-kontak"
            style={{ color: "var(--teks-utama)" }}
            className="block text-xs font-medium"
          >
            Nomor WhatsApp / Kontak
          </label>
          <input
            id="tm-kontak"
            type="text"
            value={kontak}
            onChange={(e) => {
              setKontak(e.target.value);
              if (pesanValidasi) setPesanValidasi("");
            }}
            placeholder="Contoh: 0813xxxxxxxx"
            style={{
              backgroundColor: "var(--bg-tulang)",
              borderColor: "var(--garis-halus)",
              color: "var(--teks-utama)",
            }}
            className="w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#5c162e]/30"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="tm-khusus"
            style={{ color: "var(--teks-utama)" }}
            className="block text-xs font-medium"
          >
            {adalahMitra ? "Wilayah / Bentuk Kemitraan" : "Unit / Divisi Internal"}
          </label>
          <input
            id="tm-khusus"
            type="text"
            value={isianKhusus}
            onChange={(e) => {
              setIsianKhusus(e.target.value);
              if (pesanValidasi) setPesanValidasi("");
            }}
            placeholder={
              adalahMitra
                ? "Contoh: Mitra operasional zona & layanan"
                : "Contoh: Operasional lapangan / administrasi"
            }
            style={{
              backgroundColor: "var(--bg-tulang)",
              borderColor: "var(--garis-halus)",
              color: "var(--teks-utama)",
            }}
            className="w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#5c162e]/30"
          />
        </div>

        {pesanValidasi && (
          <p role="alert" aria-live="polite"
            style={{
              backgroundColor: "var(--pink-lembut)",
              color: "var(--burgundy-gelap)",
            }}
            className="zv-error-getar text-xs font-medium rounded-xl px-3.5 py-2.5 animasi-masuk-lembut"
          >
            {pesanValidasi}
          </p>
        )}

        <button
          type="submit"
          style={{
            backgroundColor: "var(--burgundy-utama)",
            color: "var(--permukaan-kartu)",
          }}
          className="w-full min-h-[46px] rounded-xl text-sm font-medium transition-colors duration-150"
        >
          Perbarui Pratinjau {adalahMitra ? "Mitra" : "Staf / Tim"}
        </button>
        {sedangMemproses && <div aria-live="polite" className="zv-shimmer-muat mt-2 rounded-xl px-3 py-2 text-xs">Memperbarui pratinjau...</div>}
        <div className="zv-kartu-mewah mt-3 rounded-xl p-3 text-xs space-y-1"><div><strong>Estimasi Zona 1:</strong> {hitungEstimasiOperasional({ kecamatan: typeof kecamatan !== 'undefined' ? kecamatan : 'pandeglang', layanan: typeof layanan !== 'undefined' ? layanan : 'setrika', jarakJemputKm: 1.5, jarakAntarKm: jarakKm }).titikKoordinat.label + ' (' + hitungEstimasiOperasional({ kecamatan: typeof kecamatan !== 'undefined' ? kecamatan : 'pandeglang', layanan: typeof layanan !== 'undefined' ? layanan : 'setrika', jarakJemputKm: 1.5, jarakAntarKm: jarakKm }).titikKoordinat.lat + ', ' + hitungEstimasiOperasional({ kecamatan: typeof kecamatan !== 'undefined' ? kecamatan : 'pandeglang', layanan: typeof layanan !== 'undefined' ? layanan : 'setrika', jarakJemputKm: 1.5, jarakAntarKm: jarakKm }).titikKoordinat.lng + ')'} • {jarakKm} km (~{hitungEstimasiOperasional({ kecamatan: typeof kecamatan !== 'undefined' ? kecamatan : 'pandeglang', layanan: typeof layanan !== 'undefined' ? layanan : 'setrika', jarakJemputKm: 1.5, jarakAntarKm: jarakKm }).estimasiMenit} mnt)</div><div>Safety Kit: {SAFETY_KIT_ZONA_1.join(" • ")}</div></div>
      
      <UploadFotoHasil label="Upload Foto Hasil Kerja / Dokumentasi Mitra" onChangeFoto={setFotoHasil} />
    </form>
    </section>
  );
}
