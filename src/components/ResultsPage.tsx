import {
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Maximize2,
  Minimize2,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { RESULT_MOTIVATION } from '../data/motivations';
import type { IRTResult } from '../types/exam';

interface ResultsPageProps {
  result: IRTResult;
  isFullscreen: boolean;
  fullscreenSupported: boolean;
  onToggleFullscreen: () => void;
  onReviewAnswers: () => void;
  onRetakeRequest: () => void;
  onBackToCover: () => void;
}

export function ResultsPage({
  result,
  isFullscreen,
  fullscreenSupported,
  onToggleFullscreen,
  onReviewAnswers,
  onRetakeRequest,
  onBackToCover,
}: ResultsPageProps) {
  // Semicircular gauge math for score 200..800
  const normalized = Math.max(0, Math.min(1, (result.scaledScore - 200) / 600));
  const arcLength = Math.PI * 90; // semicircle radius = 90
  const dashOffset = arcLength * (1 - normalized);

  return (
    <div className="min-h-screen bg-[#F4F8FC] blueprint-grid flex flex-col justify-between">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#D6E4F2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display font-extrabold text-sm sm:text-base text-[#0B1F3A] truncate">
              PENALARAN MATEMATIKA GACOR MISTER JONAS 3
            </h1>
            <p className="text-[11.5px] sm:text-xs text-[#0267C1] italic truncate">
              {RESULT_MOTIVATION.header}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {fullscreenSupported && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
                className="p-2 rounded-lg border border-[#CBDDEE] bg-white text-[#0B1F3A] hover:border-[#0267C1] cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onBackToCover}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBDDEE] bg-white text-xs font-semibold text-[#0B1F3A] hover:bg-[#F4F8FC] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Cover</span>
            </button>
          </div>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-7 space-y-6 flex-1">
        {/* Hero Score Card */}
        <section className="mech-glow-box" aria-label="Ringkasan Estimasi Skor IRT Simulasi">
          <div className="mech-glow-inner p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Gauge Score */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0267C1]">
                ESTIMASI SKOR IRT SIMULASI
              </p>
              <div className="relative w-full max-w-[260px] mt-2">
                <svg viewBox="0 0 220 130" className="w-full h-auto" role="img" aria-label={`Skor ${result.scaledScore} dari rentang 200 sampai 800`}>
                  <defs>
                    <linearGradient id="scoreGaugeGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0267C1" />
                      <stop offset="100%" stopColor="#14B8A6" />
                    </linearGradient>
                  </defs>
                  {/* Background Track */}
                  <path
                    d="M 20 110 A 90 90 0 0 1 200 110"
                    fill="none"
                    stroke="#E2ECF5"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  {/* Active Arc */}
                  <path
                    d="M 20 110 A 90 90 0 0 1 200 110"
                    fill="none"
                    stroke="url(#scoreGaugeGrad)"
                    strokeWidth="18"
                    strokeLinecap="round"
                    strokeDasharray={arcLength}
                    strokeDashoffset={dashOffset}
                  />
                  <text
                    x="110"
                    y="92"
                    textAnchor="middle"
                    fontSize="42"
                    fontWeight="800"
                    fill="#0B1F3A"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {result.scaledScore}
                  </text>
                  <text x="110" y="114" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#47607E">
                    Skala 200 – 800
                  </text>
                  <text x="20" y="127" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">
                    200
                  </text>
                  <text x="200" y="127" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">
                    800
                  </text>
                </svg>
              </div>
              <p className="mt-2 text-xs text-[#47607E] font-mono tabular-nums">
                θ = {result.theta.toFixed(2)} · SE = {result.standardError.toFixed(2)} · Metode: {result.estimationMethod}
              </p>
              <p className="mt-2 text-[11.5px] text-[#64748B] max-w-[34ch]">
                Catatan: Skor ini merupakan <strong>estimasi IRT simulasi (model 3PL)</strong> berbasis parameter desain soal, bukan skor resmi SNBT.
              </p>
            </div>

            {/* KPIs & Category */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Kategori Performa</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                  {result.categoryLabel}
                </h2>
                <p className="mt-2 text-[15px] text-[#334155] leading-relaxed">
                  {result.categorySummary}
                </p>
              </div>

              {/* 4 Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[#E6EEF7]">
                <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-3">
                  <p className="text-xs font-semibold text-[#065F46]">Benar</p>
                  <p className="text-2xl font-extrabold text-[#064E3B] tabular-nums font-mono mt-0.5">
                    {result.correctCount}
                  </p>
                </div>
                <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3">
                  <p className="text-xs font-semibold text-[#991B1B]">Salah</p>
                  <p className="text-2xl font-extrabold text-[#7F1D1D] tabular-nums font-mono mt-0.5">
                    {result.wrongCount}
                  </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-3">
                  <p className="text-xs font-semibold text-[#475569]">Kosong</p>
                  <p className="text-2xl font-extrabold text-[#1E293B] tabular-nums font-mono mt-0.5">
                    {result.unansweredCount}
                  </p>
                </div>
                <div className="bg-[#EBF4FC] border border-[#BAE0FD] rounded-xl p-3">
                  <p className="text-xs font-semibold text-[#034078]">Ketepatan</p>
                  <p className="text-2xl font-extrabold text-[#0267C1] tabular-nums font-mono mt-0.5">
                    {result.accuracyPercent}%
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onReviewAnswers}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0267C1] text-white text-sm font-bold hover:bg-[#034078] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Tinjau Jawaban &amp; Pembahasan</span>
                </button>
                <button
                  type="button"
                  onClick={onRetakeRequest}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#CBDDEE] bg-white text-[#0B1F3A] text-sm font-bold hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Ulangi Try Out</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Analysis Grid: Topic Mastery Chart + Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white border border-[#D6E4F2] rounded-2xl p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A] mb-4">
              <BarChart3 className="w-5 h-5 text-[#0267C1]" aria-hidden="true" />
              <span>Analisis Ketepatan per Topik Materi</span>
            </h3>
            <div className="space-y-4">
              {result.topicStats.map((ts) => (
                <div key={ts.topic}>
                  <div className="flex items-baseline justify-between gap-2 text-sm mb-1.5">
                    <span className="font-semibold text-[#0B1F3A]">{ts.topic}</span>
                    <span className="font-mono text-xs font-bold text-[#0267C1] tabular-nums whitespace-nowrap">
                      {ts.correct}/{ts.total} ({ts.accuracy}%) · b̄ = {ts.avgDifficulty.toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-[#E6EEF7] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${ts.accuracy}%`,
                        background:
                          ts.accuracy >= 75
                            ? 'linear-gradient(90deg, #0D9488, #14B8A6)'
                            : ts.accuracy >= 50
                            ? 'linear-gradient(90deg, #0267C1, #38BDF8)'
                            : 'linear-gradient(90deg, #DC2626, #F59E0B)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 bg-white border border-[#D6E4F2] rounded-2xl p-6 flex flex-col">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A] mb-4">
              <Compass className="w-5 h-5 text-[#0D9488]" aria-hidden="true" />
              <span>Rekomendasi Peningkatan</span>
            </h3>
            <ul className="space-y-3 text-sm text-[#1E334D] leading-relaxed">
              {result.recommendations.map((rec, i) => (
                <li
                  key={i}
                  className="bg-[#F4F8FC] border border-[#D6E4F2] rounded-xl p-3.5"
                >
                  {rec}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Item-by-Item Status Map */}
        <section className="bg-white border border-[#D6E4F2] rounded-2xl p-6">
          <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A] mb-4">
            <Target className="w-5 h-5 text-[#0267C1]" aria-hidden="true" />
            <span>Peta Jawaban Seluruh 20 Soal</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2.5">
            {result.itemResults.map((item) => {
              const isCorrect = item.status === 'correct';
              const isWrong = item.status === 'wrong';
              return (
                <div
                  key={item.questionId}
                  className={`rounded-xl border p-2.5 text-center ${
                    isCorrect
                      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                      : isWrong
                      ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                      : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#475569]'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 font-bold text-xs tabular-nums">
                    <span>#{item.questionId}</span>
                    {isCorrect ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : isWrong ? (
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : null}
                  </div>
                  <p className="text-[11px] font-mono mt-1 font-semibold tabular-nums">
                    {item.userAnswer || '–'} / {item.correctAnswer}
                  </p>
                  <p className="text-[10px] opacity-80">
                    {isCorrect ? 'Benar' : isWrong ? 'Salah' : 'Kosong'}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-[#D6E4F2] mt-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#47607E]">
          <p className="italic font-medium text-[#034078]">{RESULT_MOTIVATION.footer}</p>
          <p className="font-semibold text-[#0B1F3A]">Estimasi IRT 3PL Simulasi · SNBT 2027</p>
        </div>
      </footer>
    </div>
  );
}
