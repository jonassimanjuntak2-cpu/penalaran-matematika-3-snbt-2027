import type { IRTParams, IRTResult, QuestionItem, TopicStat } from '../types/exam';

/**
 * Probabilitas menjawab benar pada model IRT 3-Parameter Logistic (3PL):
 * P(theta) = c + (1 - c) / (1 + exp(-D * a * (theta - b)))
 * dengan konstanta penskalaan logistik D = 1.0 (konvensi model logistik standar).
 */
export function probability3PL(theta: number, params: IRTParams): number {
  const { a, b, c } = params;
  const z = -a * (theta - b);
  const clampedZ = Math.max(-35, Math.min(35, z));
  return c + (1 - c) / (1 + Math.exp(clampedZ));
}

/**
 * Log-likelihood untuk pola respons siswa pada nilai theta tertentu.
 * Soal yang tidak dijawab (null) tidak dimasukkan sebagai respons benar/salah pada likelihood,
 * melainkan ditangani terpisah sebagai respons bernilai salah (0) dalam evaluasi skor simulasi
 * agar konsisten dengan kebijakan try out (tidak ada penalti minus, skor kosong = 0).
 */
export function logLikelihood(
  theta: number,
  responses: Array<{ params: IRTParams; correct: boolean }>
): number {
  let ll = 0;
  for (const r of responses) {
    const p = probability3PL(theta, r.params);
    const safeP = Math.max(1e-12, Math.min(1 - 1e-12, p));
    ll += r.correct ? Math.log(safeP) : Math.log(1 - safeP);
  }
  return ll;
}

/**
 * First & second derivative of log-likelihood for 3PL MLE via Newton-Raphson.
 */
function likelihoodDerivatives(
  theta: number,
  responses: Array<{ params: IRTParams; correct: boolean }>
): { first: number; second: number; fisherInfo: number } {
  let first = 0;
  let second = 0;
  let fisherInfo = 0;

  for (const r of responses) {
    const { a, c } = r.params;
    const p = probability3PL(theta, r.params);
    const q = 1 - p;
    const safeP = Math.max(1e-12, Math.min(1 - 1e-12, p));
    const safeQ = Math.max(1e-12, Math.min(1 - 1e-12, q));

    // P* = (P - c) / (1 - c)
    const pStar = Math.max(1e-12, Math.min(1 - 1e-12, (safeP - c) / (1 - c)));
    const qStar = 1 - pStar;
    const dP = a * (1 - c) * pStar * qStar;

    // d^2P / dtheta^2 = a^2 * (1 - c) * pStar * qStar * (1 - 2 * pStar)
    const d2P = a * dP * (1 - 2 * pStar);

    if (r.correct) {
      first += dP / safeP;
      second += (d2P * safeP - dP * dP) / (safeP * safeP);
    } else {
      first -= dP / safeQ;
      second -= (d2P * safeQ + dP * dP) / (safeQ * safeQ);
    }

    // Fisher Information: (dP)^2 / (P * Q)
    fisherInfo += (dP * dP) / (safeP * safeQ);
  }

  return { first, second, fisherInfo };
}

/**
 * Density normal standar N(0, 1) sebagai prior untuk estimasi Bayesian EAP.
 */
function standardNormalPdf(theta: number): number {
  return Math.exp(-0.5 * theta * theta) / Math.sqrt(2 * Math.PI);
}

/**
 * Estimasi kemampuan theta menggunakan Bayesian Expected A Posteriori (EAP)
 * melalui kuadratur numerik (grid -4.0 s.d. +4.0). Stabil untuk semua pola jawaban ekstrem.
 */
export function estimateThetaEAP(
  responses: Array<{ params: IRTParams; correct: boolean }>
): { theta: number; standardError: number } {
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const steps = 160;
  const h = (maxTheta - minTheta) / steps;

  const logWeights: number[] = [];
  const grid: number[] = [];
  let maxLogW = -Infinity;

  for (let i = 0; i <= steps; i++) {
    const t = minTheta + i * h;
    const logPrior = Math.log(Math.max(1e-300, standardNormalPdf(t)));
    const ll = logLikelihood(t, responses);
    const lw = ll + logPrior;
    grid.push(t);
    logWeights.push(lw);
    if (lw > maxLogW) maxLogW = lw;
  }

  let sumW = 0;
  let sumThetaW = 0;
  for (let i = 0; i <= steps; i++) {
    const w = Math.exp(logWeights[i] - maxLogW);
    sumW += w;
    sumThetaW += grid[i] * w;
  }

  const mean = sumW > 0 ? sumThetaW / sumW : 0;

  let sumVarW = 0;
  for (let i = 0; i <= steps; i++) {
    const w = Math.exp(logWeights[i] - maxLogW);
    sumVarW += (grid[i] - mean) * (grid[i] - mean) * w;
  }

  const variance = sumW > 0 ? sumVarW / sumW : 1;
  return {
    theta: Math.max(-3.5, Math.min(3.5, mean)),
    standardError: Math.sqrt(Math.max(0.01, variance)),
  };
}

/**
 * Estimasi kemampuan theta menggunakan Maximum Likelihood Estimation (MLE) via
 * grid-search awal diikuti Newton-Raphson; otomatis beralih ke Bayesian EAP
 * jika pola jawaban ekstrem (semua benar / semua salah) atau MLE tidak konvergen.
 */
export function estimateThetaMLEWithFallback(
  responses: Array<{ params: IRTParams; correct: boolean }>
): { theta: number; standardError: number; method: 'MLE' | 'EAP (Bayesian Fallback)' } {
  const correctCount = responses.filter((r) => r.correct).length;
  const total = responses.length;

  // Pola jawaban ekstrem: MLE menuju -Inf atau +Inf -> wajib fallback EAP
  if (total === 0 || correctCount === 0 || correctCount === total) {
    const eap = estimateThetaEAP(responses);
    return { ...eap, method: 'EAP (Bayesian Fallback)' };
  }

  // Pencarian titik awal terbaik pada grid untuk menghindari optimum lokal di 3PL
  let bestGridTheta = 0;
  let bestLL = -Infinity;
  for (let t = -3.0; t <= 3.0; t += 0.25) {
    const ll = logLikelihood(t, responses);
    if (ll > bestLL) {
      bestLL = ll;
      bestGridTheta = t;
    }
  }

  let theta = bestGridTheta;
  let converged = false;

  for (let iter = 0; iter < 30; iter++) {
    const { first, second } = likelihoodDerivatives(theta, responses);
    if (!Number.isFinite(first) || !Number.isFinite(second) || Math.abs(second) < 1e-6) {
      break;
    }
    // Pastikan arah langkah menaikkan log-likelihood (gunakan |second| saat konkavitas terganggu)
    const step = second < 0 ? -first / second : first / Math.abs(second);
    const boundedStep = Math.max(-0.5, Math.min(0.5, step));
    const nextTheta = Math.max(-3.5, Math.min(3.5, theta + boundedStep));

    if (Math.abs(nextTheta - theta) < 1e-4) {
      theta = nextTheta;
      converged = true;
      break;
    }
    theta = nextTheta;
  }

  // Validasi konvergensi & apakah masih berada di batas ekstrem
  const { fisherInfo } = likelihoodDerivatives(theta, responses);
  if (!converged || Math.abs(theta) >= 3.45 || !Number.isFinite(fisherInfo) || fisherInfo < 0.05) {
    const eap = estimateThetaEAP(responses);
    return { ...eap, method: 'EAP (Bayesian Fallback)' };
  }

  return {
    theta,
    standardError: 1 / Math.sqrt(fisherInfo),
    method: 'MLE',
  };
}

/**
 * Konversi nilai kemampuan theta [-3, +3] ke rentang skor 200–800 secara mulus dan terdefinisi baik.
 * Menggunakan skala linear-terpotong terhadap distribusi kemampuan terstandar:
 * theta = 0 -> skor 500; tiap 1 simpangan baku -> 100 poin (dibatasi 200..800).
 */
export function thetaToScaledScore(theta: number): number {
  const raw = 500 + theta * 100;
  return Math.round(Math.max(200, Math.min(800, raw)));
}

/**
 * Normalisasi jawaban siswa untuk pencocokan kunci (khusus PG dan isian bilangan cacah).
 */
export function normalizeAnswer(value: string | undefined): string {
  if (!value) return '';
  return value.trim().toUpperCase().replace(/\s+/g, '');
}

/**
 * Menilai apakah jawaban siswa benar untuk suatu soal.
 */
export function isAnswerCorrect(question: QuestionItem, rawUserAnswer: string | undefined): boolean {
  const cleaned = normalizeAnswer(rawUserAnswer);
  if (!cleaned) return false;
  if (question.format === 'integer_input') {
    // Terima hanya bilangan cacah (tanpa huruf/desimal)
    if (!/^\d+$/.test(cleaned)) return false;
    return Number(cleaned) === Number(question.correctAnswer);
  }
  return cleaned === normalizeAnswer(question.correctAnswer);
}

export function getPerformanceCategory(score: number): { label: string; summary: string } {
  if (score >= 700) {
    return {
      label: 'Sangat Unggul (Level PTN Top)',
      summary:
        'Kemampuan penalaran kuantitatif dan pemecahan masalah HOTS Anda sangat tajam. Anda konsisten menaklukkan soal dengan tingkat kesulitan tinggi.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Unggul & Siap Bersaing',
      summary:
        'Penguasaan konsep inti dan interpretasi stimulus sudah sangat baik. Sedikit penguatan pada soal jebakan multi-syarat akan mendorong skor menembus 700+.',
    };
  }
  if (score >= 500) {
    return {
      label: 'Cukup Kuat (Menengah Atas)',
      summary:
        'Fondasi berhitung dan pemahaman stimulus sudah terbentuk dengan baik, namun ketelitian pada soal berlapis (diskon bersyarat, geometri ruang, eksponensial) masih perlu diasah.',
    };
  }
  if (score >= 400) {
    return {
      label: 'Perlu Penguatan Konsep',
      summary:
        'Beberapa soal dasar berhasil dikerjakan, tetapi masih sering terjebak distraktor dan belum optimal dalam memodelkan informasi dari stimulus kompleks.',
    };
  }
  return {
    label: 'Fondasi Awal (Perlu Latihan Intensif)',
    summary:
      'Gunakan pembahasan terstruktur dan trik cepat pada setiap slide untuk membangun pemahaman bertahap dari identifikasi informasi hingga pemodelan matematis.',
    };
}

/**
 * Menghitung seluruh ringkasan hasil try out berbasis IRT 3PL simulasi.
 */
export function evaluateExamIRT(
  questions: QuestionItem[],
  answers: Record<number, string>
): IRTResult {
  const itemResults: IRTResult['itemResults'] = [];
  const responses: Array<{ params: IRTParams; correct: boolean }> = [];

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const topicMap = new Map<
    string,
    { total: number; correct: number; wrong: number; unanswered: number; sumB: number }
  >();

  for (const q of questions) {
    const userRaw = answers[q.id];
    const hasAnswer = Boolean(userRaw && userRaw.trim().length > 0);
    const correct = hasAnswer && isAnswerCorrect(q, userRaw);

    let status: 'correct' | 'wrong' | 'unanswered';
    if (!hasAnswer) {
      status = 'unanswered';
      unansweredCount++;
    } else if (correct) {
      status = 'correct';
      correctCount++;
    } else {
      status = 'wrong';
      wrongCount++;
    }

    itemResults.push({
      questionId: q.id,
      topic: q.topic,
      difficulty: q.irt.b,
      userAnswer: hasAnswer ? userRaw.trim() : '',
      correctAnswer: q.correctAnswer,
      status,
    });

    responses.push({ params: q.irt, correct });

    const entry = topicMap.get(q.topic) ?? {
      total: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
      sumB: 0,
    };
    entry.total++;
    entry.sumB += q.irt.b;
    if (status === 'correct') entry.correct++;
    else if (status === 'wrong') entry.wrong++;
    else entry.unanswered++;
    topicMap.set(q.topic, entry);
  }

  const estimation = estimateThetaMLEWithFallback(responses);
  const scaledScore = thetaToScaledScore(estimation.theta);
  const totalQuestions = questions.length;
  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const { label: categoryLabel, summary: categorySummary } = getPerformanceCategory(scaledScore);

  const topicStats: TopicStat[] = Array.from(topicMap.entries()).map(([topic, s]) => ({
    topic,
    total: s.total,
    correct: s.correct,
    wrong: s.wrong,
    unanswered: s.unanswered,
    accuracy: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
    avgDifficulty: s.total > 0 ? Number((s.sumB / s.total).toFixed(2)) : 0,
  }));

  // Susun rekomendasi belajar berbasis topik terlemah
  const sortedWeak = [...topicStats].sort((a, b) => a.accuracy - b.accuracy);
  const recommendations: string[] = [];

  for (const ts of sortedWeak) {
    if (ts.accuracy < 75) {
      recommendations.push(
        `Prioritaskan pendalaman pada topik "${ts.topic}" (ketepatan ${ts.accuracy}% — ${ts.correct}/${ts.total} benar). Pelajari ulang pemetaan informasi stimulus dan bagian Trik Cepat di pembahasan.`
      );
    }
  }

  if (unansweredCount > 0) {
    recommendations.push(
      `Terdapat ${unansweredCount} soal yang belum terjawab. Dalam simulasi SNBT tanpa penalti pengurangan nilai, pastikan seluruh soal diisi dengan estimasi terbaik yang terukur.`
    );
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Seluruh topik telah dikuasai dengan tingkat ketepatan sangat tinggi (>= 75%). Pertahankan kecepatan analisis dan latih variasi soal HOTS baru untuk menjaga konsistensi menuju skor puncak.'
    );
  }

  return {
    theta: Number(estimation.theta.toFixed(3)),
    standardError: Number(estimation.standardError.toFixed(3)),
    estimationMethod: estimation.method,
    scaledScore,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    categoryLabel,
    categorySummary,
    topicStats,
    recommendations,
    itemResults,
  };
}
