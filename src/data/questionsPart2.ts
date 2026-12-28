import type { QuestionItem } from '../types/exam';

export const QUESTIONS_PART_2: QuestionItem[] = [
  // ================= TEKS 3: SOAL 11 & 12 =================
  {
    id: 11,
    groupId: 'teks-3',
    format: 'single_choice',
    topic: 'Geometri Ruang (Limas Terpancung)',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.4, b: 0.7, c: 0.2 },
    prompt: 'Luas minimum kain linen yang diperlukan Nadia untuk menutup keempat sisi tegak kap lampu adalah ... cm².',
    options: [
      { key: 'A', label: '1.440' },
      { key: 'B', label: '1.680' },
      { key: 'C', label: '1.920' },
      { key: 'D', label: '2.088' },
      { key: 'E', label: '2.400' },
    ],
    correctAnswer: 'C',
    narrationText:
      'Soal nomor 11. Luas minimum kain linen yang diperlukan Nadia untuk menutup keempat sisi tegak kap lampu adalah titik-titik sentimeter persegi. A: seribu empat ratus empat puluh. B: seribu enam ratus delapan puluh. C: seribu sembilan ratus dua puluh. D: dua ribu delapan puluh delapan. E: dua ribu empat ratus.',
    explanation: {
      answerSummary: 'C (1.920 cm²)',
      keyInformation: [
        'Terdapat 4 sisi tegak kongruen berbentuk trapesium sama kaki.',
        'Sisi sejajar: a = 18 cm, b = 42 cm.',
        'Tinggi trapesium (t_s) = √(20² − 12²) = 16 cm.',
      ],
      mathConcept: 'Luas selimut limas terpancung = 4 × ½ × (a + b) × t_s.',
      formalSteps: [
        'Luas 1 buah trapesium = ½ × (42 + 18) × 16 = ½ × 60 × 16 = 480 cm².',
        'Total luas 4 trapesium = 4 × 480 = 1.920 cm².',
      ],
      whyCorrect:
        'Kain hanya menutup 4 sisi tegak trapesium (atas dan bawah terbuka), sehingga total luas kain tepat 1.920 cm².',
      distractorAnalysis: [
        'E (2.400): Jebakan klasik — memakai rusuk miring 20 cm sebagai tinggi trapesium (4 × 30 × 20 = 2.400).',
        'D (2.088): Tertukar dengan luas dua bagian persegi yang terbuka (42² + 18²).',
        'A (1.440) & B (1.680): Salah menghitung tinggi trapesium atau hanya menghitung 3 sisi.',
      ],
      quickTrick:
        'Keliling rata-rata × tinggi miring: (4×42 + 4×18)/2 × 16 = 120 × 16 = 1.920 cm².',
      gacorTips:
        'Selalu pastikan apakah alas dan tutup ikut dihitung atau dibiarkan terbuka pada soal kerajinan (kap lampu, ember tanpa tutup, dll).',
    },
  },
  {
    id: 12,
    groupId: 'teks-3',
    format: 'single_choice',
    topic: 'Geometri Ruang (Limas Terpancung)',
    difficultyLabel: 'HOTS Tinggi',
    lang: 'id-ID',
    irt: { a: 1.5, b: 1.1, c: 0.2 },
    prompt:
      'Nadia hendak melapisi sisi luar kain penutup kap lampu dengan cat tekstil tahan air. Satu kaleng cat berharga Rp 35.000,00 dapat menutup luas permukaan 120 cm². Dengan mempertimbangkan tambahan cadangan kebutuhan sebesar 10% (karena penyerapan kain) dan pembelian cat hanya bisa dilakukan dalam jumlah kaleng utuh, biaya minimum yang harus dikeluarkan Nadia adalah ...',
    options: [
      { key: 'A', label: 'Rp 560.000,00' },
      { key: 'B', label: 'Rp 595.000,00' },
      { key: 'C', label: 'Rp 616.000,00' },
      { key: 'D', label: 'Rp 630.000,00' },
      { key: 'E', label: 'Rp 770.000,00' },
    ],
    correctAnswer: 'D',
    narrationText:
      'Soal nomor 12. Nadia hendak melapisi sisi luar kain penutup kap lampu dengan cat tekstil tahan air. Satu kaleng cat berharga tiga puluh lima ribu rupiah dapat menutup seratus dua puluh sentimeter persegi. Dengan tambahan cadangan sepuluh persen dan cat hanya dijual dalam kaleng utuh, biaya minimum yang harus dikeluarkan Nadia adalah. A: lima ratus enam puluh ribu rupiah. B: lima ratus sembilan puluh lima ribu rupiah. C: enam ratus enam belas ribu rupiah. D: enam ratus tiga puluh ribu rupiah. E: tujuh ratus tujuh puluh ribu rupiah.',
    explanation: {
      answerSummary: 'D (Rp 630.000,00)',
      keyInformation: [
        'Luas kain sisi luar = 1.920 cm² (dari Soal 11).',
        'Cadangan penyerapan = +10%.',
        'Daya sebar = 120 cm²/kaleng; harga = Rp 35.000/kaleng (wajib bulat ke atas).',
      ],
      mathConcept: 'Persentase tambahan kebutuhan dan fungsi pembulatan ke atas (ceiling function) untuk pembelian barang diskrit.',
      formalSteps: [
        'Total luas cakupan cat dibutuhkan = 1.920 × 1,10 = 2.112 cm².',
        'Jumlah kaleng teoritis = 2.112 / 120 = 17,6 kaleng.',
        'Karena cat hanya dapat dibeli utuh dan harus mencukupi seluruh permukaan, dibulatkan ke atas → ⌈17,6⌉ = 18 kaleng.',
        'Total biaya = 18 × Rp 35.000 = Rp 630.000,00.',
      ],
      whyCorrect:
        'Membeli 17 kaleng hanya menutup 2.040 cm² (kurang 72 cm²), sehingga wajib membeli minimal 18 kaleng dengan total Rp 630.000.',
      distractorAnalysis: [
        'A (Rp 560.000): Lupa menambahkan cadangan 10% (1.920 / 120 = 16 kaleng).',
        'B (Rp 595.000): Salah membulatkan ke bawah menjadi 17 kaleng.',
        'C (Rp 616.000): Tidak membulatkan ke kaleng utuh (17,6 × Rp 35.000).',
        'E (Rp 770.000): Memakai luas keliru 2.400 cm² × 1,1 = 2.640 cm² → 22 kaleng.',
      ],
      quickTrick:
        'Hitung kaleng dasar: 1.920 / 120 = 16 kaleng. Tambah 10%: 16 × 1,1 = 17,6 → pasti naik ke 18 kaleng! 18 × 35 = 9 × 70 = 630 → Rp 630.000.',
      gacorTips:
        'Dalam konteks pembelian bahan (kaleng cat, dus keramik, rol kain), hasil desimal sekecil 17,01 pun WAJIB dibulatkan ke atas!',
    },
  },

  // ================= TEKS 4: SOAL 13 - 16 =================
  {
    id: 13,
    groupId: 'teks-4',
    format: 'single_choice',
    topic: 'Analisis Data, Proporsi, dan Diagram Alir',
    difficultyLabel: 'Menengah',
    lang: 'id-ID',
    irt: { a: 1.3, b: 0.35, c: 0.2 },
    prompt: 'Total produksi susu kedelai Sentra Pangan selama tiga hari berturut-turut adalah ... liter.',
    options: [
      { key: 'A', label: '8.400' },
      { key: 'B', label: '10.080' },
      { key: 'C', label: '10.800' },
      { key: 'D', label: '18.720' },
      { key: 'E', label: '25.200' },
    ],
    correctAnswer: 'B',
    narrationText:
      'Soal nomor 13. Total produksi susu kedelai sentra pangan selama tiga hari berturut-turut adalah titik-titik liter. A: delapan ribu empat ratus. B: sepuluh ribu delapan puluh. C: sepuluh ribu delapan ratus. D: delapan belas ribu tujuh ratus dua puluh. E: dua puluh lima ribu dua ratus.',
    explanation: {
      answerSummary: 'B (10.080 liter)',
      keyInformation: [
        'Total bahan baku 3 hari = 1.200 + 1.800 + 3.000 = 6.000 kg.',
        'Jalur diagram alir susu kedelai: Nonimpor (40%) → bukan tahu (100% − 65% = 35%).',
        'Konversi: 1 kg kedelai = 12 liter susu kedelai.',
      ],
      mathConcept: 'Proporsi bersyarat berantai dari diagram alir: P(Susu) = P(Nonimpor) × P(Susu | Nonimpor).',
      formalSteps: [
        'Persentase kedelai untuk susu = 40% × 35% = 14% dari seluruh kedelai.',
        'Massa kedelai untuk susu selama 3 hari = 14% × 6.000 kg = 840 kg.',
        'Volume susu kedelai = 840 × 12 liter = 10.080 liter.',
      ],
      whyCorrect:
        'Rincian harian juga cocok: Hari 1 (168 kg → 2.016 L) + Hari 2 (252 kg → 3.024 L) + Hari 3 (420 kg → 5.040 L) = 10.080 liter.',
      distractorAnalysis: [
        'A (8.400): Memakai konversi 10 L/kg alih-alih 12 L/kg.',
        'D (18.720): Tertukar memakai porsi tahu (65%) untuk susu.',
        'E (25.200): Menganggap susu 35% dari total seluruh kedelai (lupa syarat nonimpor 40%).',
        'C (10.800): Kesalahan salah tulis digit dari 10.080.',
      ],
      quickTrick:
        'Langsung kalikan rantai proporsi: 0,4 × 0,35 × 6.000 × 12 = 0,14 × 72.000 = 14 × 720 = 10.080 liter!',
      gacorTips:
        'Pahami perbedaan "35% dari total" vs "35% di antaranya (dari nonimpor)" — frasa "di antaranya" selalu berarti dikalikan persentase cabang sebelumnya.',
    },
  },
  {
    id: 14,
    groupId: 'teks-4',
    format: 'single_choice',
    topic: 'Analisis Data, Proporsi, dan Diagram Alir',
    difficultyLabel: 'HOTS Tinggi',
    lang: 'id-ID',
    irt: { a: 1.65, b: 1.4, c: 0.2 },
    prompt:
      'Setiap harinya, 15% tempe ukuran 250 gram dan 20% tempe ukuran 500 gram tidak terjual atau rusak. Pada hari ke-1, perbandingan massa kedelai untuk tempe 500 gram terhadap tempe 250 gram adalah 2 : 1. Jika harga jual tempe ditetapkan Rp 600,00 per 50 gram, penghasilan dari penjualan tempe pada hari ke-1 adalah ... juta rupiah.',
    options: [
      { key: 'A', label: '10,368' },
      { key: 'B', label: '10,584' },
      { key: 'C', label: '10,692' },
      { key: 'D', label: '10,800' },
      { key: 'E', label: '12,960' },
    ],
    correctAnswer: 'B',
    narrationText:
      'Soal nomor 14. Setiap harinya, lima belas persen tempe ukuran dua ratus lima puluh gram dan dua puluh persen tempe ukuran lima ratus gram rusak atau tidak terjual. Pada hari ke-satu, perbandingan kedelai untuk tempe lima ratus gram terhadap dua ratus lima puluh gram adalah dua banding satu. Jika harga jual tempe enam ratus rupiah per lima puluh gram, penghasilan dari penjualan tempe pada hari ke-satu adalah titik-titik juta rupiah. A: 10,368. B: 10,584. C: 10,692. D: 10,800. E: 12,960.',
    explanation: {
      answerSummary: 'B (10,584 juta rupiah)',
      keyInformation: [
        'Total kedelai Hari ke-1 = 1.200 kg. Porsi impor (tempe) = 60% × 1.200 = 720 kg.',
        'Rasio tempe 500 g : 250 g = 2 : 1 → 480 kg : 240 kg.',
        'Harga Rp 600 / 50 g → 500 g = Rp 6.000/bungkus; 250 g = Rp 3.000/bungkus.',
        'Layak jual: 500 g sebesar 80%, 250 g sebesar 85%.',
      ],
      mathConcept: 'Pembagian rasio, konversi satuan produksi, tingkat susut (scrap rate), dan pendapatan bersih.',
      formalSteps: [
        'Kedelai tempe 500 g = (2/3) × 720 = 480 kg → 480 × 3 = 1.440 bungkus. Layak jual (80%) = 1.152 bungkus.',
        'Kedelai tempe 250 g = (1/3) × 720 = 240 kg → 240 × 6 = 1.440 bungkus. Layak jual (85%) = 1.224 bungkus.',
        'Pendapatan tempe 500 g = 1.152 × Rp 6.000 = Rp 6.912.000.',
        'Pendapatan tempe 250 g = 1.224 × Rp 3.000 = Rp 3.672.000.',
        'Total penghasilan = Rp 6.912.000 + Rp 3.672.000 = Rp 10.584.000 = 10,584 juta rupiah.',
      ],
      whyCorrect:
        'Total massa tempe layak jual adalah 576 kg + 306 kg = 882 kg. Dengan harga Rp 12.000/kg (= Rp 600/50 g), hasilnya tepat 882 × 12.000 = Rp 10.584.000.',
      distractorAnalysis: [
        'A (10,368): Menganggap seluruh tempe rusak 20% (rata-rata).',
        'C (10,692): Membagi kedelai 1 : 1 (360 kg : 360 kg) alih-alih 2 : 1.',
        'D (10,800): Menukar persentase rusak antara ukuran 500 g dan 250 g.',
        'E (12,960): Lupa mengurangi tempe yang rusak/tidak terjual.',
      ],
      quickTrick:
        'Harga per kg kedua ukuran sama-sama Rp 12.000/kg! Dan 1 kg kedelai selalu menghasilkan 1,5 kg tempe (3×500 g = 6×250 g). Jadi cukup hitung: 1,5 × 12.000 × [480(0,8) + 240(0,85)] = 18.000 × 588 = 10.584.000!',
      gacorTips:
        'Saat harga jual diberikan "per 50 gram", segera ubah ke satuan kg agar terhindar dari kesalahan konversi ratusan bungkus.',
    },
  },
  {
    id: 15,
    groupId: 'teks-4',
    format: 'true_false_matrix',
    topic: 'Analisis Data, Proporsi, dan Diagram Alir',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.45, b: 0.85, c: 0.2 },
    prompt:
      'Berdasarkan informasi diagram lingkaran, diagram alir, dan aturan produksi pada Teks 4, tentukan nilai kebenaran setiap pernyataan berikut!',
    statements: [
      'Banyaknya bahan baku kedelai untuk produksi tempe pada hari ke-2 adalah 1.080 kg.',
      'Pada hari ke-1, banyaknya bahan baku kedelai untuk pembuatan tahu lebih besar daripada setengah bahan baku kedelai untuk tempe pada hari yang sama.',
      'Banyaknya bahan baku kedelai untuk produksi susu kedelai pada hari ke-3 sama dengan jumlah bahan baku susu kedelai pada hari ke-1 dan hari ke-2 digabungkan.',
    ],
    options: [
      { key: 'A', label: 'BBB' },
      { key: 'B', label: 'BBS' },
      { key: 'C', label: 'BSB' },
      { key: 'D', label: 'SBS' },
      { key: 'E', label: 'SSB' },
    ],
    correctAnswer: 'C',
    correctMatrix: ['B', 'S', 'B'],
    narrationText:
      'Soal nomor 15. Berdasarkan Teks empat, tentukan benar atau salah. Pernyataan pertama: Bahan baku kedelai untuk produksi tempe pada hari ke-dua adalah seribu delapan puluh kilogram. Pernyataan kedua: Pada hari ke-satu, bahan baku tahu lebih besar daripada setengah bahan baku tempe pada hari yang sama. Pernyataan ketiga: Bahan baku susu kedelai hari ke-tiga sama dengan jumlah bahan baku susu kedelai hari ke-satu dan hari ke-dua digabungkan. Pilihan A: BBB. B: BBS. C: BSB. D: SBS. E: SSB.',
    explanation: {
      answerSummary: 'C (BSB — Benar, Salah, Benar)',
      keyInformation: [
        'Hari ke-1 = 1.200 kg | Hari ke-2 = 1.800 kg | Hari ke-3 = 3.000 kg.',
        'Impor (tempe) = 60%, Tahu = 40% × 65% = 26%, Susu = 40% × 35% = 14%.',
      ],
      mathConcept: 'Perbandingan proporsi konstan pada kelompok yang sama tanpa perlu menghitung seluruh angka mentah.',
      formalSteps: [
        'Pernyataan 1: Tempe Hari ke-2 = 60% × 1.800 = 1.080 kg → BENAR.',
        'Pernyataan 2: Hari ke-1: Tahu = 26% × 1.200 = 312 kg. Setengah tempe = ½ × (60% × 1.200) = 30% × 1.200 = 360 kg. Karena 312 < 360 → SALAH.',
        'Pernyataan 3: Karena proporsi susu tetap 14% setiap hari dan total Hari ke-3 (3.000 kg) = Hari ke-1 (1.200 kg) + Hari ke-2 (1.800 kg), maka 420 kg = 168 kg + 252 kg → BENAR.',
      ],
      whyCorrect:
        'Pernyataan 1 benar (1.080 kg), pernyataan 2 salah (26% < 30%), dan pernyataan 3 benar karena sifat distributif persentase.',
      distractorAnalysis: [
        'A (BBB) & B (BBS): Tertipu mengira porsi tahu 65% > 50% sehingga lebih besar dari setengah tempe — padahal 65% hanya dari nonimpor (40%), bukan dari total!',
        'D (SBS) & E (SSB): Salah menghitung 60% dari 1.800 kg.',
      ],
      quickTrick:
        'Bandingkan persentase langsung! Tahu = 26% vs ½ tempe = 30% → langsung SALAH. Hari ke-3 = Hari 1 + Hari 2 (3.000 = 1.200 + 1.800) → semua produk otomatis sama! Langsung BENAR!',
      gacorTips:
        'Di soal perbandingan antar kategori dalam hari yang sama, jangan buang waktu mengalikan dengan total kg — cukup bandingkan persentase terhadap total!',
    },
  },
  {
    id: 16,
    groupId: 'teks-4',
    format: 'single_choice',
    topic: 'Analisis Data, Proporsi, dan Diagram Alir',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.35, b: 0.6, c: 0.2 },
    prompt:
      'Harga jual tahu adalah Rp 600,00 per potong. Apabila pada hari ke-3 sebanyak 5% dari seluruh tahu yang diproduksi hancur saat proses pemotongan sehingga tidak terjual, penghasilan sentra dari penjualan tahu pada hari ke-3 adalah ... juta rupiah.',
    options: [
      { key: 'A', label: '17,550' },
      { key: 'B', label: '18,954' },
      { key: 'C', label: '20,007' },
      { key: 'D', label: '21,060' },
      { key: 'E', label: '25,009' },
    ],
    correctAnswer: 'C',
    narrationText:
      'Soal nomor 16. Harga jual tahu adalah enam ratus rupiah per potong. Apabila pada hari ke-tiga sebanyak lima persen dari seluruh tahu yang diproduksi hancur saat pemotongan, penghasilan sentra dari penjualan tahu pada hari ke-tiga adalah titik-titik juta rupiah. A: 17,550. B: 18,954. C: 20,007. D: 21,060. E: 25,009.',
    explanation: {
      answerSummary: 'C (20,007 juta rupiah)',
      keyInformation: [
        'Total kedelai Hari ke-3 = 3.000 kg.',
        'Porsi tahu = 40% × 65% = 26% → 0,26 × 3.000 = 780 kg.',
        'Konversi: 1 kg kedelai = 45 potong tahu; harga Rp 600/potong; layak jual = 95%.',
      ],
      mathConcept: 'Perkalian berantai persentase produksi dan faktor susut barang.',
      formalSteps: [
        'Total tahu diproduksi = 780 × 45 = 35.100 potong.',
        'Tahu layak jual (95%) = 0,95 × 35.100 = 33.345 potong.',
        'Penghasilan bersih = 33.345 × Rp 600 = Rp 20.007.000 = 20,007 juta rupiah.',
      ],
      whyCorrect:
        'Seluruh langkah sesuai: 26% × 3.000 × 45 × 0,95 × 600 = 20.007.000.',
      distractorAnalysis: [
        'D (21,060): Lupa mengurangi 5% tahu yang hancur (35.100 × 600).',
        'B (18,954): Salah menganggap yang hancur 10% (0,9 × 21,060).',
        'A (17,550): Memakai harga Rp 500/potong tanpa susut.',
        'E (25,009): Salah menggunakan porsi nonimpor 50% alih-alih 40%.',
      ],
      quickTrick:
        'Hitung omzet kotor dulu: 780 × 45 × 600 = 780 × 27.000 = 21.060.000. Kurangi 5% (= setengah dari 10% = 1.053.000): 21.060.000 − 1.053.000 = 20.007.000!',
      gacorTips:
        'Mengurangi 5% selalu lebih cepat dengan menghitung 10% lalu membagi dua daripada mengalikan dengan 0,95 secara bersusun.',
    },
  },

  // ================= TEKS 5: SOAL 17 - 20 =================
  {
    id: 17,
    groupId: 'teks-5',
    format: 'single_choice',
    topic: 'Fungsi Eksponensial & Pemodelan Geometri',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.5, b: 0.95, c: 0.2 },
    prompt: 'Jari-jari kedua tumpahan minyak (A dan B) akan sama panjang tepat setelah ... jam.',
    options: [
      { key: 'A', label: '1,5' },
      { key: 'B', label: '2' },
      { key: 'C', label: '3' },
      { key: 'D', label: '4' },
      { key: 'E', label: '6' },
    ],
    correctAnswer: 'C',
    narrationText:
      'Soal nomor 17. Jari-jari kedua tumpahan minyak A dan B akan sama panjang tepat setelah titik-titik jam. A: satu koma lima. B: dua. C: tiga. D: empat. E: enam.',
    explanation: {
      answerSummary: 'C (3 jam)',
      keyInformation: [
        'r_A(t) = 8 × 2^(t/2) = 2^(3 + t/2).',
        'r_B(t) = 1 × 8^(t/2) = 2^(3t/2).',
      ],
      mathConcept: 'Persamaan eksponensial dengan penyamaan bilangan pokok (basis 2).',
      formalSteps: [
        'Syarat r_A(t) = r_B(t) → 8 · 2^(t/2) = 1 · 8^(t/2).',
        'Ubah seluruh faktor ke basis 2: 2³ · 2^(t/2) = (2³)^(t/2).',
        '2^(3 + t/2) = 2^(3t/2).',
        'Samakan eksponen: 3 + t/2 = 3t/2 → 3 = t → t = 3 jam.',
      ],
      whyCorrect:
        'Pada t = 3 jam: r_A(3) = 8 × 2^(1,5) = 16√2 m dan r_B(3) = 8^(1,5) = 16√2 m — tepat sama!',
      distractorAnalysis: [
        'A (1,5): Salah membagi 3 dengan 2 (menganggap t = 1,5 jam karena melihat eksponen t/2).',
        'E (6): Mengira r_B tumbuh 4× tiap 2 jam bukan 8× (sehingga 3 + t/2 = t → t = 6).',
        'B (2) & D (4): Nilai tebakan tanpa penyamaan basis eksponen.',
      ],
      quickTrick:
        'Rasio pertumbuhan jari-jari B terhadap A per 2 jam adalah 8/2 = 4 kali lipat! Awalnya A unggul 8× dari B. Untuk menutup selisih 8× dengan laju 4× per 2 jam: 4^n = 8 → n = 1,5 periode = 1,5 × 2 = 3 jam!',
      gacorTips:
        'Selalu ubah seluruh basis pangkat (8, 4, 16) ke bilangan prima terkecil yang sama (basis 2) agar eksponen mudah disetarakan.',
    },
  },
  {
    id: 18,
    groupId: 'teks-5',
    format: 'single_choice',
    topic: 'Fungsi Eksponensial & Pemodelan Geometri',
    difficultyLabel: 'HOTS Tinggi',
    lang: 'id-ID',
    irt: { a: 1.75, b: 1.7, c: 0.2 },
    prompt:
      'Misalkan h_A(t) dan h_B(t) berturut-turut adalah ketebalan tumpahan minyak A dan B tepat setelah t jam. Jika pada suatu waktu t₀ diketahui h_A(t₀) = 1,5 × h_B(t₀), maka tepat 1 jam kemudian perbandingan h_A(t₀ + 1) / h_B(t₀ + 1) adalah ...',
    options: [
      { key: 'A', label: '0,375' },
      { key: 'B', label: '1,5' },
      { key: 'C', label: '3' },
      { key: 'D', label: '6' },
      { key: 'E', label: '24' },
    ],
    correctAnswer: 'D',
    narrationText:
      'Soal nomor 18. Misalkan h A t dan h B t menyatakan ketebalan tumpahan minyak A dan B tepat setelah t jam. Jika pada suatu waktu t nol diketahui h A sama dengan satu koma lima kali h B, maka tepat satu jam kemudian nilai perbandingan h A per h B adalah. A: nol koma tiga tujuh lima. B: satu koma lima. C: tiga. D: enam. E: dua puluh empat.',
    explanation: {
      answerSummary: 'D (6)',
      keyInformation: [
        'Volume konstan: V = π r² h → h(t) berbanding terbalik dengan r²(t).',
        'Dalam 1 jam (Δt = 1): r_A dikali 2^(1/2), sehingga r_A² dikali 2¹ = 2 → h_A dibagi 2.',
        'Dalam 1 jam (Δt = 1): r_B dikali 8^(1/2) = 2^(3/2), sehingga r_B² dikali 2³ = 8 → h_B dibagi 8.',
      ],
      mathConcept: 'Sifat hukum kekekalan volume silinder dan rasio pertumbuhan eksponensial relatif.',
      formalSteps: [
        'h_A(t₀ + 1) = h_A(t₀) × (r_A(t₀) / r_A(t₀ + 1))² = h_A(t₀) / 2.',
        'h_B(t₀ + 1) = h_B(t₀) × (r_B(t₀) / r_B(t₀ + 1))² = h_B(t₀) / 8.',
        'Bandingkan: h_A(t₀ + 1) / h_B(t₀ + 1) = [h_A(t₀) / 2] / [h_B(t₀) / 8] = 4 × [h_A(t₀) / h_B(t₀)].',
        'Substitusi rasio awal 1,5: 4 × 1,5 = 6.',
      ],
      whyCorrect:
        'Karena luas tumpahan B membesar 4 kali lebih cepat daripada luas tumpahan A setiap jamnya, ketebalan B menyusut 4 kali lebih cepat sehingga rasio h_A / h_B membesar tepat 4 kali lipat (1,5 × 4 = 6).',
      distractorAnalysis: [
        'C (3): Jebakan paling tajam — lupa mengkuadratkan jari-jari (mengira h ∝ r⁻¹ sehingga dikali 2 bukan 4).',
        'A (0,375): Membalik pecahan sehingga dibagi 4 (1,5 / 4 = 0,375).',
        'E (24): Menghitung untuk selang 2 jam (dikali 16) alih-alih 1 jam.',
        'B (1,5): Mengira rasio ketebalan tidak berubah terhadap waktu.',
      ],
      quickTrick:
        'Rasio jari-jari B/A per jam naik √(8/2) = 2×. Karena tebal h ∝ 1/r², rasio h_A/h_B naik (2)² = 4×! Maka 1,5 × 4 = 6.',
      gacorTips:
        'Waspadai variabel tersembunyi kuadrat: ketika soal menyebutkan volume tabung/lingkaran tetap dan jari-jari dikali k, maka ketebalan selalu dibagi k²!',
    },
  },
  {
    id: 19,
    groupId: 'teks-5',
    format: 'single_choice',
    topic: 'Fungsi Eksponensial & Pemodelan Geometri',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.55, b: 1.15, c: 0.2 },
    prompt: 'Tebal tumpahan minyak B akan berkurang menjadi 1/64 dari ketebalan sebelumnya dalam waktu ... jam.',
    options: [
      { key: 'A', label: '1' },
      { key: 'B', label: '2' },
      { key: 'C', label: '3' },
      { key: 'D', label: '4' },
      { key: 'E', label: '6' },
    ],
    correctAnswer: 'B',
    narrationText:
      'Soal nomor 19. Tebal tumpahan minyak B akan berkurang menjadi satu per enam puluh empat dari ketebalan sebelumnya dalam waktu titik-titik jam. A: satu. B: dua. C: tiga. D: empat. E: enam.',
    explanation: {
      answerSummary: 'B (2 jam)',
      keyInformation: [
        'Tumpahan B: r_B bertambah menjadi 8× lipat setiap 2 jam.',
        'h_B(t + Δt) / h_B(t) = 1/64.',
      ],
      mathConcept: 'Persamaan eksponensial dari hubungan h ∝ r⁻².',
      formalSteps: [
        'Agar ketebalan menjadi 1/64 kali semula, maka luas permukaan πr² harus menjadi 64 kali semula.',
        'Dengan r_B² = 64 · r_B0², diperoleh r_B = √64 · r_B0 = 8 · r_B0.',
        'Sesuai teks, jari-jari tumpahan B menjadi 8 kali lipat tepat setiap 2 jam!',
        'Cek eksponensial: 2^(−3Δt) = 1/64 = 2^(−6) → Δt = 2 jam.',
      ],
      whyCorrect:
        'Akar kuadrat dari 64 adalah 8, dan menurut stimulus jari-jari tumpahan B membutuhkan tepat 2 jam untuk menjadi 8 kali lipat.',
      distractorAnalysis: [
        'D (4): Lupa mengkuadratkan jari-jari (menyamakan 8^(Δt/2) = 64 → Δt = 4 jam).',
        'E (6): Tertukar dengan tumpahan A (h_A butuh 6 jam untuk menyusut menjadi 1/64).',
        'A (1) & C (3): Salah mengartikan periode 2 jam atau koefisien eksponen 3.',
      ],
      quickTrick:
        'Tebal jadi 1/64 → luas naik 64× → jari-jari naik √64 = 8×. Baca teks: "tumpahan B menjadi 8 kali lipat setiap 2 jam". Langsung jawab 2 jam!',
      gacorTips:
        'Selalu konversi perubahan ketebalan menjadi perubahan jari-jari menggunakan akar kuadrat sebelum menghitung waktu.',
    },
  },
  {
    id: 20,
    groupId: 'teks-5',
    format: 'integer_input',
    topic: 'Fungsi Eksponensial & Pemodelan Geometri',
    difficultyLabel: 'HOTS Tinggi',
    lang: 'id-ID',
    irt: { a: 1.8, b: 1.85, c: 0.05 },
    prompt:
      'Dihitung dari saat pengamatan awal (t = 0), kedua tumpahan minyak (A dan B) akan tepat bersinggungan di tepi luarnya untuk pertama kalinya setelah ... jam. (Tuliskan jawaban Anda dalam bilangan cacah tanpa satuan.)',
    inputUnit: 'jam',
    inputHint: 'Masukkan bilangan cacah, contoh: 5',
    correctAnswer: '6',
    narrationText:
      'Soal nomor 20, isian singkat bilangan cacah. Dihitung dari pengamatan awal t sama dengan nol, kedua tumpahan minyak A dan B akan tepat bersinggungan di tepi luarnya untuk pertama kalinya setelah titik-titik jam. Tuliskan jawaban Anda dalam bilangan cacah tanpa satuan.',
    explanation: {
      answerSummary: '6 (jam)',
      keyInformation: [
        'Jarak antar pusat d = 576 m.',
        'r_A(t) = 8 · 2^(t/2) dan r_B(t) = 8^(t/2).',
        'Syarat dua lingkaran bersinggungan luar: r_A(t) + r_B(t) = d.',
      ],
      mathConcept: 'Persamaan jumlah dua fungsi eksponensial monoton naik yang diselesaikan melalui substitusi variabel u = 2^(t/2).',
      formalSteps: [
        'Susun syarat bersinggungan luar: 8 · 2^(t/2) + 8^(t/2) = 576.',
        'Misalkan u = 2^(t/2) > 0, maka 8^(t/2) = (2³)^(t/2) = u³.',
        'Persamaan menjadi: u³ + 8u = 576.',
        'Uji nilai u bilangan bulat: u = 6 → 216 + 48 = 264 (< 576); u = 7 → 343 + 56 = 399 (< 576); u = 8 → 512 + 64 = 576 (TEPAT!).',
        'Karena f(u) = u³ + 8u selalu monoton naik (turunan 3u² + 8 > 0), solusi u = 8 bersifat tunggal.',
        'Kembalikan ke variabel t: 2^(t/2) = 8 = 2³ → t/2 = 3 → t = 6 jam.',
      ],
      whyCorrect:
        'Pada t = 6 jam, r_A(6) = 8 × 2³ = 64 m dan r_B(6) = 8³ = 512 m. Jumlahnya tepat 64 + 512 = 576 m, sama dengan jarak antar pusat kedua tumpahan.',
      distractorAnalysis: [
        'Kesalahan umum 1: Lupa bahwa jari-jari A juga bertambah (menganggap tetap 8 m), sehingga gagal menemukan angka bulat.',
        'Kesalahan umum 2: Mengira u = 8 adalah jawabannya langsung, lupa menyelesaikan 2^(t/2) = 8 → t = 6.',
      ],
      quickTrick:
        'Karena diminta bilangan cacah, uji kelipatan 2 jam! t = 2: 16 + 8 = 24. t = 4: 32 + 64 = 96. t = 6: 64 + 512 = 576! Langsung ketemu tanpa persamaan kubik.',
      gacorTips:
        'Jika soal isian singkat eksponensial meminta "bilangan cacah", strategi uji sistematis nilai t kecil (t = 2, 4, 6) seringkali jauh lebih cepat dan anti-salah!',
    },
  },
];
