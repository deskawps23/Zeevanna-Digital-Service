import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import {
  isSupabaseConfigured,
  signInWithZeevanna,
  signUpWithZeevanna,
} from '../lib/supabaseClient';
import type {
  AccountRole,
  AuthSession,
  PublicAccountRole,
} from '../types/zeevanna';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: (session: AuthSession) => void;
}

const PUBLIC_ROLE_OPTIONS: { id: PublicAccountRole; label: string; desc: string }[] = [
  { id: 'pelanggan', label: 'Pelanggan', desc: 'Riwayat estimasi & kode booking' },
  { id: 'mitra', label: 'Mitra', desc: 'Workspace & settlement harian' },
  { id: 'penyedia', label: 'Penyedia Layanan', desc: 'Pengelolaan unit layanan aktif' },
];

const SIGN_IN_ROLE_OPTIONS: { id: AccountRole; label: string; desc: string }[] = [
  ...PUBLIC_ROLE_OPTIONS,
  { id: 'super_admin', label: 'Big Data Super Admin', desc: 'Verifikasi peran melalui zeevanna_profiles' },
  { id: 'cfo', label: 'CFO', desc: 'Akses laporan keuangan & bagi hasil terverifikasi' },
];

export function AuthModal({ open, onClose, onAuthenticated }: AuthModalProps) {
  const [mode, setMode] = useState<'masuk' | 'daftar'>('masuk');
  const [role, setRole] = useState<AccountRole>('pelanggan');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const roleList = mode === 'daftar' ? PUBLIC_ROLE_OPTIONS : SIGN_IN_ROLE_OPTIONS;

  const handleModeChange = (nextMode: 'masuk' | 'daftar') => {
    setMode(nextMode);
    setError('');
    setNotice('');
    if (nextMode === 'daftar' && (role === 'super_admin' || role === 'cfo')) {
      setRole('pelanggan');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (mode === 'daftar' && trimmedName.length < 2) {
      setError('Masukkan nama lengkap minimal 2 karakter.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter.');
      return;
    }

    setError('');
    setNotice('');
    setSubmitting(true);

    if (mode === 'daftar') {
      const publicRole: PublicAccountRole =
        role === 'mitra' || role === 'penyedia' ? role : 'pelanggan';
      const result = await signUpWithZeevanna({
        name: trimmedName,
        email: trimmedEmail,
        password,
        role: publicRole,
      });
      setSubmitting(false);

      if (result.error) {
        setError(result.error);
        return;
      }
      if (result.notice) {
        setNotice(result.notice);
      }
      if (result.session) {
        onAuthenticated(result.session);
        setPassword('');
        onClose();
      }
      return;
    }

    const result = await signInWithZeevanna({
      email: trimmedEmail,
      password,
      selectedRole: role,
    });
    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }
    if (result.session) {
      onAuthenticated(result.session);
      setPassword('');
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Daftar atau Masuk Akun Zeevanna"
    >
      <div
        className="fixed inset-0 bg-[#120208]/80 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md max-h-[90vh] overflow-y-auto bg-[#240611] border border-[#55162b] rounded-2xl p-6 sm:p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-medium text-[#f48fb1] mb-1">
              Zeevanna · {isSupabaseConfigured ? 'Supabase Auth' : 'Mode Fallback Lokal'}
            </p>
            <h2 className="font-display text-xl font-bold text-[#f6e7cb]">
              {mode === 'masuk' ? 'Masuk ke Akun' : 'Daftar Akun Baru'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Tutup modal akun"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#55162b] bg-[#2f0916] text-[#f8ecec] hover:bg-[#3b0a1a] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switch */}
        <div
          role="tablist"
          aria-label="Pilih masuk atau daftar"
          className="grid grid-cols-2 gap-1 p-1 bg-[#1c050d] border border-[#55162b] rounded-lg mb-5"
        >
          {[
            { id: 'masuk' as const, label: 'Masuk' },
            { id: 'daftar' as const, label: 'Daftar' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => handleModeChange(tab.id)}
              className={`py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                mode === tab.id
                  ? 'bg-[#c2185b] text-[#f8ecec]'
                  : 'text-[#d6b6c0] hover:text-[#f8ecec]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-4">
          {/* Role Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#f6e7cb] mb-2">
              {mode === 'daftar' ? 'Pilih Peran Pendaftaran' : 'Pilih Tujuan Peran'}
            </label>
            <div className="space-y-2">
              {roleList.map((opt) => {
                const active = role === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRole(opt.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      active
                        ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f8ecec]'
                        : 'bg-[#2f0916] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/50'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#f8ecec]">
                        {opt.label}
                      </div>
                      <div className="text-xs text-[#d6b6c0]">{opt.desc}</div>
                    </div>
                    {active && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#f48fb1] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {mode === 'daftar' && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-medium text-[#f8ecec] mb-1.5">
                Nama Lengkap
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-medium text-[#f8ecec] mb-1.5">
              Alamat Email
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-xs font-medium text-[#f8ecec] mb-1.5">
              Kata Sandi
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full h-11 px-3.5 rounded-lg border border-[#55162b] bg-[#1c050d] text-sm text-[#f8ecec] placeholder:text-[#a8828e] focus:outline-2 focus:outline-[#f48fb1]"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-[#f48fb1]" role="alert">
              {error}
            </p>
          )}
          {notice && (
            <p className="text-xs text-[#f6e7cb] bg-[#2f0916] border border-[#55162b] rounded-lg p-3">
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-5 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] disabled:opacity-60 text-sm font-semibold text-[#f8ecec] transition-colors cursor-pointer"
          >
            {submitting
              ? 'Memproses...'
              : mode === 'masuk'
                ? 'Masuk Sekarang'
                : 'Daftar Akun'}
          </button>

          <p className="text-[11px] text-[#d6b6c0] text-center leading-relaxed">
            {isSupabaseConfigured
              ? 'Data profil disimpan pada tabel zeevanna_profiles (terpisah dari ASAS Group).'
              : 'Env Supabase belum diisi; peran publik berjalan dalam fallback lokal aman.'}
          </p>
        </form>
      </div>
    </div>
  );
}
