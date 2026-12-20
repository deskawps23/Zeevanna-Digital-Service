import { OrderChatBox } from './OrderChatBox';
import React, { useEffect, useState } from 'react';
import { MapPin, Navigation, RefreshCw, Clock, CheckCircle2, LocateFixed } from 'lucide-react';
import {
  buildPickupTrackingMapsUrl,
  extractCoordsPair,
  readLocalSyncedBookings,
  updateBookingPartnerTracking,
  type SyncedBooking,
} from '../lib/bookingSync';

export function MitraOrderBoard() {
  const [orders, setOrders] = useState<SyncedBooking[]>([]);
  const [trackingNotice, setTrackingNotice] = useState<string>('');

  const loadOrders = () => {
    setOrders(readLocalSyncedBookings());
  };

  useEffect(() => {
    loadOrders();
    const onStorage = () => loadOrders();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleStartPickup = (order: SyncedBooking) => {
    const code = order.booking_code;
    if (!code) return;

    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = `${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`;
          const updated = updateBookingPartnerTracking(code, {
            status: 'menuju_jemput',
            partner_coords: coords,
          });
          setOrders(updated);
          setTrackingNotice(`Posisi mitra diperbarui (${coords}) untuk order ${code} — status: menuju_jemput.`);
        },
        () => {
          const fallbackCoords = order.pickup_coords || '-6.308500,106.106800';
          const updated = updateBookingPartnerTracking(code, {
            status: 'menuju_jemput',
            partner_coords: fallbackCoords,
          });
          setOrders(updated);
          setTrackingNotice(`Status order ${code} diubah menjadi menuju_jemput (gunakan koordinat acuan ${fallbackCoords}).`);
        },
        { enableHighAccuracy: true, timeout: 7000 }
      );
    } else {
      const updated = updateBookingPartnerTracking(code, {
        status: 'menuju_jemput',
      });
      setOrders(updated);
      setTrackingNotice(`Status order ${code} diubah menjadi menuju_jemput.`);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 text-[#fff8fa]">
      <div className="rounded-2xl bg-[#260612] border border-[#5d1830] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#491225] pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#ff9bb8] font-semibold">
              Sinkronisasi Order Pelanggan · Pantauan Jemput &amp; Tujuan
            </p>
            <h2 className="text-lg sm:text-xl font-bold mt-1">
              Antrean Penjemputan &amp; Tujuan Mitra
            </h2>
          </div>
          <button
            type="button"
            onClick={loadOrders}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#380b1c] hover:bg-[#4c0f26] border border-[#6e1c38] text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#ff9bb8]" />
            Muat Ulang Order
          </button>
        </div>

        {trackingNotice && (
          <div className="rounded-xl bg-[#380b1c] border border-[#7c2040] px-4 py-2.5 text-xs text-[#ffe3ec]">
            {trackingNotice}
          </div>
        )}

        {orders.length === 0 ? (
          <div className="rounded-xl bg-[#1d040d] border border-[#52152b] p-5 text-sm text-[#e6cbd4]">
            Belum ada order tersinkron di perangkat ini. Buat satu pesanan di <strong>Halaman Pelanggan</strong> untuk langsung melihat kode booking, titik penjemputan, dan tautan rute tujuan di sini.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {orders.slice(0, 10).map((order, idx) => {
              const extracted = extractCoordsPair(order.address_or_route);
              const pickup = order.pickup_coords || extracted.pickup || 'Belum ditentukan';
              const dropoff = order.dropoff_coords || extracted.dropoff || 'Sesuai alamat tujuan';
              const mapsUrl = buildPickupTrackingMapsUrl(order);

              return (
                <article
                  key={order.booking_code || idx}
                  className="rounded-xl bg-[#1d040d] border border-[#54152c] p-4 space-y-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-[#ff9bb8] text-sm">
                      {order.booking_code || `ZVN-${idx + 1}`}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#3b0c1d] border border-[#6e1c38] uppercase text-[10px] font-semibold">
                      <CheckCircle2 className="w-3 h-3 text-[#ff9bb8]" />
                      {order.status || 'active'}
                    </span>
                  </div>

                  <div className="space-y-1 text-[#f3dce3]">
                    <div className="font-semibold text-sm text-[#fff8fa]">
                      {order.service_category || 'Layanan Zeevanna'}
                    </div>
                    {order.customer_name && (
                      <div>Pelanggan: <strong>{order.customer_name}</strong></div>
                    )}
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#ff9bb8] shrink-0 mt-0.5" />
                      <span><strong>Jemput:</strong> {pickup}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-[#ff9bb8] shrink-0 mt-0.5" />
                      <span><strong>Tujuan:</strong> {dropoff}</span>
                    </div>
                    {order.partner_coords && (
                      <div className="flex items-start gap-1.5 text-[#ff9bb8]">
                        <LocateFixed className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span><strong>Posisi Mitra:</strong> {order.partner_coords}</span>
                      </div>
                    )}
                    {order.address_or_route && (
                      <div className="text-[#d9b8c3] leading-relaxed">
                        Rute / Alamat: {order.address_or_route}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#421022]">
                    <span className="inline-flex items-center gap-1 text-[#f3b6c8]">
                      <Clock className="w-3.5 h-3.5" />
                      {order.distance_km ? `${order.distance_km} km · ` : ''}Settlement Harian
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartPickup(order)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#380b1c] hover:bg-[#4c0f26] border border-[#6e1c38] text-white font-semibold cursor-pointer"
                      >
                        <LocateFixed className="w-3.5 h-3.5 text-[#ff9bb8]" />
                        Mulai Jemput
                      </button>
                      <OrderChatBox
                        bookingCode={order.booking_code || `ZVN-${idx + 1}`}
                        activeRole="partner"
                        routeSummary={order.address_or_route}
                        statusLabel={order.status || 'active'}
                      />
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e13d73] hover:bg-[#f04f84] text-white font-semibold"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        Peta Jemput
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
