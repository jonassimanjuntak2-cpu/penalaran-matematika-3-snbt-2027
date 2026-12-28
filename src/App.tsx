import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CheckCircle2,
  Flag,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  STIMULUS_GROUPS,
  STORAGE_KEY,
  TOTAL_QUESTIONS,
  getQuestionsForGroup,
} from './data/examData';
import { SLIDE_MOTIVATIONS } from './data/motivations';
import type { ExamProgress, QuestionItem } from './types/exam';
import { evaluateExamIRT } from './utils/irtScoring';
import { useFullscreen } from './hooks/useFullscreen';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { CoverPage } from './components/CoverPage';
import { StimulusRenderer } from './components/StimulusRenderer';
import { QuestionCard } from './components/QuestionCard';
import { ExplanationPanel } from './components/ExplanationPanel';
import { NarratorBar } from './components/NarratorBar';
import { ConfirmModal } from './components/ConfirmModal';
import { ResultsPage } from './components/ResultsPage';

function createInitialProgress(): ExamProgress {
  return {
    answers: {},
    flagged: {},
    currentGroupIndex: 0,
    view: 'cover',
    reviewMode: false,
    updatedAt: Date.now(),
    submittedAt: null,
  };
}

function loadSavedProgress(): ExamProgress {
  const initial = createInitialProgress();
  if (typeof window === 'undefined') return initial;

  const autostart = new URLSearchParams(window.location.search).get('autostart') === '1';

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return autostart ? { ...initial, view: 'exam' } : initial;
    }
    const parsed = JSON.parse(raw) as Partial<ExamProgress>;
    const validView =
      parsed.view === 'cover' || parsed.view === 'exam' || parsed.view === 'result'
        ? parsed.view
        : 'cover';
    const validGroupIdx =
      typeof parsed.currentGroupIndex === 'number' &&
      parsed.currentGroupIndex >= 0 &&
      parsed.currentGroupIndex < STIMULUS_GROUPS.length
        ? parsed.currentGroupIndex
        : 0;

    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      currentGroupIndex: validGroupIdx,
      view: autostart && validView === 'cover' ? 'exam' : validView,
      reviewMode: Boolean(parsed.reviewMode),
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
      submittedAt: typeof parsed.submittedAt === 'number' ? parsed.submittedAt : null,
    };
  } catch {
    return autostart ? { ...initial, view: 'exam' } : initial;
  }
}

export default function App() {
  const [progress, setProgress] = useState<ExamProgress>(loadSavedProgress);
  const [openExplanations, setOpenExplanations] = useState<Record<string, boolean>>({});
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const { isFullscreen, supported: fullscreenSupported, toggleFullscreen } = useFullscreen();
  const narrator = useSpeechNarrator();

  // Auto-save progress ke localStorage setiap kali state berubah
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Abaikan jika storage penuh atau diblokir
    }
  }, [progress]);

  // Pastikan narator berhenti ketika berpindah slide atau berpindah tampilan
  useEffect(() => {
    narrator.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress.currentGroupIndex, progress.view]);

  const currentGroup = STIMULUS_GROUPS[progress.currentGroupIndex];
  const currentQuestions = useMemo(
    () => getQuestionsForGroup(currentGroup.id),
    [currentGroup.id]
  );
  const currentMotivation = SLIDE_MOTIVATIONS[progress.currentGroupIndex] ?? SLIDE_MOTIVATIONS[0];

  const answeredCount = useMemo(
    () =>
      ALL_QUESTIONS.filter((q) => {
        const val = progress.answers[q.id];
        return Boolean(val && val.trim().length > 0);
      }).length,
    [progress.answers]
  );
  const unansweredCount = TOTAL_QUESTIONS - answeredCount;
  const flaggedCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => Boolean(progress.flagged[q.id])).length,
    [progress.flagged]
  );

  const irtResult = useMemo(
    () => evaluateExamIRT(ALL_QUESTIONS, progress.answers),
    [progress.answers]
  );

  const isExplanationOpen = Boolean(openExplanations[currentGroup.id]);

  const handleSelectAnswer = (questionId: number, value: string) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: value,
      },
      updatedAt: Date.now(),
    }));
  };

  const handleToggleFlag = (questionId: number) => {
    setProgress((prev) => ({
      ...prev,
      flagged: {
        ...prev.flagged,
        [questionId]: !prev.flagged[questionId],
      },
      updatedAt: Date.now(),
    }));
  };

  const handleGoToGroup = (groupIdx: number, scrollTargetId?: number) => {
    const safeIdx = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, groupIdx));
    setProgress((prev) => ({
      ...prev,
      currentGroupIndex: safeIdx,
      view: 'exam',
      updatedAt: Date.now(),
    }));

    window.setTimeout(() => {
      if (scrollTargetId) {
        const el = document.getElementById(`soal-${scrollTargetId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  const handleToggleExplanation = () => {
    setOpenExplanations((prev) => ({
      ...prev,
      [currentGroup.id]: !prev[currentGroup.id],
    }));
  };

  const handleFinishConfirm = () => {
    setShowFinishModal(false);
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      view: 'result',
      submittedAt: Date.now(),
      updatedAt: Date.now(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetConfirm = () => {
    setShowResetModal(false);
    narrator.stop();
    setOpenExplanations({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
    setProgress({
      ...createInitialProgress(),
      view: 'exam',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReadSlide = () => {
    const fullText = [
      currentGroup.narrationText,
      ...currentQuestions.map((q) => q.narrationText),
    ].join('. ');
    narrator.speak(fullText, currentGroup.lang, `${currentGroup.code} & Soal ${currentGroup.questionIds.join(', ')}`);
  };

  const handleReadSingleQuestion = (question: QuestionItem) => {
    narrator.speak(question.narrationText, question.lang, `Soal ${question.id}`);
  };

  const handleReadExplanation = (question: QuestionItem) => {
    const e = question.explanation;
    const text = [
      `Pembahasan soal nomor ${question.id}.`,
      `Kunci jawaban yang benar adalah ${e.answerSummary}.`,
      `Informasi penting: ${e.keyInformation.join('. ')}.`,
      `Konsep matematika: ${e.mathConcept}.`,
      `Langkah penyelesaian: ${e.formalSteps.join('. ')}.`,
      `Alasan jawaban benar: ${e.whyCorrect}.`,
      `Analisis pilihan lain: ${e.distractorAnalysis.join('. ')}.`,
      `Trik cepat: ${e.quickTrick}.`,
      `Tips gacor: ${e.gacorTips}.`,
    ].join(' ');
    narrator.speak(text, question.lang, `Pembahasan Soal ${question.id}`);
  };

  const handleReadAllOpenExplanations = () => {
    const text = currentQuestions
      .map((q) => {
        const e = q.explanation;
        return `Pembahasan soal nomor ${q.id}. Kunci ${e.answerSummary}. ${e.formalSteps.join('. ')}. Trik cepat: ${e.quickTrick}.`;
      })
      .join(' ');
    narrator.speak(text, currentGroup.lang, `Pembahasan ${currentGroup.code}`);
  };

  // ================= VIEW: COVER =================
  if (progress.view === 'cover') {
    return (
      <>
        <CoverPage
          answeredCount={answeredCount}
          totalQuestions={TOTAL_QUESTIONS}
          hasPreviousResult={progress.submittedAt !== null}
          isFullscreen={isFullscreen}
          fullscreenSupported={fullscreenSupported}
          onToggleFullscreen={toggleFullscreen}
          onStart={() =>
            setProgress((prev) => ({
              ...prev,
              view: 'exam',
              updatedAt: Date.now(),
            }))
          }
          onOpenResults={() =>
            setProgress((prev) => ({
              ...prev,
              view: 'result',
              updatedAt: Date.now(),
            }))
          }
          onReset={() => setShowResetModal(true)}
        />
        <ConfirmModal
          open={showResetModal}
          title="Reset Progres Try Out"
          message="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
          confirmLabel="Ya, Reset Semua"
          tone="danger"
          onConfirm={handleResetConfirm}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  // ================= VIEW: RESULT =================
  if (progress.view === 'result') {
    return (
      <>
        <ResultsPage
          result={irtResult}
          isFullscreen={isFullscreen}
          fullscreenSupported={fullscreenSupported}
          onToggleFullscreen={toggleFullscreen}
          onReviewAnswers={() => {
            // Buka semua pembahasan dan masuk ke mode tinjau
            const openAll: Record<string, boolean> = {};
            STIMULUS_GROUPS.forEach((g) => {
              openAll[g.id] = true;
            });
            setOpenExplanations(openAll);
            setProgress((prev) => ({
              ...prev,
              view: 'exam',
              reviewMode: true,
              currentGroupIndex: 0,
              updatedAt: Date.now(),
            }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRetakeRequest={() => setShowResetModal(true)}
          onBackToCover={() =>
            setProgress((prev) => ({
              ...prev,
              view: 'cover',
              updatedAt: Date.now(),
            }))
          }
        />
        <ConfirmModal
          open={showResetModal}
          title="Reset Progres Try Out"
          message="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
          confirmLabel="Ya, Reset & Ulangi"
          tone="danger"
          onConfirm={handleResetConfirm}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  // ================= VIEW: CBT EXAM WORKSPACE =================
  return (
    <div className="min-h-screen bg-[#F4F8FC] blueprint-grid flex flex-col justify-between">
      {/* Header CBT + Motivasi Dinamis */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#D6E4F2]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() =>
                setProgress((prev) => ({ ...prev, view: 'cover', updatedAt: Date.now() }))
              }
              title="Kembali ke Halaman Cover"
              aria-label="Kembali ke halaman cover"
              className="w-9 h-9 rounded-lg border border-[#CBDDEE] bg-[#F8FBFF] flex items-center justify-center text-[#0B1F3A] hover:border-[#0267C1] hover:text-[#0267C1] shrink-0 cursor-pointer"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display font-extrabold text-[13px] sm:text-sm text-[#0B1F3A] truncate">
                  PENALARAN MATEMATIKA GACOR MISTER JONAS 3
                </h1>
                {progress.reviewMode && (
                  <span className="hidden md:inline text-[11px] font-bold text-[#0D9488] whitespace-nowrap">
                    · Mode Tinjau
                  </span>
                )}
              </div>
              <p className="text-[11.5px] sm:text-xs font-medium text-[#0267C1] italic truncate">
                {currentMotivation.header}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden lg:inline text-xs font-semibold text-[#47607E] tabular-nums whitespace-nowrap mr-1">
              Terjawab: <strong className="text-[#0B1F3A]">{answeredCount}/{TOTAL_QUESTIONS}</strong>
            </span>

            {fullscreenSupported && (
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk ke mode layar penuh'}
                title={isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-[#CBDDEE] bg-white text-xs font-semibold text-[#0B1F3A] hover:border-[#0267C1] hover:text-[#0267C1] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              aria-label="Reset progres try out"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-[#CBDDEE] bg-white text-xs font-semibold text-[#47607E] hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset Progres</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (progress.reviewMode) {
                  setProgress((prev) => ({ ...prev, view: 'result', updatedAt: Date.now() }));
                } else {
                  setShowFinishModal(true);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{progress.reviewMode ? 'Lihat Hasil' : 'Selesai'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 py-5 sm:py-6 flex-1 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Sidebar Navigasi Nomor Soal (Desktop) */}
        <aside
          aria-label="Navigasi Nomor Soal"
          className="xl:col-span-3 xl:sticky xl:top-20 space-y-4 order-2 xl:order-1"
        >
          <div className="bg-white border border-[#D6E4F2] rounded-2xl p-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6EEF7]">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                Navigasi Kelompok
              </h2>
              <span className="text-xs font-mono font-bold text-[#0267C1] tabular-nums">
                {answeredCount}/{TOTAL_QUESTIONS}
              </span>
            </div>

            {/* Group slide tabs */}
            <div className="mt-3 space-y-1.5">
              {STIMULUS_GROUPS.map((group, idx) => {
                const isActive = idx === progress.currentGroupIndex;
                const gAnswered = group.questionIds.filter((id) =>
                  Boolean(progress.answers[id]?.trim())
                ).length;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleGoToGroup(idx)}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white'
                        : 'bg-[#F8FBFF] border-[#E2ECF5] text-[#1E334D] hover:border-[#0267C1]'
                    }`}
                  >
                    <span className="font-bold whitespace-nowrap">
                      {group.code} (No. {group.questionIds[0]}–{group.questionIds[group.questionIds.length - 1]})
                    </span>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isActive ? 'text-[#5EEAD4]' : 'text-[#0267C1]'
                      }`}
                    >
                      {gAnswered}/{group.questionIds.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Grid 1–20 */}
            <div className="mt-4 pt-3 border-t border-[#E6EEF7]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#47607E] mb-2.5">
                Peta Soal 1–20
              </p>
              <div className="grid grid-cols-5 gap-1.5">
                {ALL_QUESTIONS.map((q) => {
                  const isAnswered = Boolean(progress.answers[q.id]?.trim());
                  const isFlag = Boolean(progress.flagged[q.id]);
                  const gIdx = STIMULUS_GROUPS.findIndex((g) => g.id === q.groupId);
                  const isCurrentSlide = gIdx === progress.currentGroupIndex;

                  let tileStyle = 'bg-white border-[#CBDDEE] text-[#334155] hover:border-[#0267C1]';
                  if (isFlag) {
                    tileStyle = 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]';
                  } else if (isAnswered) {
                    tileStyle = 'bg-[#0267C1] border-[#0267C1] text-white';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleGoToGroup(gIdx, q.id)}
                      aria-label={`Ke soal nomor ${q.id}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}${isFlag ? ', ditandai tinjau' : ''}`}
                      className={`h-9 rounded-lg border text-xs font-bold tabular-nums transition-all cursor-pointer relative ${tileStyle} ${
                        isCurrentSlide ? 'ring-2 ring-[#0D9488]/60' : ''
                      }`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-3 pt-3 border-t border-[#E6EEF7] flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-[#47607E]">
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#0267C1]" aria-hidden="true" />
                  <span>Dijawab ({answeredCount})</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-white border border-[#CBDDEE]" aria-hidden="true" />
                  <span>Kosong ({unansweredCount})</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#FEF3C7] border border-[#D97706]" aria-hidden="true" />
                  <Flag className="w-3 h-3 text-[#D97706] hidden" aria-hidden="true" />
                  <span>Tinjau ({flaggedCount})</span>
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Konten Utama Slide Kelompok (Stimulus + Soal + Pembahasan) */}
        <div className="xl:col-span-9 space-y-5 order-1 xl:order-2 min-w-0">
          {/* Narator Control Bar */}
          <NarratorBar
            status={narrator.status}
            rate={narrator.rate}
            activeLabel={narrator.activeLabel}
            lang={currentGroup.lang}
            onRateChange={narrator.setRate}
            onPlayStimulusAndQuestions={handleReadSlide}
            onPlayExplanation={handleReadAllOpenExplanations}
            onPause={narrator.pause}
            onResume={narrator.resume}
            onStop={narrator.stop}
            hasExplanationOpen={isExplanationOpen}
          />

          {/* Stimulus Bersama (tidak diulang per soal) */}
          <StimulusRenderer group={currentGroup} />

          {/* Daftar Soal dalam Kelompok (masing-masing di dalam mechanical glowing box) */}
          <div className="space-y-5">
            {currentQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                userAnswer={progress.answers[question.id] ?? ''}
                isFlagged={Boolean(progress.flagged[question.id])}
                reviewMode={progress.reviewMode}
                onSelectAnswer={handleSelectAnswer}
                onToggleFlag={handleToggleFlag}
                onReadQuestion={handleReadSingleQuestion}
              />
            ))}
          </div>

          {/* Navigasi Antar Kelompok & Tombol Pembahasan */}
          <div className="bg-white border border-[#D6E4F2] rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={progress.currentGroupIndex === 0}
              onClick={() => handleGoToGroup(progress.currentGroupIndex - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#CBDDEE] bg-white text-sm font-semibold text-[#0B1F3A] hover:border-[#0267C1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={handleToggleExplanation}
              aria-expanded={isExplanationOpen}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-sm transition-all cursor-pointer ${
                isExplanationOpen
                  ? 'bg-[#0B1F3A] text-white hover:bg-[#1E3A5F]'
                  : 'bg-gradient-to-r from-[#0267C1] to-[#0D9488] text-white shadow-sm hover:brightness-105'
              }`}
            >
              <span>{isExplanationOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
              {isExplanationOpen ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {progress.currentGroupIndex < STIMULUS_GROUPS.length - 1 ? (
              <button
                type="button"
                onClick={() => handleGoToGroup(progress.currentGroupIndex + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0267C1] text-white text-sm font-semibold hover:bg-[#034078] transition-colors cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (progress.reviewMode) {
                    setProgress((prev) => ({ ...prev, view: 'result', updatedAt: Date.now() }));
                  } else {
                    setShowFinishModal(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-bold hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{progress.reviewMode ? 'Kembali ke Hasil' : 'Akhiri Try Out'}</span>
              </button>
            )}
          </div>

          {/* Panel Pembahasan Elegan */}
          {isExplanationOpen && (
            <ExplanationPanel
              questions={currentQuestions}
              onReadExplanation={handleReadExplanation}
            />
          )}
        </div>
      </main>

      {/* Footer Motivasi Dinamis */}
      <footer className="bg-white border-t border-[#D6E4F2] mt-8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#47607E]">
          <p className="italic font-medium text-[#034078]">{currentMotivation.footer}</p>
          <p className="font-semibold text-[#0B1F3A] whitespace-nowrap tabular-nums">
            Slide {progress.currentGroupIndex + 1} / {STIMULUS_GROUPS.length} · {currentGroup.code}
          </p>
        </div>
      </footer>

      {/* Modal Konfirmasi Akhiri Try Out */}
      <ConfirmModal
        open={showFinishModal}
        title="Konfirmasi Akhiri Try Out"
        message="Apakah Anda yakin ingin mengakhiri try out sekarang dan melihat Estimasi Skor IRT Simulasi Anda?"
        confirmLabel="Ya, Lihat Hasil"
        cancelLabel="Lanjutkan Mengerjakan"
        tone="primary"
        summaryRows={[
          { label: 'Total Soal', value: `${TOTAL_QUESTIONS}` },
          { label: 'Sudah Dijawab', value: `${answeredCount}` },
          { label: 'Belum Dijawab', value: `${unansweredCount}` },
          { label: 'Ditandai Tinjau', value: `${flaggedCount}` },
        ]}
        onConfirm={handleFinishConfirm}
        onCancel={() => setShowFinishModal(false)}
      />

      {/* Modal Konfirmasi Reset Progres */}
      <ConfirmModal
        open={showResetModal}
        title="Reset Progres Try Out"
        message="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
        confirmLabel="Ya, Hapus & Ulangi"
        cancelLabel="Batal"
        tone="danger"
        onConfirm={handleResetConfirm}
        onCancel={() => setShowResetModal(false)}
      />
    </div>
  );
}
