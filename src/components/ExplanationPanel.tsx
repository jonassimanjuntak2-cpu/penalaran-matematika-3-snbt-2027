import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  KeyRound,
  Lightbulb,
  ListChecks,
  Volume2,
  Zap,
} from 'lucide-react';
import type { QuestionItem } from '../types/exam';

interface ExplanationPanelProps {
  questions: QuestionItem[];
  onReadExplanation: (question: QuestionItem) => void;
}

export function ExplanationPanel({ questions, onReadExplanation }: ExplanationPanelProps) {
  return (
    <section
      aria-label="Pembahasan Lengkap"
      className="space-y-5 mt-5"
    >
      {questions.map((q) => {
        const exp = q.explanation;
        return (
          <div
            key={q.id}
            className="bg-white border border-[#BBD6F0] rounded-2xl overflow-hidden shadow-[0_8px_24px_-16px_rgba(2,103,193,0.22)]"
          >
            {/* Header Kunci Jawaban */}
            <div className="bg-gradient-to-r from-[#0B1F3A] to-[#034078] px-5 py-3.5 text-white flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <KeyRound className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                <h3 className="text-sm sm:text-base font-bold">
                  Pembahasan Soal {q.id} — Kunci: {exp.answerSummary}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onReadExplanation(q)}
                aria-label={`Bacakan pembahasan soal ${q.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bacakan Pembahasan</span>
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5 text-[15px] leading-relaxed text-[#1E334D]">
              {/* 1 & 2: Informasi Penting */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0267C1] mb-2">
                  <ListChecks className="w-4 h-4" aria-hidden="true" />
                  <span>Identifikasi Informasi Penting</span>
                </h4>
                <ul className="list-disc pl-5 space-y-1">
                  {exp.keyInformation.map((info, i) => (
                    <li key={i}>{info}</li>
                  ))}
                </ul>
              </div>

              {/* 3: Konsep Matematika */}
              <div className="bg-[#F4F8FC] border border-[#D6E4F2] rounded-xl p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#034078] mb-1.5">
                  <BookMarked className="w-4 h-4 text-[#0267C1]" aria-hidden="true" />
                  <span>Konsep Matematika yang Digunakan</span>
                </h4>
                <p className="font-medium text-[#0B1F3A]">{exp.mathConcept}</p>
              </div>

              {/* 4: Penyelesaian Formal */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2">
                  Penyelesaian Formal Secara Sistematis
                </h4>
                <ol className="space-y-2 list-decimal pl-5 marker:font-bold marker:text-[#0267C1]">
                  {exp.formalSteps.map((step, i) => (
                    <li key={i} className="tabular-nums">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* 5: Mengapa Benar */}
              <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#065F46] mb-1.5">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Mengapa Jawaban Ini Benar</span>
                </h4>
                <p className="text-[#064E3B]">{exp.whyCorrect}</p>
              </div>

              {/* 6: Analisis Distraktor */}
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#92400E] mb-1.5">
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>Analisis Kesalahan / Jebakan Pilihan Lain</span>
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-[#78350F]">
                  {exp.distractorAnalysis.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              {/* 7 & 8: Trik Cepat & Tips Gacor */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#EBF4FC] border border-[#BAE0FD] rounded-xl p-4">
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0267C1] mb-1.5">
                    <Zap className="w-4 h-4" aria-hidden="true" />
                    <span>TRIK CEPAT (SNBT)</span>
                  </h4>
                  <p className="text-[#0B1F3A] font-medium">{exp.quickTrick}</p>
                </div>
                <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-xl p-4">
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-1.5">
                    <Lightbulb className="w-4 h-4" aria-hidden="true" />
                    <span>TIPS GACOR</span>
                  </h4>
                  <p className="text-[#115E59] font-medium">{exp.gacorTips}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
