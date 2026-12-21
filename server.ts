import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Gunakan URL & publishable key publik proyek zeevanna-studio saja (tidak pernah memakai secret key).
const PREVIEW_SUPABASE_URL = 'https://czwatkliqgjzzyffmwsd.supabase.co';
const PREVIEW_SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_ZudJCe4wev2Em49w1Hdr4w_xchRPlgY';

function cleanValue(raw: string | undefined): string {
  if (!raw) return '';
  return raw.trim().replace(/^['"]|['"]$/g, '').replace(/\/+$/, '');
}

function getSupabasePublicConfig(): { url: string; publishableKey: string } {
  const envUrl =
    cleanValue(process.env.SUPABASE_URL) ||
    cleanValue(process.env.VITE_SUPABASE_URL) ||
    cleanValue(process.env.NEXT_PUBLIC_SUPABASE_URL);

  let resolvedUrl = PREVIEW_SUPABASE_URL;
  if (envUrl) {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:') {
        resolvedUrl = parsed.origin;
      }
    } catch {
      resolvedUrl = PREVIEW_SUPABASE_URL;
    }
  }

  const candidateKeys = [
    cleanValue(process.env.SUPABASE_PUBLISHABLE_KEY),
    cleanValue(process.env.VITE_SUPABASE_ANON_KEY),
    cleanValue(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
  ].filter(
    (k) =>
      k &&
      !/^sb_secret_/i.test(k) &&
      ((/^sb_publishable_[A-Za-z0-9_-]+$/.test(k) && k.length >= 40) ||
        (/^eyJ/i.test(k) && k.split('.').length === 3 && k.length >= 80))
  );

  return {
    url: resolvedUrl,
    publishableKey: candidateKeys[0] || PREVIEW_SUPABASE_PUBLISHABLE_KEY,
  };
}

interface VerifiedAdmin {
  userId: string;
  email: string;
  role: string;
  fullName: string;
}

async function verifySuperAdminBearer(
  authHeader: string | undefined
): Promise<{ ok: true; admin: VerifiedAdmin } | { ok: false; status: number; message: string }> {
  if (!authHeader || !/^Bearer\s+/i.test(authHeader)) {
    return {
      ok: false,
      status: 401,
      message: 'Sesi Super Admin diperlukan. Silakan masuk terlebih dahulu.',
    };
  }

  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!token || token.length < 20) {
    return {
      ok: false,
      status: 401,
      message: 'Token sesi tidak valid. Silakan masuk ulang sebagai Super Admin.',
    };
  }

  const { url, publishableKey } = getSupabasePublicConfig();

  try {
    const userRes = await fetch(`${url}/auth/v1/user`, {
      method: 'GET',
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${token}`,
      },
    });

    if (!userRes.ok) {
      return {
        ok: false,
        status: 401,
        message: 'Sesi Supabase tidak valid atau sudah berakhir. Silakan masuk ulang.',
      };
    }

    const userData = (await userRes.json()) as { id?: string; email?: string };
    if (!userData.id) {
      return {
        ok: false,
        status: 401,
        message: 'Identitas pengguna Supabase tidak ditemukan.',
      };
    }

    const encodedId = encodeURIComponent(userData.id);
    const profileRes = await fetch(
      `${url}/rest/v1/zeevanna_profiles?select=role,full_name&user_id=eq.${encodedId}&limit=1`,
      {
        method: 'GET',
        headers: {
          apikey: publishableKey,
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      }
    );

    if (!profileRes.ok) {
      return {
        ok: false,
        status: 403,
        message: 'Gagal memverifikasi peran di tabel zeevanna_profiles.',
      };
    }

    const profiles = (await profileRes.json()) as Array<{
      role?: string;
      full_name?: string;
    }>;
    const profile = profiles[0];

    if (!profile || profile.role !== 'super_admin') {
      return {
        ok: false,
        status: 403,
        message: 'AI Asisten Manajemen eksklusif untuk peran terverifikasi super_admin.',
      };
    }

    return {
      ok: true,
      admin: {
        userId: userData.id,
        email: userData.email || '',
        role: profile.role,
        fullName: profile.full_name || userData.email || 'Super Admin',
      },
    };
  } catch {
    return {
      ok: false,
      status: 503,
      message: 'Tidak dapat menghubungi layanan verifikasi Supabase saat ini.',
    };
  }
}

interface OperationalSnapshot {
  zoneArea?: string;
  operatingHours?: string;
  settlementType?: string;
  activeUnitsCount?: number;
  upcomingUnitsCount?: number;
  activeUnits?: string[];
  upcomingUnits?: string[];
  bookingsCount?: number;
  bookingsEstimatedTotal?: number;
  recentBookingCodes?: string[];
  interestsCount?: number;
  umkmAdsCount?: number;
  pendingUmkmAds?: string[];
  unreadNotificationsCount?: number;
}

function sanitizeSnapshot(raw: unknown): OperationalSnapshot {
  if (!raw || typeof raw !== 'object') return {};
  const src = raw as Record<string, unknown>;
  const safeStr = (val: unknown, max = 120) =>
    typeof val === 'string' ? val.trim().slice(0, max) : undefined;
  const safeNum = (val: unknown) =>
    typeof val === 'number' && Number.isFinite(val) && val >= 0 ? Math.round(val) : 0;
  const safeList = (val: unknown, maxItems = 12, maxLen = 80) =>
    Array.isArray(val)
      ? val
          .filter((item): item is string => typeof item === 'string')
          .slice(0, maxItems)
          .map((item) => item.trim().slice(0, maxLen))
          .filter(Boolean)
      : [];

  return {
    zoneArea: safeStr(src.zoneArea) || 'Pilot Zona 1 Kab. Pandeglang',
    operatingHours: safeStr(src.operatingHours) || '06.00 – 22.00 WIB',
    settlementType: safeStr(src.settlementType) || 'harian',
    activeUnitsCount: safeNum(src.activeUnitsCount),
    upcomingUnitsCount: safeNum(src.upcomingUnitsCount),
    activeUnits: safeList(src.activeUnits),
    upcomingUnits: safeList(src.upcomingUnits),
    bookingsCount: safeNum(src.bookingsCount),
    bookingsEstimatedTotal: safeNum(src.bookingsEstimatedTotal),
    recentBookingCodes: safeList(src.recentBookingCodes, 10, 32),
    interestsCount: safeNum(src.interestsCount),
    umkmAdsCount: safeNum(src.umkmAdsCount),
    pendingUmkmAds: safeList(src.pendingUmkmAds, 8, 100),
    unreadNotificationsCount: safeNum(src.unreadNotificationsCount),
  };
}

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const SYSTEM_INSTRUCTION = [
  'Anda adalah AI Asisten Manajemen internal untuk Super Admin "Zeevanna Digital & Service" (deskawpsid.web.app).',
  'Gunakan Bahasa Indonesia yang ringkas, profesional, praktis, dan terstruktur dengan poin yang mudah dibaca.',
  'Aturan penamaan wajib: selalu sebut "Vanna Jek" (bukan "Zeevanna Jek") dan "Zee Trika" / "Zee Trika (Setrika)" (tanpa istilah "Setrika Uap").',
  'Konteks operasional tetap: Pilot Zona 1 Kab. Pandeglang, jam operasional 06.00 – 22.00 WIB, settlement harian.',
  'Status layanan: 8 unit aktif (Vanna Jek, Zee Trika, Jasa Pijat / Massage, Bi RApi, Lainufa Radio / Ruang Santai, Lari Sambil Belanja, Gasha Nitip, Iam Pay) dan 1 unit tahap persiapan (Jasa Laundry / Be Laundry).',
  'Jangan pernah mengarang atau mencantumkan persentase bagi hasil rahasia (zeevanna_revenue_shares) dalam draf arahan publik maupun komunikasi ke pelanggan/mitra.',
  'Fokus membantu: ringkasan operasional, tindak lanjut pesanan ZVN-..., evaluasi minat layanan, kurasi iklan UMKM, dan draf arahan operasional.',
  'Jaga jawaban tetap ringkas (maksimal sekitar 220 kata) kecuali diminta rincian lebih dalam.',
].join(' ');

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/admin/assistant', async (req: Request, res: Response) => {
    const authResult = await verifySuperAdminBearer(req.headers.authorization);
    if (!authResult.ok) {
      res.status(authResult.status).json({ error: authResult.message });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error:
          'Layanan AI Asisten Manajemen belum aktif karena GEMINI_API_KEY belum tersedia di pengaturan server.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      prompt?: unknown;
      snapshot?: unknown;
      history?: unknown;
    };

    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    if (prompt.length < 2 || prompt.length > 2000) {
      res.status(400).json({
        error: 'Masukkan pertanyaan atau instruksi antara 2 hingga 2.000 karakter.',
      });
      return;
    }

    const snapshot = sanitizeSnapshot(body.snapshot);
    const historyItems = Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .filter(
            (item): item is { role: 'user' | 'assistant'; text: string } =>
              Boolean(item) &&
              typeof item === 'object' &&
              ((item as { role?: unknown }).role === 'user' ||
                (item as { role?: unknown }).role === 'assistant') &&
              typeof (item as { text?: unknown }).text === 'string'
          )
          .map((item) => ({
            role: item.role,
            text: item.text.trim().slice(0, 600),
          }))
      : [];

    const contextBlock = [
      `Admin aktif: ${authResult.admin.fullName} (super_admin)`,
      'Ringkasan data operasional saat ini:',
      JSON.stringify(snapshot),
      historyItems.length > 0
        ? `Riwayat percakapan singkat:\n${historyItems
            .map((m) => `${m.role === 'user' ? 'Admin' : 'Asisten'}: ${m.text}`)
            .join('\n')}`
        : '',
      `Permintaan Admin terbaru:\n${prompt}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: contextBlock,
        system_instruction: SYSTEM_INSTRUCTION,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'AI Asisten tidak mengembalikan teks jawaban. Silakan coba ulangi permintaan.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: number }).status)
          : 500;
      if (status === 429) {
        res.status(429).json({
          error: 'Batas permintaan AI sementara tercapai. Silakan coba beberapa saat lagi.',
        });
        return;
      }
      if (status === 401 || status === 403) {
        res.status(status).json({
          error: 'Akses layanan AI ditolak. Periksa pengaturan kunci API pada Settings > Secrets.',
        });
        return;
      }
      res.status(500).json({
        error: 'Terjadi kendala saat memproses permintaan AI Asisten Manajemen.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build belum tersedia.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Zeevanna server berjalan pada http://localhost:${PORT}`);
  });
}

void startServer();
