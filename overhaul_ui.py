import os

file_path = "src/components/PublicLanding.jsx"

# Template React baru yang jauh lebih bersih, padat, dan App-like
new_jsx = """import React from 'react';
import './role-apps.css'; // Pastikan path CSS ini benar

export default function PublicLanding() {
  return (
    <div className="zv-app-container" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
      {/* HEADER: Ringkas, seperti App */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: '#fff', borderBottom: '1px solid #eee' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: '#8d2948', borderRadius: '10px', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' }}>Z</div>
          <div>
            <h1 style={{ fontSize: '16px', margin: 0, color: '#8d2948', fontWeight: 'bold' }}>Zeevanna</h1>
            <p style={{ fontSize: '12px', margin: 0, color: '#666' }}>Digital & Service</p>
          </div>
        </div>
        <button style={{ padding: '8px 16px', backgroundColor: '#8d2948', color: 'white', border: 'none', borderRadius: '20px', fontWeight: 'bold', fontSize: '12px' }}>Masuk</button>
      </header>

      {/* BANNER PROMO (Gaya Smartfren) */}
      <div style={{ padding: '16px' }}>
        <div style={{ backgroundColor: '#8d2948', borderRadius: '16px', padding: '20px', color: 'white', position: 'relative', overflow: 'hidden' }}>
          <h2 style={{ fontSize: '18px', margin: '0 0 8px 0' }}>Layanan Lokal, Terasa Lebih Dekat</h2>
          <p style={{ fontSize: '12px', margin: '0 0 16px 0', opacity: 0.9 }}>Jelajahi layanan Zeevanna di Kabupaten Pandeglang.</p>
          <button style={{ padding: '8px 16px', backgroundColor: 'white', color: '#8d2948', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' }}>Lihat Katalog</button>
        </div>
      </div>

      {/* MENU ICON GRID (Seperti Menu Smartfren) */}
      <div style={{ padding: '0 16px', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '14px', color: '#333', marginBottom: '12px' }}>Akses Cepat</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', textAlign: 'center' }}>
          
          <div style={{ width: '23%', backgroundColor: 'white', padding: '12px 0', borderRadius: '12px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🧺</div>
            <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#333' }}>Setrika</div>
          </div>

          <div style={{ width: '23%', backgroundColor: 'white', padding: '12px 0', borderRadius: '12px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🛵</div>
            <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#333' }}>Jek</div>
          </div>

          <div style={{ width: '23%', backgroundColor: 'white', padding: '12px 0', borderRadius: '12px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🧼</div>
            <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#333' }}>Laundry</div>
          </div>

          <div style={{ width: '23%', backgroundColor: 'white', padding: '12px 0', borderRadius: '12px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🤝</div>
            <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#333' }}>Mitra</div>
          </div>

        </div>
      </div>

      {/* KARTU LAYANAN (Lebih ringkas) */}
      <div style={{ padding: '0 16px' }}>
        <h3 style={{ fontSize: '14px', color: '#333', marginBottom: '12px' }}>Layanan Tersedia</h3>
        
        {/* Card 1 */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '16px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <div>
            <span style={{ fontSize: '10px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '4px 8px', borderRadius: '10px', fontWeight: 'bold' }}>Aktif</span>
            <h4 style={{ margin: '8px 0 4px 0', fontSize: '15px', color: '#8d2948' }}>Jasa Setrika</h4>
            <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Rp 5.000/kg</p>
          </div>
          <button style={{ padding: '8px 16px', backgroundColor: '#8d2948', color: 'white', border: 'none', borderRadius: '8px', fontSize: '12px' }}>Pesan</button>
        </div>

        {/* Card 2 */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <div>
            <span style={{ fontSize: '10px', backgroundColor: '#fce4ec', color: '#c2185b', padding: '4px 8px', borderRadius: '10px', fontWeight: 'bold' }}>Pratinjau</span>
            <h4 style={{ margin: '8px 0 4px 0', fontSize: '15px', color: '#8d2948' }}>Zeevanna Jek</h4>
            <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Layanan perjalanan</p>
          </div>
          <button style={{ padding: '8px 16px', backgroundColor: 'white', color: '#8d2948', border: '1px solid #8d2948', borderRadius: '8px', fontSize: '12px' }}>Detail</button>
        </div>
      </div>

      {/* Spacer untuk footer */}
      <div style={{ height: '40px' }}></div>
    </div>
  );
}
"""

try:
    with open(file_path, "w", encoding="utf-8") as file:
        file.write(new_jsx)
    print(f"✅ [SUKSES] Struktur UI {file_path} berhasil dirombak menjadi App-like!")
    print("Silakan jalankan 'npm run build' dan deploy.")
except Exception as e:
    print(f"❌ [ERROR] Gagal merombak file: {e}")
