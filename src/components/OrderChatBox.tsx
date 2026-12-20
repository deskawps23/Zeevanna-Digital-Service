import React, { useEffect, useState } from 'react';
import { Send, Bot, Users } from 'lucide-react';
import { supabaseClient as supabase } from '../lib/supabaseClient';

export interface OrderChatMessage {
  id: string;
  booking_code: string;
  sender_role: 'customer' | 'partner' | 'provider_ai';
  sender_label: string;
  message_text: string;
  created_at: string;
}

interface OrderChatBoxProps {
  bookingCode: string;
  activeRole?: 'partner' | 'customer';
  routeSummary?: string;
  statusLabel?: string;
}

const storageKey = (code: string) => `zeevanna_order_chat_${code}`;

function readLocalMessages(code: string): OrderChatMessage[] {
  try {
    const raw = window.localStorage.getItem(storageKey(code));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalMessages(code: string, items: OrderChatMessage[]): void {
  try {
    window.localStorage.setItem(storageKey(code), JSON.stringify(items));
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi
  }
}

function buildProviderAiReply(
  bookingCode: string,
  promptText: string,
  routeSummary?: string,
  statusLabel?: string
): string {
  const q = promptText.toLowerCase();
  if (q.includes('jemput') || q.includes('lokasi') || q.includes('maps') || q.includes('koordinat')) {
    return `Asisten AI Penyedia (${bookingCode}): Pastikan titik jemput & tujuan sesuai koordinat/patokan (${routeSummary || 'area layanan Zeevanna'}). Gunakan tombol peta rute untuk membuka navigasi langsung.`;
  }
  if (q.includes('bagi hasil') || q.includes('komisi') || q.includes('persen')) {
    return `Asisten AI Penyedia (${bookingCode}): Rincian persentase bagi hasil tidak ditampilkan di kanal publik/pelanggan/mitra dan dikelola khusus oleh Super Admin & CFO terverifikasi; pencatatan operasional memakai settlement harian.`;
  }
  return `Asisten AI Penyedia (${bookingCode}): Status order saat ini ${statusLabel || 'active'}. Anda dapat memakai tab Chat Pelanggan & Mitra untuk koordinasi langsung atau menanyakan panduan rute, tarif jarak, dan alur layanan Zeevanna.`;
}

export function OrderChatBox({
  bookingCode,
  activeRole = 'partner',
  routeSummary,
  statusLabel,
}: OrderChatBoxProps) {
  const [channel, setChannel] = useState<'peer' | 'ai'>('peer');
  const [messages, setMessages] = useState<OrderChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!bookingCode) return;
    setMessages(readLocalMessages(bookingCode));

    let active = true;
    const loadRemote = async () => {
      if (!supabase) return;
      try {
        const { data, error } = await supabase
          .from('zeevanna_order_messages')
          .select('id, booking_code, sender_role, sender_label, message_text, created_at')
          .eq('booking_code', bookingCode)
          .order('created_at', { ascending: true });
        if (!error && Array.isArray(data) && active && data.length > 0) {
          setMessages(data as OrderChatMessage[]);
          writeLocalMessages(bookingCode, data as OrderChatMessage[]);
        }
      } catch {
        // Fallback ke pesan lokal jika tabel belum tersedia
      }
    };

    loadRemote();
    return () => {
      active = false;
    };
  }, [bookingCode]);

  const appendAndPersist = async (msg: OrderChatMessage) => {
    setMessages((prev) => {
      const next = [...prev, msg];
      writeLocalMessages(bookingCode, next);
      return next;
    });

    if (supabase) {
      try {
        await supabase.from('zeevanna_order_messages').insert({
          booking_code: msg.booking_code,
          sender_role: msg.sender_role,
          sender_label: msg.sender_label,
          message_text: msg.message_text,
          created_at: msg.created_at,
        });
      } catch {
        // Tetap tersimpan di lokal bila belum terhubung ke tabel Supabase
      }
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !bookingCode || sending) return;
    setSending(true);
    setDraft('');

    const now = new Date().toISOString();
    const userMsg: OrderChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      booking_code: bookingCode,
      sender_role: activeRole,
      sender_label: activeRole === 'partner' ? 'Mitra Zeevanna' : 'Pelanggan',
      message_text: text,
      created_at: now,
    };

    await appendAndPersist(userMsg);

    if (channel === 'ai') {
      const aiMsg: OrderChatMessage = {
        id: `ai-${Date.now() + 1}-${Math.random().toString(36).slice(2, 6)}`,
        booking_code: bookingCode,
        sender_role: 'provider_ai',
        sender_label: 'Asisten AI Penyedia',
        message_text: buildProviderAiReply(bookingCode, text, routeSummary, statusLabel),
        created_at: new Date(Date.now() + 500).toISOString(),
      };
      await appendAndPersist(aiMsg);
    }

    setSending(false);
  };

  return (
    <div className="mt-3 rounded-xl bg-[#160209] border border-[#4a1226] p-3 space-y-2.5 text-xs">
      <div className="flex items-center justify-between gap-2 border-b border-[#370d1c] pb-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setChannel('peer')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
              channel === 'peer'
                ? 'bg-[#e13d73] text-white'
                : 'bg-[#2a0714] text-[#f3dce3] hover:bg-[#3a0a1c]'
            }`}
          >
            <Users className="w-3 h-3" />
            Pelanggan &amp; Mitra
          </button>
          <button
            type="button"
            onClick={() => setChannel('ai')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
              channel === 'ai'
                ? 'bg-[#e13d73] text-white'
                : 'bg-[#2a0714] text-[#f3dce3] hover:bg-[#3a0a1c]'
            }`}
          >
            <Bot className="w-3 h-3" />
            Asisten AI Penyedia
          </button>
        </div>
        <span className="font-mono text-[10px] text-[#ff9bb8]">{bookingCode}</span>
      </div>

      <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
        {messages.length === 0 ? (
          <p className="text-[11px] text-[#d9b8c3]">
            {channel === 'peer'
              ? 'Mulai chat koordinasi penjemputan atau tujuan untuk order ini.'
              : 'Tanyakan panduan rute, titik jemput, atau alur layanan ke Asisten AI Penyedia.'}
          </p>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-lg px-2.5 py-1.5 leading-relaxed ${
                m.sender_role === 'provider_ai'
                  ? 'bg-[#360a1a] border border-[#6e1c38] text-[#ffe5ee]'
                  : 'bg-[#240611] border border-[#471124] text-[#fff8fa]'
              }`}
            >
              <div className="text-[10px] font-semibold text-[#ff9bb8] mb-0.5">
                {m.sender_label}
              </div>
              <div>{m.message_text}</div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSend} className="flex items-center gap-2 pt-1">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={
            channel === 'peer'
              ? 'Tulis pesan jemput / tujuan...'
              : 'Tanya Asisten AI Penyedia...'
          }
          className="flex-1 rounded-lg bg-[#240611] border border-[#5b172f] px-2.5 py-1.5 text-xs text-white placeholder:text-[#c79eab] focus:outline-none"
        />
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#e13d73] hover:bg-[#f04f84] text-white font-semibold cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          Kirim
        </button>
      </form>
    </div>
  );
}
