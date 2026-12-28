export type QuestionFormat =
  | 'single_choice'
  | 'true_false_matrix'
  | 'statement_combination'
  | 'integer_input';

export type StimulusType =
  | 'narrative_table'
  | 'narrative'
  | 'narrative_image_diagram3d'
  | 'narrative_pie_flowchart'
  | 'narrative_schematic';

export interface IRTParams {
  /** Daya pembeda (discrimination) */
  a: number;
  /** Tingkat kesulitan (difficulty), tipikal -2.5 s.d. +2.5 */
  b: number;
  /** Parameter tebakan semu (pseudo-guessing) */
  c: number;
}

export interface OptionItem {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  label: string;
}

export interface ExplanationContent {
  answerSummary: string;
  keyInformation: string[];
  mathConcept: string;
  formalSteps: string[];
  whyCorrect: string;
  distractorAnalysis: string[];
  quickTrick: string;
  gacorTips: string;
}

export interface QuestionItem {
  id: number;
  groupId: string;
  format: QuestionFormat;
  topic: string;
  difficultyLabel: 'Menengah' | 'Sulit' | 'HOTS Tinggi';
  lang: 'id-ID' | 'en-US';
  irt: IRTParams;
  prompt: string;
  /** Pernyataan untuk soal true_false_matrix (3 baris) atau statement_combination (4 nomor) */
  statements?: string[];
  /** Opsi pilihan ganda (A-E) untuk single_choice, true_false_matrix, statement_combination */
  options?: OptionItem[];
  /** Placeholder / satuan untuk isian singkat bilangan cacah */
  inputUnit?: string;
  inputHint?: string;
  /** Kunci jawaban: 'A'..'E' untuk PG, atau string bilangan cacah untuk integer_input */
  correctAnswer: string;
  /** Jawaban matriks B/S yang selaras dengan kunci jawaban (mis. ['B', 'S', 'B']) */
  correctMatrix?: Array<'B' | 'S'>;
  /** Teks khusus untuk pembacaan narator (Web Speech API) agar deskriptif dan bebas simbol aneh */
  narrationText: string;
  /** Teks pembahasan lengkap 8 komponen */
  explanation: ExplanationContent;
}

export interface StimulusTableRow {
  item: string;
  price: string;
  storeA: string;
  storeB: string;
}

export interface StimulusGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  stimulusType: StimulusType;
  topic: string;
  questionIds: number[];
  lang: 'id-ID' | 'en-US';
  /** Paragraf narasi pembuka */
  paragraphs: string[];
  /** Catatan / aturan tambahan yang menyertai stimulus */
  rules?: string[];
  /** Data tabel khusus untuk Teks 1 */
  tableData?: {
    caption: string;
    headers: string[];
    rows: StimulusTableRow[];
  };
  /** Deskripsi lisan stimulus (termasuk data tabel/diagram/grafik) untuk narator */
  narrationText: string;
  /** Deskripsi teks alternatif stimulus visual */
  visualCaption?: string;
}

export interface ExamProgress {
  /** Jawaban user per nomor soal (key: id soal string/number) */
  answers: Record<number, string>;
  /** Status tandai tinjau kembali */
  flagged: Record<number, boolean>;
  /** Slide/kelompok aktif (index 0..4) */
  currentGroupIndex: number;
  /** Mode tampilan: cover | exam | result */
  view: 'cover' | 'exam' | 'result';
  /** Apakah mode tinjau hasil aktif saat berada di halaman exam */
  reviewMode: boolean;
  /** Timestamp terakhir diperbarui */
  updatedAt: number;
  /** Timestamp selesai try out (jika sudah submit) */
  submittedAt: number | null;
}

export interface TopicStat {
  topic: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
  avgDifficulty: number;
}

export interface IRTResult {
  theta: number;
  standardError: number;
  estimationMethod: 'MLE' | 'EAP (Bayesian Fallback)';
  scaledScore: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  categoryLabel: string;
  categorySummary: string;
  topicStats: TopicStat[];
  recommendations: string[];
  itemResults: Array<{
    questionId: number;
    topic: string;
    difficulty: number;
    userAnswer: string;
    correctAnswer: string;
    status: 'correct' | 'wrong' | 'unanswered';
  }>;
}
