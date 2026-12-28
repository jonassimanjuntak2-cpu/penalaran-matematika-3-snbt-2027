import { CheckCircle2, Flag, Volume2, XCircle } from 'lucide-react';
import type { QuestionItem } from '../types/exam';
import { isAnswerCorrect } from '../utils/irtScoring';

interface QuestionCardProps {
  question: QuestionItem;
  userAnswer: string;
  isFlagged: boolean;
  reviewMode: boolean;
  onSelectAnswer: (questionId: number, value: string) => void;
  onToggleFlag: (questionId: number) => void;
  onReadQuestion: (question: QuestionItem) => void;
}

const FORMAT_LABELS: Record<QuestionItem['format'], string> = {
  single_choice: 'Pilihan Ganda',
  true_false_matrix: 'Pilihan Ganda Kompleks (B/S)',
  statement_combination: 'Pilihan Ganda (Pernyataan 1–4)',
  integer_input: 'Isian Bilangan Cacah',
};

/**
 * Mengonversi pilihan A–E seperti "BSB" menjadi array ['B','S','B'] jika sesuai.
 */
function optionLabelToMatrix(question: QuestionItem, selectedKey: string): Array<'B' | 'S' | ''> {
  if (!question.options || !selectedKey) return ['', '', ''];
  const opt = question.options.find((o) => o.key === selectedKey);
  if (!opt || opt.label.length !== 3) return ['', '', ''];
  return opt.label.split('').map((ch) => (ch === 'B' || ch === 'S' ? ch : ''));
}

export function QuestionCard({
  question,
  userAnswer,
  isFlagged,
  reviewMode,
  onSelectAnswer,
  onToggleFlag,
  onReadQuestion,
}: QuestionCardProps) {
  const answered = Boolean(userAnswer && userAnswer.trim().length > 0);
  const correct = reviewMode ? isAnswerCorrect(question, userAnswer) : false;

  const currentMatrix =
    question.format === 'true_false_matrix' ? optionLabelToMatrix(question, userAnswer) : [];

  const handleMatrixCellClick = (rowIndex: number, val: 'B' | 'S') => {
    if (!question.options || !question.statements) return;
    // Ambil state saat ini; jika baris lain belum terisi, coba cari opsi yang paling cocok
    const nextRows = [...currentMatrix];
    nextRows[rowIndex] = val;
    const targetPattern = nextRows.join('');
    if (targetPattern.length === question.statements.length) {
      const exactMatch = question.options.find((o) => o.label === targetPattern);
      if (exactMatch) {
        onSelectAnswer(question.id, exactMatch.key);
        return;
      }
    }
    // Jika kombinasi belum lengkap / tidak ada di 5 opsi, pilih opsi pertama yang cocok pada posisi yang sudah dipilih
    const partialMatch = question.options.find((o) =>
      nextRows.every((cell, idx) => !cell || o.label[idx] === cell)
    );
    if (partialMatch) {
      onSelectAnswer(question.id, partialMatch.key);
    }
  };

  return (
    <article
      id={`soal-${question.id}`}
      className="mech-glow-box scroll-mt-24"
      aria-label={`Soal nomor ${question.id}`}
    >
      <div className="mech-glow-inner p-5 sm:p-6">
        {/* Baris Header Nomor Soal */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E6EEF7]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="inline-flex items-center justify-center min-w-[2.25rem] h-8 px-2.5 rounded-lg bg-[#0B1F3A] text-white font-display font-bold text-sm tabular-nums">
              {question.id}
            </span>
            <span className="text-xs sm:text-[13px] font-semibold text-[#0267C1]">
              {FORMAT_LABELS[question.format]}
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="text-xs sm:text-[13px] font-medium text-[#47607E]">
              Level: {question.difficultyLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {reviewMode && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold ${
                  !answered
                    ? 'text-[#64748B]'
                    : correct
                    ? 'text-[#059669]'
                    : 'text-[#DC2626]'
                }`}
              >
                {correct ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Benar</span>
                  </>
                ) : answered ? (
                  <>
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Salah (Kunci: {question.correctAnswer})</span>
                  </>
                ) : (
                  <span>Belum Dijawab (Kunci: {question.correctAnswer})</span>
                )}
              </span>
            )}

            <button
              type="button"
              onClick={() => onReadQuestion(question)}
              title={`Bacakan Soal ${question.id}`}
              aria-label={`Bacakan Soal ${question.id}`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6E4F2] bg-[#F8FBFF] text-xs font-semibold text-[#0267C1] hover:bg-[#EBF4FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Baca</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFlag(question.id)}
              aria-pressed={isFlagged}
              aria-label={isFlagged ? `Hapus tanda tinjau soal ${question.id}` : `Tandai soal ${question.id} untuk ditinjau`}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isFlagged
                  ? 'border-[#D97706] bg-[#FEF3C7] text-[#92400E]'
                  : 'border-[#D6E4F2] bg-white text-[#47607E] hover:bg-[#F4F8FC]'
              }`}
            >
              <Flag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
            </button>
          </div>
        </div>

        {/* Naskah Soal */}
        <div className="mt-4 text-[16px] sm:text-[17px] leading-[1.68] text-[#0B1F3A] font-medium whitespace-pre-line">
          {question.prompt}
        </div>

        {/* Matriks Benar / Salah (Soal 1, 8, 10, 15) */}
        {question.format === 'true_false_matrix' && question.statements && (
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#CBDDEE]">
            <table className="w-full min-w-[420px] border-collapse text-sm sm:text-[15px]">
              <thead>
                <tr className="bg-[#EBF4FC] text-[#0B1F3A]">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold border-b border-[#CBDDEE]">
                    Pernyataan
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-center font-bold w-24 border-b border-l border-[#CBDDEE]">
                    Benar
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-center font-bold w-24 border-b border-l border-[#CBDDEE]">
                    Salah
                  </th>
                </tr>
              </thead>
              <tbody>
                {question.statements.map((stmt, rIdx) => {
                  const rowVal = currentMatrix[rIdx] || '';
                  const keyVal = question.correctMatrix?.[rIdx];
                  return (
                    <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#F8FBFF]'}>
                      <td className="px-4 py-3 text-[#1E334D] border-t border-[#E2ECF5] leading-relaxed">
                        {stmt}
                        {reviewMode && keyVal && (
                          <span className="block mt-1 text-xs font-semibold text-[#0D9488]">
                            Kunci baris {rIdx + 1}: {keyVal === 'B' ? 'Benar' : 'Salah'}
                          </span>
                        )}
                      </td>
                      <td className="px-2 py-3 text-center border-t border-l border-[#E2ECF5]">
                        <button
                          type="button"
                          onClick={() => handleMatrixCellClick(rIdx, 'B')}
                          aria-label={`Pernyataan ${rIdx + 1} Benar`}
                          aria-pressed={rowVal === 'B'}
                          className={`w-10 h-10 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                            rowVal === 'B'
                              ? 'bg-[#0267C1] border-[#0267C1] text-white'
                              : 'bg-white border-[#CBDDEE] text-[#47607E] hover:border-[#0267C1]'
                          }`}
                        >
                          B
                        </button>
                      </td>
                      <td className="px-2 py-3 text-center border-t border-l border-[#E2ECF5]">
                        <button
                          type="button"
                          onClick={() => handleMatrixCellClick(rIdx, 'S')}
                          aria-label={`Pernyataan ${rIdx + 1} Salah`}
                          aria-pressed={rowVal === 'S'}
                          className={`w-10 h-10 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                            rowVal === 'S'
                              ? 'bg-[#0D9488] border-[#0D9488] text-white'
                              : 'bg-white border-[#CBDDEE] text-[#47607E] hover:border-[#0D9488]'
                          }`}
                        >
                          S
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="px-4 py-2 text-[12px] text-[#47607E] bg-[#F4F8FC] border-t border-[#CBDDEE]">
              Anda dapat menekan kotak <strong>B / S</strong> di tabel atau langsung memilih kombinasi <strong>(A)–(E)</strong> di bawah.
            </p>
          </div>
        )}

        {/* Pilihan Ganda (A–E) */}
        {question.options && question.options.length > 0 && (
          <div
            className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
            role="radiogroup"
            aria-label={`Pilihan jawaban soal ${question.id}`}
          >
            {question.options.map((opt) => {
              const isSelected = userAnswer === opt.key;
              const isKey = opt.key === question.correctAnswer;

              let stateStyle =
                'border-[#D6E4F2] bg-[#FBFDFF] text-[#0B1F3A] hover:border-[#0267C1] hover:bg-[#F0F7FF]';
              if (reviewMode) {
                if (isKey) {
                  stateStyle = 'border-[#059669] bg-[#ECFDF5] text-[#065F46]';
                } else if (isSelected && !isKey) {
                  stateStyle = 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]';
                } else {
                  stateStyle = 'border-[#E2ECF5] bg-white text-[#64748B]';
                }
              } else if (isSelected) {
                stateStyle =
                  'border-[#0267C1] bg-[#EBF4FC] text-[#034078] ring-2 ring-[#0267C1]/20';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectAnswer(question.id, opt.key)}
                  className={`w-full text-left flex items-center gap-3.5 px-4 py-3 rounded-xl border transition-all cursor-pointer min-h-[48px] ${stateStyle}`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 font-display ${
                      reviewMode && isKey
                        ? 'bg-[#059669] text-white'
                        : reviewMode && isSelected && !isKey
                        ? 'bg-[#DC2626] text-white'
                        : isSelected
                        ? 'bg-[#0267C1] text-white'
                        : 'bg-white border border-[#CBDDEE] text-[#0B1F3A]'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[15.5px] sm:text-base font-medium leading-snug tabular-nums">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Input Bilangan Cacah (Soal 7 & 20) */}
        {question.format === 'integer_input' && (
          <div className="mt-4">
            <label
              htmlFor={`input-soal-${question.id}`}
              className="block text-sm font-semibold text-[#0B1F3A] mb-2"
            >
              Jawaban Anda (bilangan cacah):
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`input-soal-${question.id}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={userAnswer}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/[^\d]/g, '');
                  onSelectAnswer(question.id, digitsOnly);
                }}
                placeholder={question.inputHint ?? 'Masukkan bilangan cacah'}
                className={`w-52 px-4 py-3 rounded-xl border-2 text-lg font-mono font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0267C1]/30 ${
                  reviewMode
                    ? correct
                      ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                      : 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]'
                    : 'border-[#CBDDEE] bg-[#F8FBFF] text-[#0B1F3A] focus:border-[#0267C1]'
                }`}
              />
              {question.inputUnit && (
                <span className="text-base font-semibold text-[#47607E]">
                  {question.inputUnit}
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-[#47607E]">
              Hanya ketik angka bulat non-negatif (0, 1, 2, ...), tanpa spasi, tanda titik, atau satuan.
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
