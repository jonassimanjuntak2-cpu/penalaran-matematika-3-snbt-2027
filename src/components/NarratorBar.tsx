import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { NarratorStatus } from '../hooks/useSpeechNarrator';

interface NarratorBarProps {
  status: NarratorStatus;
  rate: number;
  activeLabel: string | null;
  lang: 'id-ID' | 'en-US';
  onRateChange: (rate: number) => void;
  onPlayStimulusAndQuestions: () => void;
  onPlayExplanation?: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  hasExplanationOpen: boolean;
}

const RATES = [0.85, 1, 1.25, 1.5];

export function NarratorBar({
  status,
  rate,
  activeLabel,
  lang,
  onRateChange,
  onPlayStimulusAndQuestions,
  onPlayExplanation,
  onPause,
  onResume,
  onStop,
  hasExplanationOpen,
}: NarratorBarProps) {
  if (status === 'unsupported') {
    return (
      <div className="bg-white border border-[#D6E4F2] rounded-xl px-4 py-2.5 text-xs text-[#47607E]">
        Browser Anda belum mendukung fitur narator suara (Web Speech API).
      </div>
    );
  }

  return (
    <div
      className="bg-white border border-[#D6E4F2] rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3"
      role="region"
      aria-label="Kontrol Narator Suara"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="w-8 h-8 rounded-lg bg-[#EBF4FC] flex items-center justify-center shrink-0">
          <Volume2 className="w-4 h-4 text-[#0267C1]" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#0B1F3A] truncate">
            Narator Audio ({lang === 'id-ID' ? 'Bahasa Indonesia' : 'English'})
          </p>
          <p className="text-[11.5px] text-[#47607E] truncate">
            {status === 'playing' && activeLabel
              ? `Membacakan: ${activeLabel}`
              : status === 'paused' && activeLabel
              ? `Dijeda: ${activeLabel}`
              : 'Siap membacakan stimulus, soal, atau pembahasan'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {status === 'idle' && (
          <>
            <button
              type="button"
              onClick={onPlayStimulusAndQuestions}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0267C1] text-white text-xs font-semibold hover:bg-[#034078] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bacakan Soal</span>
            </button>
            {hasExplanationOpen && onPlayExplanation && (
              <button
                type="button"
                onClick={onPlayExplanation}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bacakan Pembahasan</span>
              </button>
            )}
          </>
        )}

        {status === 'playing' && (
          <button
            type="button"
            onClick={onPause}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0267C1] text-white text-xs font-semibold hover:bg-[#034078] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pause</span>
          </button>
        )}

        {status === 'paused' && (
          <button
            type="button"
            onClick={onResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>
        )}

        {(status === 'playing' || status === 'paused') && (
          <button
            type="button"
            onClick={onStop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F1F5F9] text-[#0B1F3A] border border-[#CBD5E1] text-xs font-semibold hover:bg-[#E2E8F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Stop</span>
          </button>
        )}

        <label className="inline-flex items-center gap-1.5 text-xs text-[#47607E] font-medium ml-1 whitespace-nowrap">
          <span>Kecepatan:</span>
          <select
            value={rate}
            onChange={(e) => onRateChange(Number(e.target.value))}
            aria-label="Kecepatan membaca narator"
            className="rounded-lg border border-[#CBDDEE] bg-[#F8FBFF] px-2 py-1 text-xs font-semibold text-[#0B1F3A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0267C1]"
          >
            {RATES.map((r) => (
              <option key={r} value={r}>
                {r}x
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
