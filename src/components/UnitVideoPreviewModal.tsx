import { useEffect, useState } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  ArrowUpRight,
  Clock,
  MapPin,
} from 'lucide-react';
import type { BusinessUnitShowcase } from '../data/zeevannaData';
import { ResilientImage } from './ResilientImage';
import { ZeevannaLogo } from './ZeevannaLogo';

interface UnitVideoPreviewModalProps {
  unit: BusinessUnitShowcase | null;
  onClose: () => void;
  onAction: (unit: BusinessUnitShowcase) => void;
}

export function UnitVideoPreviewModal({
  unit,
  onClose,
  onAction,
}: UnitVideoPreviewModalProps) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [playing, setPlaying] = useState(true);

  const durationMs = unit ? unit.durationSec * 1000 : 15000;

  useEffect(() => {
    if (!unit) return;
    setElapsedMs(0);
    setPlaying(true);
  }, [unit]);

  useEffect(() => {
    if (!unit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [unit, onClose]);

  useEffect(() => {
    if (!unit || !playing) return;
    const timer = window.setInterval(() => {
      setElapsedMs((prev) => {
        if (prev + 100 >= durationMs) {
          setPlaying(false);
          return durationMs;
        }
        return prev + 100;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [unit, playing, durationMs]);

  if (!unit) return null;

  const progressPct = Math.min(100, (elapsedMs / durationMs) * 100);
  const sceneIndex = Math.min(2, Math.floor(elapsedMs / 5000));
  const currentScene = unit.scenes[sceneIndex];
  const currentSec = Math.min(unit.durationSec, Math.floor(elapsedMs / 1000));
  const isFinished = elapsedMs >= durationMs;

  const handleTogglePlay = () => {
    if (isFinished) {
      setElapsedMs(0);
      setPlaying(true);
      return;
    }
    setPlaying((prev) => !prev);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau video penjelas 15 detik ${unit.name}`}
    >
      <div
        className="fixed inset-0 bg-[#120208]/80 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-[#55162b] bg-[#240611] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#55162b] flex items-center justify-between gap-4 bg-[#1c050d]">
          <div className="flex items-center gap-3 min-w-0">
            <ZeevannaLogo variant="mark" size="sm" mode="alternating" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#f48fb1]">
                <span>Video Konsep 15 Detik</span>
                <span aria-hidden="true">·</span>
                <span>{unit.statusLabel}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#f6e7cb] truncate">
                {unit.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau video"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] text-[#f8ecec] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Animated 15s Storyboard Stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1c050d]">
          <ResilientImage
            key={currentScene.label}
            src={currentScene.image}
            alt={currentScene.imageAlt}
            fallbackLabel={unit.name}
            className={`w-full h-full object-cover transition-transform duration-[4800ms] ease-linear ${
              playing ? 'scale-110' : 'scale-100'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1c050d]/95 via-[#1c050d]/35 to-[#1c050d]/35"
          />

          {/* Top Scene Badge */}
          <div className="zvn-overlay-caption absolute top-4 left-4 right-4 flex items-center justify-between gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-md bg-[#1c050d]/75 border border-[#f48fb1]/40 font-mono text-[#f48fb1] tabular-nums">
              {currentScene.label}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#1c050d]/75 border border-[#f6e7cb]/25 font-mono text-[#f8ecec] tabular-nums">
              00:{String(currentSec).padStart(2, '0')} / 00:{unit.durationSec}
            </span>
          </div>

          {/* Bottom Narration Caption */}
          <div className="zvn-overlay-caption absolute bottom-4 left-4 right-4 space-y-1.5">
            <div className="font-display text-lg sm:text-xl font-bold text-[#f8ecec] leading-snug">
              {currentScene.headline}
            </div>
            <p className="text-xs sm:text-sm text-[#f8ecec]/90 leading-relaxed max-w-xl">
              {currentScene.caption}
            </p>
          </div>
        </div>

        {/* Progress Bar & Scene Switcher */}
        <div className="p-5 space-y-4">
          <div className="space-y-2.5">
            <div className="w-full h-1.5 rounded-full bg-[#3b0a1a] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#c2185b] via-[#e11d48] to-[#f48fb1] transition-[width] duration-100 ease-linear"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {unit.scenes.map((scene, idx) => (
                <button
                  key={scene.label}
                  type="button"
                  onClick={() => {
                    setElapsedMs(idx * 5000);
                    setPlaying(true);
                  }}
                  className={`text-left px-3 py-2 rounded-lg border text-[11px] transition-colors cursor-pointer ${
                    sceneIndex === idx
                      ? 'bg-[#3b0a1a] border-[#e11d48] text-[#f8ecec]'
                      : 'bg-[#1c050d] border-[#55162b] text-[#d6b6c0] hover:border-[#f48fb1]/50'
                  }`}
                >
                  <div className="font-mono text-[#f48fb1] tabular-nums">
                    0{idx * 5}s – {idx === 2 ? '15s' : `${(idx + 1) * 5}s`}
                  </div>
                  <div className="font-semibold truncate mt-0.5">{scene.headline}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Info & Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#55162b]">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#d6b6c0]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                {unit.zone}
              </span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                {unit.hours}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#55162b] bg-[#2f0916] hover:bg-[#3b0a1a] text-xs font-semibold text-[#f6e7cb] transition-colors cursor-pointer"
              >
                {isFinished ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                    Putar Ulang
                  </>
                ) : playing ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                    Jeda
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#f48fb1]" aria-hidden="true" />
                    Lanjutkan
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAction(unit);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#c2185b] hover:bg-[#e11d48] text-xs font-semibold text-[#f8ecec] transition-colors cursor-pointer"
              >
                {unit.actionLabel}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
