import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { COVER_MOTIVATION } from '../data/motivations';

interface CoverPageProps {
  answeredCount: number;
  totalQuestions: number;
  hasPreviousResult: boolean;
  isFullscreen: boolean;
  fullscreenSupported: boolean;
  onToggleFullscreen: () => void;
  onStart: () => void;
  onOpenResults: () => void;
  onReset: () => void;
}

export function CoverPage({
  answeredCount,
  totalQuestions,
  hasPreviousResult,
  isFullscreen,
  fullscreenSupported,
  onToggleFullscreen,
  onStart,
  onOpenResults,
  onReset,
}: CoverPageProps) {
  return (
    <div className="min-h-screen bg-[#F4F8FC] blueprint-grid-cover flex flex-col justify-between relative overflow-hidden">
      {/* Accent light radial backdrops (subtle, white-blue-tosca) */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(2,103,193,0.12)_0%,rgba(20,184,166,0.06)_45%,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-36 -left-32 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.12)_0%,rgba(56,189,248,0.05)_50%,transparent_72%)]"
        aria-hidden="true"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0267C1] to-[#0D9488] flex items-center justify-center shadow-sm shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M4 18 L10 6 L16 14 L20 6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="6" r="1.5" fill="currentColor" />
              <circle cx="16" cy="14" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-[#0B1F3A] whitespace-nowrap">
            SNBT 2027 CBT
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {fullscreenSupported && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk ke mode layar penuh'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBDDEE] bg-white/90 text-xs font-semibold text-[#0B1F3A] hover:border-[#0267C1] hover:text-[#0267C1] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Hero Cover */}
      <main className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-6 sm:py-10 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Lockup */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1 text-xs sm:text-[13px] font-semibold tracking-wider text-[#0267C1]">
              <p className="uppercase">Latihan dan Try Out SNBT 2027 · Higher Order Thinking Skills</p>
            </div>

            <div className="space-y-2">
              <p className="font-display font-bold text-lg sm:text-2xl tracking-wide text-[#0D9488] uppercase">
                Penalaran Matematika
              </p>
              <h1 className="font-display font-extrabold text-[clamp(2.35rem,5.2vw,4.1rem)] leading-[1.06] tracking-tight text-[#0B1F3A]">
                GACOR MISTER{' '}
                <span className="bg-gradient-to-r from-[#0267C1] to-[#0D9488] bg-clip-text text-transparent">
                  JONAS 3
                </span>
              </h1>
            </div>

            <p className="text-lg sm:text-xl font-medium text-[#1E334D] leading-relaxed max-w-[54ch]">
              &ldquo;Bukan Sekadar Menghitung, tetapi Membuktikan Kemampuan Bernalar!&rdquo;
            </p>

            {/* Clean unboxed spec metadata */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#47607E] font-medium pt-1">
              <span className="text-[#0B1F3A] font-semibold tabular-nums">20 Soal HOTS</span>
              <span aria-hidden="true">·</span>
              <span>5 Kelompok Stimulus</span>
              <span aria-hidden="true">·</span>
              <span>Skor IRT Simulasi 200–800</span>
              <span aria-hidden="true">·</span>
              <span>Narator Bilingual</span>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#0267C1] to-[#0D9488] text-white font-display font-bold text-base tracking-wide shadow-[0_14px_30px_-10px_rgba(2,103,193,0.45)] hover:shadow-[0_18px_34px_-10px_rgba(13,148,136,0.5)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>{answeredCount > 0 && !hasPreviousResult ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {hasPreviousResult && (
                <button
                  type="button"
                  onClick={onOpenResults}
                  className="inline-flex items-center justify-center px-5 py-4 rounded-xl border border-[#0267C1] bg-white text-[#0267C1] font-display font-bold text-sm hover:bg-[#EBF4FC] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Lihat Hasil Terakhir
                </button>
              )}

              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1.5 px-4 py-4 rounded-xl border border-[#CBDDEE] bg-white text-[#47607E] font-semibold text-sm hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {answeredCount > 0 && (
              <p className="text-xs sm:text-sm font-medium text-[#0D9488] tabular-nums">
                Progres tersimpan otomatis: {answeredCount} dari {totalQuestions} soal telah dijawab.
              </p>
            )}
          </div>

          {/* Right Modern Mathematical Vector Artwork */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="mech-glow-box w-full max-w-[440px]">
              <div className="mech-glow-inner p-6 sm:p-7 bg-gradient-to-br from-[#FFFFFF] via-[#F8FCFF] to-[#EEF8F7]">
                <svg
                  viewBox="0 0 380 340"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Ilustrasi geometri modern, grafik eksponensial, dan persamaan matematika"
                >
                  <defs>
                    <linearGradient id="curveGrad" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0267C1" />
                      <stop offset="100%" stopColor="#14B8A6" />
                    </linearGradient>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0D9488" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#0267C1" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {/* Coordinate Grid */}
                  <g stroke="#CBDDEE" strokeWidth="1" opacity="0.7">
                    {[60, 120, 180, 240, 300].map((x) => (
                      <line key={`v${x}`} x1={x} y1="24" x2={x} y2="290" />
                    ))}
                    {[60, 110, 160, 210, 260].map((y) => (
                      <line key={`h${y}`} x1="30" y1={y} x2="352" y2={y} />
                    ))}
                  </g>

                  {/* Axes */}
                  <line x1="30" y1="260" x2="356" y2="260" stroke="#0B1F3A" strokeWidth="1.8" />
                  <line x1="60" y1="290" x2="60" y2="22" stroke="#0B1F3A" strokeWidth="1.8" />

                  {/* Exponential area & curve */}
                  <path
                    d="M 60 250 C 140 245, 210 218, 265 150 C 295 112, 318 70, 336 38 L 336 260 L 60 260 Z"
                    fill="url(#areaGrad)"
                  />
                  <path
                    d="M 60 250 C 140 245, 210 218, 265 150 C 295 112, 318 70, 336 38"
                    fill="none"
                    stroke="url(#curveGrad)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />

                  {/* Subtle Frustum Polyhedron Overlay */}
                  <g transform="translate(88, 60)" opacity="0.92">
                    <polygon points="32,12 94,12 118,86 8,86" fill="#0267C1" fillOpacity="0.09" stroke="#0267C1" strokeWidth="1.8" />
                    <polygon points="32,12 52,0 112,0 94,12" fill="#0D9488" fillOpacity="0.14" stroke="#0D9488" strokeWidth="1.5" />
                    <line x1="112" y1="0" x2="132" y2="72" stroke="#0D9488" strokeWidth="1.5" />
                    <line x1="94" y1="12" x2="118" y2="86" stroke="#0267C1" strokeWidth="1.6" />
                    <line x1="118" y1="86" x2="132" y2="72" stroke="#0B1F3A" strokeWidth="1.5" />
                    <line x1="52" y1="0" x2="28" y2="72" stroke="#0267C1" strokeWidth="1.1" strokeDasharray="4 3" opacity="0.6" />
                    <line x1="8" y1="86" x2="28" y2="72" stroke="#0267C1" strokeWidth="1.1" strokeDasharray="4 3" opacity="0.6" />
                    <line x1="28" y1="72" x2="132" y2="72" stroke="#0267C1" strokeWidth="1.1" strokeDasharray="4 3" opacity="0.6" />
                  </g>

                  {/* Highlighted Data Points */}
                  <circle cx="180" cy="222" r="5" fill="#FFFFFF" stroke="#0267C1" strokeWidth="2.4" />
                  <circle cx="265" cy="150" r="5.5" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.4" />
                  <circle cx="336" cy="38" r="6" fill="#0D9488" stroke="#FFFFFF" strokeWidth="2" />

                  {/* Clean mathematical notation labels */}
                  <text x="190" y="318" textAnchor="middle" fontSize="10.8" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#0B1F3A">
                    P(θ) = c + (1−c)/(1+e⁻ᵃ⁽ᶿ⁻ᵇ⁾)
                  </text>
                  <text x="72" y="286" fontSize="10.6" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#47607E">
                    V = (h/3)(L₁ + √(L₁L₂) + L₂)
                  </text>
                  <text x="318" y="280" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#0267C1">
                    t → ∞
                  </text>
                  <text x="70" y="32" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#0D9488">
                    r(t) = r₀ · k^(t/2)
                  </text>
                </svg>
                <div className="mt-4 pt-3.5 border-t border-[#E6EEF7] flex items-center justify-between text-xs font-medium text-[#47607E]">
                  <span>Aritmetika · Geometri · Data · Eksponensial</span>
                  <span className="font-mono font-semibold text-[#0267C1] tabular-nums">3PL IRT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Motivational Footer */}
      <footer className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-4 border-t border-[#D6E4F2]/80 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#47607E]">
        <p className="italic font-medium text-[#034078]">{COVER_MOTIVATION}</p>
        <p className="font-semibold text-[#0B1F3A] whitespace-nowrap">Penalaran Matematika Gacor Mister Jonas 3</p>
      </footer>
    </div>
  );
}
