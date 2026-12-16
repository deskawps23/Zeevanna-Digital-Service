import AiAutoAuditPanel from "./AiAutoAuditPanel.jsx";
import React, { useState } from 'react';

export default function PortalLayananZeevanna({

  const handleLogoutAction = () => {
    try {
      if (typeof logout === "function") logout();
      else if (typeof onLogout === "function") onLogout();
    } catch (_) {}
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (_) {}
    window.location.reload();
  };

  onSelectLayanan,
  onBukaTab,
  onCatatMinat,
}) {
  const [filter, setFilter] = useState('semua');

  const layananList = [
    {
      id: 'jasa-setrika',
      badge: 'AKTIF • PILOT ZONA 1',
      judul: 'Zee Trika',
      subjudul: 'Kabupaten Pandeglang • Rp 5.000/kg',
      deskripsi:
        'Pola pemesanan & format isian cepat layanan setrika rapi, higienis, lipat rapi atau gantung, serta antar-jemput tepat waktu di Pilot Zona 1 Kab. Pandeglang.',
      gambar: '/images/service_laundry_setrika_1796214732360.jpg',
      status: 'aktif',
      tombol: 'Pesan Zee Trika →',
      aksi: () => {
        if (onSelectLayanan) onSelectLayanan('Zee Trika');
        if (onBukaTab) onBukaTab('kebutuhan');
        const el = document.getElementById('form-kebutuhan-pelanggan');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'zeevanna-jek',
      badge: 'OJEK ONLINE • KAB. PANDEGLANG',
      judul: 'Vanna Jek',
      subjudul: 'Tarif Per Jarak/Koordinat • Settlement Harian',
      deskripsi:
        'Layanan ojek & antar-jemput lokal Kabupaten Pandeglang dengan perhitungan tarif transparan berbasis titik koordinat/jarak serta settlement harian untuk mitra.',
      gambar: '/images/service_jek_burgundy_1796215031023.jpg',
      status: 'aktif',
      tombol: 'Buka Vanna Jek →',
      aksi: () => {
        if (onBukaTab) onBukaTab('jek');
      },
    },
    {
      id: 'digital-ruang-santai',
      badge: 'EKOSISTEM DIGITAL & PRATINJAU',
      judul: 'Digital Desk, Laundry & Ruang Santai',
      subjudul: 'Layanan Bertahap & Radio Komunitas',
      deskripsi:
        'Akses layanan digital, pendaftaran mitra, Ruang Santai & Deskawps Radio, serta pratinjau persiapan operasional Laundry & Cleaning Service.',
      gambar: '/images/service_digital_desk_1796214733792.jpg',
      status: 'preview',
      tombol: 'Buka Ruang Santai →',
      aksi: () => {
        if (onBukaTab) onBukaTab('santai');
      },
    },
  ];

  const filtered =
    filter === 'semua'
      ? layananList
      : layananList.filter((item) => item.status === filter);

  return (
    <section
      style={{
        background:
          'linear-gradient(145deg, #fcfaf2 0%, #f8eef4 55%, #f3edf7 100%)',
        border: '1px solid #e5d4dc',
        borderRadius: '20px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 10px 28px rgba(128, 0, 32, 0.08)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <div className="zv-portal-intro">
          <span
            className="zv-portal-pilot-badge"
            style={{
              display: 'inline-block',
              background: '#800020',
              color: '#fcfaf2',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              padding: '4px 10px',
              borderRadius: '999px',
              marginBottom: '6px',
            }}
          >
            PILOT ZONA 1 • KABUPATEN PANDEGLANG
          </span>
          <div className="zv-marquee-wrap" aria-label="Zeevanna Digital & Service">
            <div className="zv-marquee-track">
              <span className="zv-marquee-item">✦ Zeevanna Digital &amp; Service</span>
              <span className="zv-marquee-item">✦ Zeevanna Digital &amp; Service</span>
            </div>
          </div>
      <div style={{ marginTop: "10px", marginBottom: "14px" }}>
        <AiAutoAuditPanel role="customer" user={user} profile={profileState || profile || {}} activeTab={activeTab || "akun"} />
      </div>

          <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#5c5560' }}>
            Fokus peluncuran publik Zee Trika &amp; Vanna Jek, lengkap dengan
            format isian pelanggan terintegrasi.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', width: '100%', justifyContent: 'center' }}>
          {[
            { key: 'semua', label: 'Semua Layanan' },
            { key: 'aktif', label: 'Aktif Berjalan' },
            { key: 'preview', label: 'Ekosistem & Pratinjau' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              style={{
                padding: '7px 14px',
                borderRadius: '999px',
                border:
                  filter === tab.key
                    ? '1px solid #800020'
                    : '1px solid #d8c6cf',
                background: filter === tab.key ? '#800020' : '#fcfaf2',
                color: filter === tab.key ? '#fcfaf2' : '#4a0416',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        {filtered.map((item) => (
          <article
            key={item.id}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid #eadbe2',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 4px 14px rgba(74, 4, 22, 0.05)',
            }}
          >
            <div
              style={{
                position: 'relative',
                height: '168px',
                background: '#f3e8ee',
              }}
            >
              <img
                src={item.gambar}
                alt={item.judul}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  background:
                    item.status === 'aktif'
                      ? 'rgba(128, 0, 32, 0.92)'
                      : 'rgba(88, 66, 94, 0.92)',
                  color: '#fcfaf2',
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '4px 9px',
                  borderRadius: '999px',
                }}
              >
                {item.badge}
              </span>
            </div>

            <div
              style={{
                padding: '14px 16px 16px',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1,
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3
                  style={{
                    margin: '0 0 4px',
                    fontSize: '17px',
                    fontWeight: 800,
                    color: '#4a0416',
                  }}
                >
                  {item.judul}
                </h3>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#9c2747',
                    marginBottom: '8px',
                  }}
                >
                  {item.subjudul}
                </div>
                <p
                  style={{
                    margin: '0 0 14px',
                    fontSize: '13px',
                    lineHeight: 1.45,
                    color: '#4f4a54',
                  }}
                >
                  {item.deskripsi}
                </p>
              </div>

              <button
                type="button"
                onClick={item.aksi}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  background:
                    item.status === 'aktif'
                      ? 'linear-gradient(90deg, #800020 0%, #a31638 100%)'
                      : '#f7dbe3',
                  color: item.status === 'aktif' ? '#fcfaf2' : '#6b0822',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                {item.tombol}
              </button>
            </div>
          </article>
        ))}
      </div>

      {onCatatMinat && (
        <div
          style={{
            marginTop: '14px',
            paddingTop: '12px',
            borderTop: '1px dashed #dfcad4',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            fontSize: '12px',
            color: '#5c5560',
          }}
        >
          <span>
            <strong>Tahap Persiapan:</strong> Laundry &amp; Cleaning Service
            segera menyusul setelah Pilot Zona 1 stabil.
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => onCatatMinat('Laundry')}
              style={{
                background: '#fcfaf2',
                border: '1px solid #c99fb0',
                color: '#800020',
                borderRadius: '999px',
                padding: '4px 10px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              + Minat Laundry
            </button>
            <button
              type="button"
              onClick={() => onCatatMinat('Cleaning Service')}
              style={{
                background: '#fcfaf2',
                border: '1px solid #c99fb0',
                color: '#800020',
                borderRadius: '999px',
                padding: '4px 10px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              + Minat Cleaning Service
            </button>
          </div>
        
      <div style={{ marginTop: "16px", marginBottom: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
        
        <button
          type="button"
          className="zv-logout-btn"
          onClick={handleLogoutAction}
          style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: "12px",
            border: "1px solid #8f1d38",
            background: "#fff5f7",
            color: "#8f1d38",
            fontWeight: 700,
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Log out
        </button>
      </div>
</div>
      )}
    </section>
  );
}
