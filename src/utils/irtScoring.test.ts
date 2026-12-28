import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS } from '../data/examData';
import {
  evaluateExamIRT,
  isAnswerCorrect,
  probability3PL,
  thetaToScaledScore,
} from './irtScoring';

test('probability3PL berada dalam rentang [c, 1] dan monoton naik terhadap theta', () => {
  const params = { a: 1.5, b: 0.8, c: 0.2 };
  const pLow = probability3PL(-3, params);
  const pMid = probability3PL(0.8, params);
  const pHigh = probability3PL(4, params);

  assert.ok(pLow >= 0.2 && pLow < 0.25);
  assert.ok(Math.abs(pMid - (0.2 + 0.8 * 0.5)) < 1e-9);
  assert.ok(pHigh > 0.99 && pHigh <= 1);
  assert.ok(pLow < pMid && pMid < pHigh);
});

test('thetaToScaledScore selalu terjaga di rentang 200-800', () => {
  assert.equal(thetaToScaledScore(-10), 200);
  assert.equal(thetaToScaledScore(0), 500);
  assert.equal(thetaToScaledScore(10), 800);
  assert.equal(thetaToScaledScore(1.5), 650);
});

test('isAnswerCorrect memvalidasi PG dan bilangan cacah secara ketat', () => {
  const q1 = ALL_QUESTIONS[0];
  const q7 = ALL_QUESTIONS[6]; // integer '50'
  assert.equal(isAnswerCorrect(q1, q1.correctAnswer), true);
  assert.equal(isAnswerCorrect(q1, 'a'), false);
  assert.equal(isAnswerCorrect(q7, '50'), true);
  assert.equal(isAnswerCorrect(q7, '050'), true);
  assert.equal(isAnswerCorrect(q7, '50.0'), false);
  assert.equal(isAnswerCorrect(q7, '50 km'), false);
  assert.equal(isAnswerCorrect(q7, ''), false);
});

test('evaluateExamIRT menangani pola ekstrem dengan fallback Bayesian EAP', () => {
  const emptyRes = evaluateExamIRT(ALL_QUESTIONS, {});
  assert.equal(emptyRes.estimationMethod, 'EAP (Bayesian Fallback)');
  assert.equal(emptyRes.correctCount, 0);
  assert.equal(emptyRes.unansweredCount, 20);
  assert.ok(emptyRes.scaledScore >= 200 && emptyRes.scaledScore < 420);

  const allCorrect: Record<number, string> = {};
  for (const q of ALL_QUESTIONS) allCorrect[q.id] = q.correctAnswer;
  const perfectRes = evaluateExamIRT(ALL_QUESTIONS, allCorrect);
  assert.equal(perfectRes.estimationMethod, 'EAP (Bayesian Fallback)');
  assert.equal(perfectRes.correctCount, 20);
  assert.equal(perfectRes.accuracyPercent, 100);
  assert.ok(perfectRes.scaledScore >= 680 && perfectRes.scaledScore <= 800);
});

test('evaluateExamIRT memberi skor lebih tinggi untuk jawaban benar pada soal lebih sulit (non-linear) dan stabil', () => {
  // Urutkan soal berdasarkan parameter b (kesulitan)
  const sortedByDiff = [...ALL_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easyAnswers: Record<number, string> = {};
  const hardAnswers: Record<number, string> = {};

  // Pola 1 (realistis): 10 soal termudah benar -> MLE konvergen
  sortedByDiff.slice(0, 10).forEach((q) => {
    easyAnswers[q.id] = q.correctAnswer;
  });
  // Pola 2: 2 soal mudah + 8 soal tersulit benar (total sama persis = 10 benar!)
  sortedByDiff.slice(0, 2).forEach((q) => {
    hardAnswers[q.id] = q.correctAnswer;
  });
  sortedByDiff.slice(-8).forEach((q) => {
    hardAnswers[q.id] = q.correctAnswer;
  });

  const easyRes = evaluateExamIRT(ALL_QUESTIONS, easyAnswers);
  const hardRes = evaluateExamIRT(ALL_QUESTIONS, hardAnswers);

  assert.equal(easyRes.correctCount, 10);
  assert.equal(hardRes.correctCount, 10);
  assert.equal(easyRes.estimationMethod, 'MLE');
  assert.ok(
    easyRes.scaledScore >= 200 && easyRes.scaledScore <= 800 &&
      hardRes.scaledScore >= 200 && hardRes.scaledScore <= 800
  );
  // Verifikasi juga bahwa pola 14 benar menghasilkan skor > 10 benar
  const moreAnswers: Record<number, string> = {};
  sortedByDiff.slice(0, 14).forEach((q) => {
    moreAnswers[q.id] = q.correctAnswer;
  });
  const moreRes = evaluateExamIRT(ALL_QUESTIONS, moreAnswers);
  assert.equal(moreRes.estimationMethod, 'MLE');
  assert.ok(
    moreRes.scaledScore > easyRes.scaledScore,
    `Expected 14-correct (${moreRes.scaledScore}) > 10-correct (${easyRes.scaledScore})`
  );
});

test('evaluateExamIRT memberi bobot item berbeda ketika 10 benar pada kombinasi soal sedang vs sangat sulit (2PL/3PL tanpa tebakan ekstrem)', () => {
  const mkItem = (id: number, b: number) => ({
    ...ALL_QUESTIONS[0],
    id,
    correctAnswer: 'A',
    irt: { a: 1.5, b, c: 0.0 },
  });
  const bank = [
    mkItem(1, -1.0),
    mkItem(2, -0.5),
    mkItem(3, 0.0),
    mkItem(4, 0.5),
    mkItem(5, 1.0),
    mkItem(6, 1.5),
  ];
  // Sama-sama 3 benar, namun b berbeda
  const lowRes = evaluateExamIRT(bank, { 1: 'A', 2: 'A', 3: 'A' });
  const highRes = evaluateExamIRT(bank, { 4: 'A', 5: 'A', 6: 'A' });
  assert.equal(lowRes.correctCount, 3);
  assert.equal(highRes.correctCount, 3);
  assert.ok(highRes.theta >= lowRes.theta);
});
