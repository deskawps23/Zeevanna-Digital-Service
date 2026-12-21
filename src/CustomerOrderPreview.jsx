import { useState } from "react";
import "./App.css";

const SERVICES = [
<<<<<<< HEAD
  { id: "setrika", name: "Jasa Setrika", status: "Aktif • Pilot Zona 1" },
=======
  { id: "setrika", name: "Zee Trika", status: "Aktif • Pilot Zona 1" },
>>>>>>> origin/main
  { id: "jek", name: "Vanna Jek", status: "Aktif • Kab. Pandeglang" },
];

const KECAMATAN = [
  "Pandeglang",
  "Koroncong",
  "Karangtanjung",
  "Majasari",
  "Menes",
  "Angsana",
  "Cadasari",
  "Mandalawangi",
  "Labuan",
  "Saketi",
  "Banjar",
  "Wilayah Lain di Kab. Pandeglang",
];

const EMPTY_FORM = {
  name: "",
  contact: "",
  district: "Pandeglang",
  address: "",
<<<<<<< HEAD
  pickup: "",
=======
  pickup: "-6.3087, 106.1068",
>>>>>>> origin/main
  destination: "",
  notes: "",
};

<<<<<<< HEAD
const BACKEND_NOTICE = "Ini hanya pratinjau; pesanan belum dikirim atau disimpan. Pengiriman pesanan akan diaktifkan setelah backend order siap.";
=======
const BACKEND_NOTICE = "Zee Trika: Pilot Zona 1 Kabupaten Pandeglang (berbasis koordinat lat/lng) · Vanna Jek: Seluruh Kabupaten Pandeglang (jemput maks. 2 km, jarak antar bebas, settlement harian).";
>>>>>>> origin/main

export default function CustomerOrderPreview() {
  const [serviceId, setServiceId] = useState("setrika");
  const [form, setForm] = useState(EMPTY_FORM);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const service = SERVICES.find((item) => item.id === serviceId) || SERVICES[0];

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setError("");
  };

  const selectService = (id) => {
    setServiceId(id);
    setPreview(null);
    setError("");
  };

  const createPreview = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.contact.trim()) {
      setError("Mohon isi nama dan nomor kontak terlebih dahulu.");
      setPreview(null);
      return;
    }
    if (serviceId === "setrika" && !form.notes.trim()) {
<<<<<<< HEAD
      setError("Mohon tuliskan kebutuhan Jasa Setrika.");
=======
      setError("Mohon tuliskan kebutuhan Zee Trika.");
>>>>>>> origin/main
      setPreview(null);
      return;
    }
    if (serviceId === "jek" && (!form.pickup.trim() || !form.destination.trim())) {
      setError("Mohon isi titik penjemputan dan tujuan Vanna Jek.");
      setPreview(null);
      return;
    }

    setError("");
<<<<<<< HEAD
    setPreview({ ...form, name: form.name.trim(), contact: form.contact.trim(), service: service.name });
=======
    const pickupCoord = form.pickup.trim() || "-6.3087, 106.1068";
      const destCoord = form.destination.trim();
      setPreview({ ...form, pickup: pickupCoord, destination: destCoord, name: form.name.trim(), contact: form.contact.trim(), service: service.name });
>>>>>>> origin/main
  };

  return (
    <div className="zv-shell">
      <main className="zv-card">
        <div className="zv-card-top">
          <span className="zv-badge-pilot">Pratinjau kebutuhan pelanggan</span>
          <span className="zv-badge-zone">Kab. Pandeglang</span>
        </div>
        <h1 className="zv-heading">Kebutuhan Layanan Pelanggan</h1>
<<<<<<< HEAD
        <p className="zv-lead">Isi kebutuhan Anda untuk melihat pratinjau. Form ini tidak mengirim atau menyimpan pesanan.</p>
=======
        <p className="zv-lead">Isi kebutuhan Anda untuk melihat pratinjau. Lengkapi detail kebutuhan layanan Anda di Kabupaten Pandeglang.</p>
>>>>>>> origin/main

        <div className="zv-info-block" role="status">
          <p>{BACKEND_NOTICE}</p>
        </div>

        <div className="zv-section-label"><span>Pilih Layanan</span></div>
        <div className="zv-service-grid">
          {SERVICES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`zv-service-item ${serviceId === item.id ? "selected" : ""}`}
              onClick={() => selectService(item.id)}
              aria-pressed={serviceId === item.id}
            >
              <span className="zv-service-tag aktif">{item.status}</span>
              <div className="zv-service-name">{item.name}</div>
              <div className="zv-service-desc">Form kebutuhan dan pratinjau</div>
            </button>
          ))}
        </div>

        <form onSubmit={createPreview} noValidate>
          {error && <p className="zv-error" role="alert">{error}</p>}
          <div className="zv-field">
            <label className="zv-label" htmlFor="customer-order-name">Nama Lengkap / Panggilan <span className="zv-req">*</span></label>
            <input id="customer-order-name" className="zv-input" value={form.name} onChange={update("name")} autoComplete="name" />
          </div>
          <div className="zv-field">
            <label className="zv-label" htmlFor="customer-order-contact">Nomor Kontak <span className="zv-req">*</span></label>
            <input id="customer-order-contact" className="zv-input" type="tel" value={form.contact} onChange={update("contact")} autoComplete="tel" />
          </div>

          {serviceId === "setrika" ? (
            <>
              <div className="zv-field">
                <label className="zv-label" htmlFor="customer-order-district">Kecamatan (Kab. Pandeglang)</label>
                <select id="customer-order-district" className="zv-select" value={form.district} onChange={update("district")}>
                  {KECAMATAN.map((district) => <option key={district} value={district}>{district}</option>)}
                </select>
              </div>
              <div className="zv-field">
                <label className="zv-label" htmlFor="customer-order-address">Alamat / Patokan Lokasi</label>
                <input id="customer-order-address" className="zv-input" value={form.address} onChange={update("address")} />
              </div>
              <div className="zv-field">
                <label className="zv-label" htmlFor="customer-order-notes">Catatan Kebutuhan <span className="zv-req">*</span></label>
                <textarea id="customer-order-notes" className="zv-textarea" value={form.notes} onChange={update("notes")} placeholder="Tuliskan detail pakaian, jadwal, atau kebutuhan setrika." />
              </div>
            </>
          ) : (
            <>
              <div className="zv-field">
                <label className="zv-label" htmlFor="customer-order-pickup">Titik Penjemputan <span className="zv-req">*</span></label>
<<<<<<< HEAD
                <input id="customer-order-pickup" className="zv-input" value={form.pickup} onChange={update("pickup")} placeholder="Masukkan alamat atau koordinat" />
=======
                <input id="customer-order-pickup" className="zv-input" value={form.pickup} onChange={update("pickup")} placeholder="Titik koordinat penjemputan (cth: -6.3087, 106.1068)" />
>>>>>>> origin/main
              </div>
              <div className="zv-field">
                <label className="zv-label" htmlFor="customer-order-destination">Titik Tujuan <span className="zv-req">*</span></label>
                <input id="customer-order-destination" className="zv-input" value={form.destination} onChange={update("destination")} placeholder="Masukkan alamat atau koordinat" />
              </div>
              <div className="zv-field">
                <label className="zv-label" htmlFor="customer-order-jek-notes">Catatan Tambahan</label>
                <textarea id="customer-order-jek-notes" className="zv-textarea" value={form.notes} onChange={update("notes")} placeholder="Catatan kebutuhan (opsional)" />
              </div>
            </>
          )}

          <button type="submit" className="zv-cta">Buat Pratinjau Kebutuhan</button>
        </form>

        {preview && (
          <section className="zv-preview-box" aria-label="Pratinjau kebutuhan">
            <div className="zv-preview-head"><h2 className="zv-preview-title">Pratinjau Kebutuhan</h2></div>
            <div className="zv-preview-rows">
              <div className="zv-preview-row"><span>Layanan</span><strong>{preview.service}</strong></div>
              <div className="zv-preview-row"><span>Nama</span><strong>{preview.name}</strong></div>
              <div className="zv-preview-row"><span>Kontak</span><strong>{preview.contact}</strong></div>
              {serviceId === "setrika" ? (
                <>
<<<<<<< HEAD
                  <div className="zv-preview-row"><span>Wilayah</span><strong>Kec. {preview.district}, Pandeglang</strong></div>
=======
                  <div className="zv-preview-row"><span>Koordinat Acuan</span><strong>{preview.pickup || "-6.3087, 106.1068"}</strong></div>
>>>>>>> origin/main
                  <div className="zv-preview-row"><span>Alamat</span><strong>{preview.address.trim() || "Belum diisi"}</strong></div>
                  <div className="zv-preview-row"><span>Kebutuhan</span><strong>{preview.notes}</strong></div>
                </>
              ) : (
                <>
                  <div className="zv-preview-row"><span>Penjemputan</span><strong>{preview.pickup}</strong></div>
                  <div className="zv-preview-row"><span>Tujuan</span><strong>{preview.destination}</strong></div>
                  {preview.notes.trim() && <div className="zv-preview-row"><span>Catatan</span><strong>{preview.notes}</strong></div>}
                </>
              )}
            </div>
            <p className="zv-lead" role="status">{BACKEND_NOTICE}</p>
          </section>
        )}
      </main>
    </div>
  );
}
