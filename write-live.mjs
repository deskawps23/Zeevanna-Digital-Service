import fs from 'fs';
​const code = `import React, { useEffect, useState } from 'react';
​const FALLBACK_FEEDS = [
{
id: 'fallback-1',
tag: 'HOT LIVE',
title: 'Setrika Rapi & Wangi Zona 1',
description: 'Layanan setrika rumahan Pilot Zona 1 Pandeglang — cepat, rapi, & wangi.',
cta: 'Pesan Setrika',
wa_text: 'Halo Zeevanna, saya mau pesan layanan Setrika Zona 1',
video_url: '',
youtube_id: '',
likes: 124,
},
{
id: 'fallback-2',
tag: 'PROMO JALAN',
title: 'Antar Jemput Cepat Vanna Jek',
description: 'Tarif per jarak, jemput maks. 2 km, tujuan bebas & siap antar cepat.',
cta: 'Order Vanna Jek',
wa_text: 'Halo Zeevanna, saya mau order Vanna Jek',
video_url: '',
youtube_id: '',
likes: 89,
},
{
id: 'fallback-3',
tag: 'SLOT IKLAN',
title: 'Promosi Usaha & UMKM Lokal',
description: 'Titip promosi produk atau usaha Anda untuk tampil di etalase & siaran Desk aWW STUDIO LIVE.',
cta: 'Pasang Iklan',
wa_text: 'Halo Zeevanna, saya mau titip promosi di Desk aWW STUDIO LIVE',
video_url: '',
youtube_id: '',
likes: 56,
},
];
​function getSupabaseConfig() {
const url = import.meta.env.VITE_SUPABASE_URL || '';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
return { url: url.replace(/\/+$/, ''), anonKey };
}
​function buildWhatsAppUrl(text) {
const message = encodeURIComponent(
text || 'Halo Zeevanna Digital Service, saya ingin informasi layanan.'
);
return 'https://wa.me/6285156888940?text=' + message;
}
​export default function RuangSantaiLive({ onOpenAccount, onOpenRegister }) {
const [feeds, setFeeds] = useState(FALLBACK_FEEDS);
const [activeIndex, setActiveIndex] = useState(0);
const [likedIds, setLikedIds] = useState({});
const [drawerOpen, setDrawerOpen] = useState(false);
const [promoOpen, setPromoOpen] = useState(false);
const [storeName, setStoreName] = useState('');
const [promoText, setPromoText] = useState('');
const [copiedId, setCopiedId] = useState('');
​async function loadFeeds() {
const { url, anonKey } = getSupabaseConfig();
if (!url || !anonKey) return;
try {
const res = await fetch(`${url}/rest/v1/studio_feeds?select=*&order=created_at.desc`, {
headers: {
apikey: anonKey,
Authorization: `Bearer ${anonKey}`,
'Content-Type': 'application/json',
},
});
if (!res.ok) return;
const rows = await res.json();
if (Array.isArray(rows) && rows.length > 0) {
setFeeds(rows);
setActiveIndex(0);
}
} catch {
// tetap gunakan FALLBACK_FEEDS agar tidak blank
}
}
​useEffect(() => {
loadFeeds();
}, []);
​const currentFeed = feeds[activeIndex] || FALLBACK_FEEDS[0];
​function handleLike(feed) {
if (!feed || likedIds[feed.id]) return;
setLikedIds((prev) => ({ ...prev, [feed.id]: true }));
setFeeds((prev) =>
prev.map((item) =>
item.id === feed.id ? { ...item, likes: Number(item.likes || 0) + 1 } : item
)
);
}
​function handleShare(feed) {
const text = `${feed.title} — ${feed.description || ''} (${window.location.href})`;
if (navigator?.clipboard?.writeText) {
navigator.clipboard.writeText(text).catch(() => {});
}
setCopiedId(String(feed.id));
setTimeout(() => setCopiedId(''), 1800);
}
​function handlePrev() {
setActiveIndex((prev) => (prev === 0 ? feeds.length - 1 : prev - 1));
}
​function handleNext() {
setActiveIndex((prev) => (prev === feeds.length - 1 ? 0 : prev + 1));
}
​function handleSubmitDraft(e) {
e.preventDefault();
const store = storeName.trim() || 'Usaha Baru';
const promo = promoText.trim() || 'Titip promosi produk / layanan di Studio Live';
const msg = `Halo Zeevanna, saya mau titip jualan/promosi di Desk aWW STUDIO LIVE.\nNama Usaha: ${store}\nProduk/Promo: ${promo}`;
window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
setPromoOpen(false);
setStoreName('');
setPromoText('');
}
​return (
<div className="relative w-full h-[85vh] min-h-[600px] max-w-md mx-auto overflow-hidden rounded-3xl bg-gradient-to-b from-[#4a0e2e] via-[#260718] to-black text-white shadow-2xl border border-white/10">
{currentFeed.youtube_id ? (
<iframe
className="absolute inset-0 w-full h-full object-cover"
src={`https://www.youtube.com/embed/${encodeURIComponent(currentFeed.youtube_id)}?autoplay=1&mute=1&loop=1`}
title={currentFeed.title}
allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
allowFullScreen
/>
) : currentFeed.video_url ? (
<video
className="absolute inset-0 w-full h-full object-cover"
src={currentFeed.video_url}
autoPlay
muted
loop
playsInline
/>
) : (
<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.45),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(124,58,237,0.35),_transparent_60%)]" />
)}
​<div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/60 pointer-events-none" />
​<header className="relative z-20 flex items-center justify-between px-4 py-3.5">
<div className="flex items-center gap-2.5">
<div className="h-9 w-9 rounded-xl bg-white/95 text-[#611834] font-black flex items-center justify-center shadow">
V
</div>
<div>
<div className="flex items-center gap-1.5">
<span className="text-sm font-extrabold tracking-tight">Desk aWW</span>
<span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold tracking-wide">
<span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
LIVE
</span>
</div>
<p className="text-[10px] text-white/75">Zeevanna Studio • Pandeglang</p>
</div>
</div>
​<button
type="button"
onClick={() => setDrawerOpen(true)}
aria-label="Buka Menu"
className="h-10 w-10 rounded-full bg-black/45 hover:bg-black/65 border border-white/20 backdrop-blur flex items-center justify-center text-xl font-bold active:scale-95 transition"
>
☰
</button>
</header>
​<div className="absolute right-3.5 bottom-28 z-20 flex flex-col items-center gap-4">
<button
type="button"
onClick={() => handleLike(currentFeed)}
className="flex flex-col items-center gap-1 active:scale-90 transition"
>
<span
className={`h-11 w-11 rounded-full flex items-center justify-center text-xl border border-white/20 backdrop-blur ${
likedIds[currentFeed.id] ? 'bg-rose-600 text-white' : 'bg-black/45 text-white'
}`}
>
♥
</span>
<span className="text-[11px] font-semibold">{Number(currentFeed.likes || 0)}</span>
</button>
​<button
type="button"
onClick={() => setPromoOpen(true)}
className="flex flex-col items-center gap-1 active:scale-90 transition"
>
<span className="h-11 w-11 rounded-full bg-black/45 border border-white/20 backdrop-blur flex items-center justify-center text-lg">
＋
</span>
<span className="text-[11px] font-semibold">Titip</span>
</button>
​<button
type="button"
onClick={() => handleShare(currentFeed)}
className="flex flex-col items-center gap-1 active:scale-90 transition"
>
<span className="h-11 w-11 rounded-full bg-black/45 border border-white/20 backdrop-blur flex items-center justify-center text-lg">
↗
</span>
<span className="text-[11px] font-semibold">
{copiedId === String(currentFeed.id) ? 'OK' : 'Share'}
</span>
</button>
</div>
​<div className="absolute bottom-0 left-0 right-0 z-20 p-5 pr-20 space-y-3">
<div className="flex items-center gap-2">
<span className="rounded-full bg-white/20 backdrop-blur px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase">
{currentFeed.tag || 'PROMO'} • {activeIndex + 1}/{feeds.length}
</span>
</div>
​<div>
<h2 className="text-xl font-extrabold leading-snug">{currentFeed.title}</h2>
<p className="mt-1 text-xs text-white/85 leading-relaxed line-clamp-2">
{currentFeed.description}
</p>
</div>
​<div className="flex items-center gap-2.5 pt-1">
<a
href={buildWhatsAppUrl(currentFeed.wa_text || currentFeed.title)}
target="_blank"
rel="noopener noreferrer"
className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-fuchsia-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-lg active:scale-95 transition"
>
{currentFeed.cta || 'Pesan Sekarang'} →
</a>
​{feeds.length > 1 && (
<div className="flex items-center gap-1.5">
<button
type="button"
onClick={handlePrev}
className="h-9 w-9 rounded-full bg-black/50 border border-white/20 text-xs font-bold"
>
↑
</button>
<button
type="button"
onClick={handleNext}
className="h-9 w-9 rounded-full bg-black/50 border border-white/20 text-xs font-bold"
>
↓
</button>
</div>
)}
</div>
</div>
​{drawerOpen && (
<div className="absolute inset-0 z-40 flex justify-end bg-black/60 backdrop-blur-sm">
<div className="w-[82%] max-w-xs h-full bg-[#1a0a12] border-l border-white/15 p-5 flex flex-col justify-between shadow-2xl">
<div className="space-y-5">
<div className="flex items-center justify-between border-b border-white/10 pb-3">
<div>
<h3 className="text-base font-extrabold text-white">Menu Zeevanna</h3>
<p className="text-[11px] text-white/60">Akun, Pendaftaran & Pembayaran</p>
</div>
<button
type="button"
onClick={() => setDrawerOpen(false)}
className="h-8 w-8 rounded-full bg-white/10 text-white font-bold"
>
✕
</button>
</div>
​<nav className="space-y-2.5">
<button
type="button"
onClick={() => {
setDrawerOpen(false);
if (onOpenRegister) onOpenRegister();
else window.open(buildWhatsAppUrl('Halo Zeevanna, saya mau Daftar Akun Pelanggan.'), '_blank');
}}
className="w-full text-left rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 px-4 py-3 text-sm font-bold text-white shadow"
>
Daftar / Masuk Akun
</button>
​<button
type="button"
onClick={() => {
setDrawerOpen(false);
if (onOpenAccount) onOpenAccount();
else window.open(buildWhatsAppUrl('Halo Zeevanna, saya mau cek Vanna Pay / Pembayaran.'), '_blank');
}}
className="w-full text-left rounded-2xl bg-white/10 hover:bg-white/15 px-4 py-3 text-sm font-semibold text-white"
>
Vanna Pay & Pembayaran
</button>
​<button
type="button"
onClick={() => {
setDrawerOpen(false);
setPromoOpen(true);
}}
className="w-full text-left rounded-2xl bg-white/10 hover:bg-white/15 px-4 py-3 text-sm font-semibold text-white"
>
Titip Jualan / Pasang Iklan
</button>
​<a
href={buildWhatsAppUrl('Halo Zeevanna, saya butuh bantuan layanan.')}
target="_blank"
rel="noopener noreferrer"
className="block w-full text-left rounded-2xl bg-white/5 hover:bg-white/10 px-4 py-3 text-sm font-semibold text-white/90"
>
Bantuan Admin (WhatsApp)
</a>
</nav>
</div>
​<p className="text-[10px] text-white/45 text-center">
Zeevanna Digital & Service • ASAS Group
</p>
</div>
</div>
)}
​{promoOpen && (
<div className="absolute inset-0 z-50 flex items-end bg-black/70 backdrop-blur-sm p-4">
<form
onSubmit={handleSubmitDraft}
className="w-full rounded-3xl bg-white text-zinc-900 p-5 space-y-3 shadow-2xl"
>
<div className="flex items-center justify-between">
<h4 className="text-base font-extrabold">Titip Jualan di Studio Live</h4>
<button
type="button"
onClick={() => setPromoOpen(false)}
className="text-sm font-bold text-zinc-500"
>
✕
</button>
</div>
​<input
type="text"
value={storeName}
onChange={(e) => setStoreName(e.target.value)}
placeholder="Nama toko / usaha / brand"
className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none"
/>
<input
type="text"
value={promoText}
onChange={(e) => setPromoText(e.target.value)}
placeholder="Produk atau promo yang ingin dijual"
className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none"
/>
<button
type="submit"
className="w-full rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 py-3 text-sm font-bold text-white shadow"
>
Kirim Draft via WhatsApp
</button>
</form>
</div>
)}
</div>
);
}
`;
​fs.mkdirSync('src/components', { recursive: true });
fs.writeFileSync('src/components/RuangSantaiLive.jsx', code);
console.log('Selesai menulis src/components/RuangSantaiLive.jsx');
