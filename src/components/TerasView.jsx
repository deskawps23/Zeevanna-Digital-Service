import { useState } from "react";

const PILAR_LAYANAN = [
  {
    id: "vanna-jek",
    nama: "01 · Vanna Jek (Ojol)",
    status: "Aktif · Seluruh Kab. Pandeglang",
    tipe: "aktif",
    ket: "Layanan perjalanan lokal berbasis jarak (perhitungan harian).",
    chips: [
      "Ojek Penumpang",
      "Antar Paket",
      "Titip Belanja",
      "Antar Jemput Dekat",
      "Titip Beli Harian",
    ],
  },
  {
    id: "zee-trika",
    nama: "02 · Zee Trika (Jasa Setrika)",
    status: "Aktif · Pilot Zona 1 Kab. Pandeglang",
    tipe: "aktif",
    ket: "Jasa setrika rapi di Kabupaten Pandeglang. Rp 5.000/kg.",
    chips: [
      "Setrika Pakaian Harian",
      "Paket Setrika Mingguan",
      "Lipat Rapi + Gantung",
      "Penjemputan Pagi (08.00-11.00)",
    ],
  },
  {
    id: "bi-rapi",
    nama: "03 · BI RApi (Jasa Housekeeping)",
    status: "Segera Hadir",
    tipe: "pratinjau",
    ket: "Perawatan ruang & hunian (housekeeping).",
    chips: [
      "Ruang Tamu & Kamar Tidur",
      "Dapur & Kamar Mandi",
      "Deep Clean Akhir Pekan",
    ],
  },
  {
    id: "lainufa-radio",
    nama: "04 · Lainufa Radio (Ruang Santai)",
    status: "Segera Hadir",
    tipe: "pratinjau",
    ket: "Ruang Santai & audio lokal.",
    chips: ["Ruang Santai", "Audio & Hiburan", "Siaran Lokal"],
  },
  {
    id: "lari-sambil-belanja",
    nama: "05 · Lari Sambil Belanja",
    status: "Segera Hadir",
    tipe: "pratinjau",
    ket: "Bantuan belanja harian & kebutuhan rumah.",
    chips: ["Belanja Harian", "Kebutuhan Rumah", "Titip Kilat"],
  },
  {
    id: "gasha-nitip",
    nama: "06 · Gasha nitip",
    status: "Segera Hadir",
    tipe: "pratinjau",
    ket: "Layanan titip & antar barang/dokumen.",
    chips: ["Titip Barang", "Titip Dokumen", "Titip Antar"],
  },
  {
    id: "iam-pay",
    nama: "07 · IAM Pay",
    status: "Aktif · Koneksi Zeevanna Digital & Service",
    tipe: "aktif",
    ket: "Pembayaran koneksi dengan Zeevanna Digital & Service via QRIS Zeevanna Digital & Service.",
    chips: ["QRIS Zeevanna Digital & Service", "Pembayaran Koneksi", "Zeevanna Digital & Service"],
  },
  {
    id: "be-laundry",
    nama: "Be Laundry (Jasa Laundry)",
    status: "Pratinjau",
    tipe: "pratinjau",
    ket: "Be Laundry (Jasa Laundry) — cuci terkurasi & wangi premium (pelengkap).",
    chips: [
      "Cuci Lipat",
      "Cuci Setrika",
      "Cuci Komplit Kiloan",
      "Bedcover & Selimut",
      "Layanan Ekspres",
    ],
  },
];

export default function TerasView({ onSelectNeed }) {
  const [selectedService, setSelectedService] = useState(PILAR_LAYANAN[0]);
  const [selectedChip, setSelectedChip] = useState(PILAR_LAYANAN[0].chips[0]);
  const [kecamatan, setKecamatan] = useState("Koroncong");
  const [catatan, setCatatan] = useState("");

  function kirimKebutuhan(e) {
    e.preventDefault();
    onSelectNeed?.({
      record_id: `REC-${Date.now()}`,
      service_pillar: selectedService.id,
      sub_service: selectedService.tipe === "aktif" ? "reguler" : "pratinjau",
      sub_sub_service: selectedChip || selectedService.nama,
      kecamatan,
      raw_need_note: catatan || `${selectedService.nama} - ${selectedChip}`,
    });
    setCatatan("");
  }

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div
        style={{
          background: "#fff8f6",
          border: "1px solid #e6cfd8",
          borderRadius: 16,
          padding: 16,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "#7a2342",
          }}
        >
          PILOT ZONA 1 • KABUPATEN PANDEGLANG
        </div>
        <h2 style={{ margin: "6px 0", color: "#4a1026", fontSize: 22 }}>
          Layanan lokal, terasa lebih dekat.
        </h2>
        <p style={{ margin: 0, fontSize: 13, color: "#5e565c", lineHeight: 1.5 }}>
          Jasa Setrika menjadi fokus layanan aktif di Pilot Zona 1. Layanan lain
          ditampilkan sebagai pratinjau.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {PILAR_LAYANAN.map((item) => {
          const aktif = selectedService.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedService(item);
                setSelectedChip(item.chips[0] || "");
              }}
              style={{
                textAlign: "left",
                background: aktif ? "#f8e8ee" : "#ffffff",
                border: aktif ? "2px solid #6b1636" : "1px solid #e5dce0",
                borderRadius: 14,
                padding: 12,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: 999,
                  background: item.tipe === "aktif" ? "#dff4e8" : "#f3e5ec",
                  color: item.tipe === "aktif" ? "#1d6a42" : "#6b1636",
                  marginBottom: 6,
                }}
              >
                {item.status}
              </div>
              <div style={{ fontWeight: 700, color: "#3d1020", fontSize: 14 }}>
                {item.nama}
              </div>
              <div style={{ fontSize: 11, color: "#686066", marginTop: 4 }}>
                {item.ket}
              </div>
            </button>
          );
        })}
      </div>

      <form
        onSubmit={kirimKebutuhan}
        style={{
          background: "#ffffff",
          border: "1px solid #e5dce0",
          borderRadius: 14,
          padding: 14,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 13, color: "#4a1026" }}>
          Pilihan Cepat: {selectedService.nama}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {selectedService.chips.map((chip) => {
            const on = selectedChip === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setSelectedChip(chip)}
                style={{
                  borderRadius: 999,
                  padding: "6px 10px",
                  fontSize: 11,
                  fontWeight: 600,
                  border: on ? "1px solid #6b1636" : "1px solid #d9cbd1",
                  background: on ? "#6b1636" : "#faf5f7",
                  color: on ? "#ffffff" : "#4a1026",
                  cursor: "pointer",
                }}
              >
                {chip}
              </button>
            );
          })}
        </div>

        <input
          value={kecamatan}
          onChange={(e) => setKecamatan(e.target.value)}
          placeholder="Kecamatan di Pandeglang"
          style={{
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid #d9cbd1",
            fontSize: 12,
          }}
        />
        <input
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          placeholder="Catatan kebutuhan (opsional)"
          style={{
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid #d9cbd1",
            fontSize: 12,
          }}
        />

        <button
          type="submit"
          style={{
            background: "#6b1636",
            color: "#ffffff",
            border: "none",
            borderRadius: 10,
            padding: "10px 14px",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Catat Kebutuhan ke Bridge
        </button>
      </form>
    </section>
  );
}
