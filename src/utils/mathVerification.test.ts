import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, STIMULUS_GROUPS } from '../data/examData';

const findQ = (id: number) => {
  const q = ALL_QUESTIONS.find((item) => item.id === id);
  assert.ok(q, `Question ${id} must exist`);
  return q;
};

test('Struktur soal sesuai PDF: tepat 20 soal, urutan 1-20, 5 kelompok stimulus', () => {
  assert.equal(ALL_QUESTIONS.length, 20);
  assert.equal(STIMULUS_GROUPS.length, 5);
  assert.deepEqual(
    ALL_QUESTIONS.map((q) => q.id),
    Array.from({ length: 20 }, (_, i) => i + 1)
  );
  assert.deepEqual(
    STIMULUS_GROUPS.map((g) => g.questionIds),
    [
      [1, 2, 3, 4],
      [5, 6, 7, 8],
      [9, 10, 11, 12],
      [13, 14, 15, 16],
      [17, 18, 19, 20],
    ]
  );
});

test('TEKS 1 (Soal 1-4): verifikasi aritmetika diskon bertingkat, layanan, cashback, dan PPN', () => {
  // Harga setelah diskon barang
  const tablet = { A: 2_000_000 * 0.8 * 0.8, B: 2_000_000 * 0.65 };
  const keyboard = { A: 1_000_000 * 0.75 * 0.8, B: 1_000_000 * 0.58 };
  const headphone = { A: 1_500_000 * 0.7 * 0.9, B: 1_500_000 * 0.62 };
  const webcam = { A: 1_200_000 * 0.8 * 0.75, B: 1_200_000 * 0.9 * 0.7 };

  const checkout = (sumA: number, sumB: number) => {
    const payA = sumA > 0 ? sumA + (sumA < 2_000_000 ? 20_000 : 0) : 0;
    const payB = sumB > 0 ? sumB - (sumB >= 1_500_000 ? 30_000 : 0) : 0;
    return payA + payB;
  };

  // Soal 1: 1 tablet + 1 keyboard + 1 headphone
  const items1 = [tablet, keyboard, headphone];
  let min1 = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    let a = 0;
    let b = 0;
    items1.forEach((it, idx) => {
      if ((mask >> idx) & 1) a += it.A;
      else b += it.B;
    });
    min1 = Math.min(min1, checkout(a, b));
  }
  const allQuantum1 = checkout(0, tablet.B + keyboard.B + headphone.B);
  const splitQ1 = checkout(tablet.A, keyboard.B + headphone.B);
  assert.equal(min1, 2_780_000);
  assert.equal(allQuantum1, min1); // B
  assert.equal(splitQ1 < allQuantum1, false); // S (sama persis!)
  assert.equal(min1 === 2_780_000, true); // B
  assert.equal(findQ(1).correctAnswer, 'B');
  assert.deepEqual(findQ(1).correctMatrix, ['B', 'S', 'B']);

  // Soal 2: 1 tablet + 1 keyboard + 1 webcam
  const items2 = [tablet, keyboard, webcam];
  let min2 = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    let a = 0;
    let b = 0;
    items2.forEach((it, idx) => {
      if ((mask >> idx) & 1) a += it.A;
      else b += it.B;
    });
    min2 = Math.min(min2, checkout(a, b));
  }
  assert.equal(min2, 2_580_000);
  assert.equal(findQ(2).correctAnswer, 'B');

  // Soal 3: anggaran 2.450.000
  const budget = 2_450_000;
  const p1 = checkout(tablet.A, 2 * keyboard.B) <= budget;
  const p2 = checkout(0, tablet.B + 2 * keyboard.B) <= budget;
  const p3 = checkout(2 * headphone.A, keyboard.B) <= budget;
  const p4 = checkout(0, 2 * headphone.B + keyboard.B) <= budget;
  assert.deepEqual([p1, p2, p3, p4], [false, true, false, true]);
  assert.equal(findQ(3).correctAnswer, 'C');

  // Soal 4: 1 headphone + 1 webcam di Quantum + PPN 11% setelah cashback
  const sub4 = checkout(0, headphone.B + webcam.B);
  const total4 = Math.round(sub4 * 1.11);
  assert.equal(total4, 1_838_160);
  assert.equal(findQ(4).correctAnswer, 'A');
});

test('TEKS 2 (Soal 5-8): verifikasi jarak, jam mulai, kecepatan tepat waktu, dan skenario B/S', () => {
  // d/32 - d/60 = (27 + 8)/60 = 7/12
  const d = (35 / 60) / (1 / 32 - 1 / 60);
  assert.equal(Math.round(d), 40);
  assert.equal(findQ(5).correctAnswer, 'C');

  // Jam mulai: 06:42 + 40 mnt + 8 mnt = 07:30 WIB (450 mnt dari 00:00)
  const startMin = 6 * 60 + 42 + (40 / 60) * 60 + 8;
  assert.equal(startMin, 7 * 60 + 30);
  assert.equal(findQ(6).correctAnswer, 'D');

  // Kecepatan tepat waktu untuk T = 48 mnt
  const vExact = 40 / (48 / 60);
  assert.equal(vExact, 50);
  assert.equal(findQ(7).correctAnswer, '50');
  assert.equal(findQ(7).format, 'integer_input');

  // Soal 8 B/S
  const s1Time = (20 / 40 + 20 / 60) * 60; // 50 mnt != 48 mnt
  const s2Arrival = 6 * 60 + 34 + (40 / 40) * 60; // 07:34 (telat 4 mnt)
  const s3Arrival = 6 * 60 + 42 + (40 / 75) * 60; // 07:14
  assert.equal(s1Time === 48, false); // S
  assert.equal(s2Arrival - startMin === 4, true); // B
  assert.equal(s3Arrival === 7 * 60 + 14, true); // B
  assert.equal(findQ(8).correctAnswer, 'D');
  assert.deepEqual(findQ(8).correctMatrix, ['S', 'B', 'B']);
});

test('TEKS 3 (Soal 9-12): verifikasi volume, kawat, luas terbuka, luas kain, dan biaya cat', () => {
  const s2 = 42;
  const s1 = 18;
  const m = 20;
  const delta = (s2 - s1) / 2; // 12
  const tSlant = Math.sqrt(m * m - delta * delta); // 16
  assert.equal(tSlant, 16);

  const hSq = tSlant * tSlant - delta * delta; // 112 = 16 * 7
  assert.equal(hSq, 16 * 7);
  // V = (4 * sqrt(7) / 3) * (42^2 + 42*18 + 18^2)
  const vCoeff = (4 / 3) * (s2 * s2 + s2 * s1 + s1 * s1);
  assert.equal(vCoeff, 3792);
  assert.equal(findQ(9).correctAnswer, 'E');

  // Soal 10: kawat = 320, terbuka = 2088, tinggi trapesium != 20
  const wire = 4 * (s2 + s1 + m);
  const openArea = s2 * s2 + s1 * s1;
  assert.equal(wire, 320);
  assert.equal(openArea, 2088);
  assert.notEqual(tSlant, 20);
  assert.equal(findQ(10).correctAnswer, 'A');
  assert.deepEqual(findQ(10).correctMatrix, ['B', 'B', 'S']);

  // Soal 11: luas kain = 4 * 0.5 * (42 + 18) * 16 = 1920
  const clothArea = 4 * 0.5 * (s2 + s1) * tSlant;
  assert.equal(clothArea, 1920);
  assert.equal(findQ(11).correctAnswer, 'C');

  // Soal 12: cadangan 10%, 120 cm2/kaleng, Rp 35.000/kaleng bulat ke atas
  const cans = Math.ceil((clothArea * 1.1) / 120);
  assert.equal(cans, 18);
  assert.equal(cans * 35_000, 630_000);
  assert.equal(findQ(12).correctAnswer, 'D');
});

test('TEKS 4 (Soal 13-16): verifikasi diagram lingkaran, flowchart, produksi, dan pendapatan', () => {
  const d1 = 1200;
  const d2 = 1800;
  const d3 = 3000;
  const total = d1 + d2 + d3;
  assert.equal(total, 6000);

  // Soal 13: susu kedelai 3 hari (40% * 35% * 6000 * 12)
  const milkLiters = total * 0.4 * 0.35 * 12;
  assert.equal(Math.round(milkLiters), 10_080);
  assert.equal(findQ(13).correctAnswer, 'B');

  // Soal 14: tempe hari ke-1, rasio 500g:250g = 2:1, rusak 20% dan 15%, Rp 600/50g
  const tempe1 = d1 * 0.6; // 720
  const packs500 = (tempe1 * 2) / 3 * 3; // 1440
  const packs250 = (tempe1 * 1) / 3 * 6; // 1440
  const rev14 = packs500 * 0.8 * 6000 + packs250 * 0.85 * 3000;
  assert.equal(rev14, 10_584_000);
  assert.equal(findQ(14).correctAnswer, 'B');

  // Soal 15: B/S
  assert.equal(Math.round(d2 * 0.6), 1080); // B
  assert.equal(d1 * 0.4 * 0.65 > 0.5 * (d1 * 0.6), false); // 312 > 360 -> S
  assert.equal(
    Math.round(d3 * 0.4 * 0.35) === Math.round(d1 * 0.4 * 0.35) + Math.round(d2 * 0.4 * 0.35),
    true
  ); // B
  assert.equal(findQ(15).correctAnswer, 'C');
  assert.deepEqual(findQ(15).correctMatrix, ['B', 'S', 'B']);

  // Soal 16: tahu hari ke-3, susut 5%, Rp 600/potong
  const tofu3Kg = d3 * 0.4 * 0.65; // 780
  const tofuRev = tofu3Kg * 45 * 0.95 * 600;
  assert.equal(Math.round(tofuRev), 20_007_000);
  assert.equal(findQ(16).correctAnswer, 'C');
});

test('TEKS 5 (Soal 17-20): verifikasi model eksponensial dua tumpahan minyak', () => {
  const rA = (t: number) => 8 * Math.pow(2, t / 2);
  const rB = (t: number) => 1 * Math.pow(8, t / 2);
  const hA = (t: number) => 0.8 * Math.pow(8 / rA(t), 2);
  const hB = (t: number) => 0.6 * Math.pow(1 / rB(t), 2);

  // Soal 17: rA(3) == rB(3)
  assert.ok(Math.abs(rA(3) - rB(3)) < 1e-9);
  assert.equal(findQ(17).correctAnswer, 'C');

  // Soal 18: ratio multiplier dalam 1 jam adalah 4x -> 1.5 * 4 = 6
  const ratioT0 = hA(2) / hB(2);
  const ratioT1 = hA(3) / hB(3);
  assert.ok(Math.abs(ratioT1 / ratioT0 - 4) < 1e-9);
  assert.equal(1.5 * 4, 6);
  assert.equal(findQ(18).correctAnswer, 'D');

  // Soal 19: hB menjadi 1/64 dalam 2 jam
  assert.ok(Math.abs(hB(4) / hB(2) - 1 / 64) < 1e-9);
  assert.equal(findQ(19).correctAnswer, 'B');

  // Soal 20: bersinggungan luar rA(6) + rB(6) = 576
  assert.equal(rA(6) + rB(6), 576);
  assert.equal(findQ(20).correctAnswer, '6');
  assert.equal(findQ(20).format, 'integer_input');
});
