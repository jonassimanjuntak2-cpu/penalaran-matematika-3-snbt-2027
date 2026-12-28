import type { QuestionItem } from '../types/exam';

export const QUESTIONS_PART_1: QuestionItem[] = [
  // ================= TEKS 1: SOAL 1 - 4 =================
  {
    id: 1,
    groupId: 'teks-1',
    format: 'true_false_matrix',
    topic: 'Aritmetika Sosial & Optimasi Biaya',
    difficultyLabel: 'HOTS Tinggi',
    lang: 'id-ID',
    irt: { a: 1.55, b: 1.15, c: 0.2 },
    prompt:
      'Raka hendak membeli 1 unit Tablet Grafis, 1 unit Keyboard Mekanik, dan 1 unit Headphone ANC dari kedua toko tersebut. Berdasarkan seluruh aturan diskon dan transaksi pada Teks 1, tentukan nilai kebenaran setiap pernyataan berikut!',
    statements: [
      'Raka akan memperoleh total pembayaran termurah apabila membeli seluruh barang tersebut di Toko QUANTUM saja.',
      'Membeli Tablet Grafis di Toko ALGORITMA serta Keyboard Mekanik dan Headphone ANC di Toko QUANTUM menghasilkan total pembayaran yang lebih murah dibandingkan membeli seluruhnya di Toko QUANTUM.',
      'Total pembayaran termurah yang mungkin diperoleh Raka dari semua kombinasi toko adalah Rp 2.780.000,00.',
    ],
    options: [
      { key: 'A', label: 'BBB' },
      { key: 'B', label: 'BSB' },
      { key: 'C', label: 'BBS' },
      { key: 'D', label: 'SBS' },
      { key: 'E', label: 'SSB' },
    ],
    correctAnswer: 'B',
    correctMatrix: ['B', 'S', 'B'],
    narrationText:
      'Soal nomor 1. Raka hendak membeli satu Tablet Grafis, satu Keyboard Mekanik, dan satu Headphone ANC dari kedua toko. Tentukan benar atau salah untuk tiga pernyataan berikut. Pernyataan pertama: Raka akan memperoleh total pembayaran termurah apabila membeli seluruh barang tersebut di Toko Quantum saja. Pernyataan kedua: Membeli Tablet Grafis di Toko Algoritma serta Keyboard Mekanik dan Headphone ANC di Toko Quantum menghasilkan total pembayaran yang lebih murah dibandingkan membeli seluruhnya di Toko Quantum. Pernyataan ketiga: Total pembayaran termurah yang mungkin diperoleh Raka dari semua kombinasi toko adalah dua juta tujuh ratus delapan puluh ribu rupiah. Pilihan A: Benar Benar Benar. Pilihan B: Benar Salah Benar. Pilihan C: Benar Benar Salah. Pilihan D: Salah Benar Salah. Pilihan E: Salah Salah Benar.',
    explanation: {
      answerSummary: 'B (BSB — Benar, Salah, Benar)',
      keyInformation: [
        'Tablet Grafis (Rp 2.000.000): ALGORITMA = 0,8 × 0,8 × 2.000.000 = Rp 1.280.000; QUANTUM = 0,65 × 2.000.000 = Rp 1.300.000.',
        'Keyboard Mekanik (Rp 1.000.000): ALGORITMA = 0,75 × 0,8 × 1.000.000 = Rp 600.000; QUANTUM = 0,58 × 1.000.000 = Rp 580.000.',
        'Headphone ANC (Rp 1.500.000): ALGORITMA = 0,7 × 0,9 × 1.500.000 = Rp 945.000; QUANTUM = 0,62 × 1.500.000 = Rp 930.000.',
        'Biaya layanan ALGORITMA: +Rp 20.000 jika struk < Rp 2.000.000. Cashback QUANTUM: −Rp 30.000 jika struk ≥ Rp 1.500.000.',
      ],
      mathConcept:
        'Diskon bertingkat tidak bersifat aditif: faktor bayar = (1 − d₁)(1 − d₂). Setelah itu dilakukan optimasi kombinatorial diskrit (memeriksa efek ambang biaya layanan dan cashback per struk).',
      formalSteps: [
        'Langkah 1 — Semua di ALGORITMA: 1.280.000 + 600.000 + 945.000 = Rp 2.825.000 (≥ 2 juta → gratis layanan) = Rp 2.825.000.',
        'Langkah 2 — Semua di QUANTUM: 1.300.000 + 580.000 + 930.000 = Rp 2.810.000 (≥ 1,5 juta → cashback Rp 30.000) = Rp 2.780.000.',
        'Langkah 3 — Tablet di ALGORITMA, Keyboard + Headphone di QUANTUM: Struk ALGORITMA = 1.280.000 (< 2 juta → +20.000) = Rp 1.300.000. Struk QUANTUM = 580.000 + 930.000 = 1.510.000 (≥ 1,5 juta → −30.000) = Rp 1.480.000. Total = 1.300.000 + 1.480.000 = Rp 2.780.000.',
        'Langkah 4 — Cek kombinasi split lain: Tablet + Headphone di ALG + Keyboard di QNT = 2.225.000 + 580.000 = Rp 2.805.000. Tablet + Keyboard di ALG + Headphone di QNT = (1.880.000 + 20.000) + 930.000 = Rp 2.830.000.',
        'Langkah 5 — Nilai minimum global adalah Rp 2.780.000 (dicapai oleh strategi semua di QUANTUM maupun split Tablet di ALG + Keyboard & Headphone di QNT).',
      ],
      whyCorrect:
        'Pernyataan 1 BENAR karena Rp 2.780.000 memang merupakan nilai minimum global. Pernyataan 2 SALAH karena setelah ditambah biaya layanan Rp 20.000 di ALGORITMA, total split-nya menjadi Rp 2.780.000 — SAMA, bukan lebih murah daripada semua di QUANTUM. Pernyataan 3 BENAR sesuai hasil minimum global.',
      distractorAnalysis: [
        'Opsi A (BBB) & C (BBS): Menjebak siswa yang lupa menambahkan biaya layanan Rp 20.000 saat hanya membeli Tablet di ALGORITMA (mengira Rp 2.760.000 < Rp 2.780.000).',
        'Opsi D (SBS) & E (SSB): Menjebak siswa yang keliru menghitung diskon efektif (menganggap 20%+20% = 40% atau 25%+20% = 45%) sehingga salah membandingkan harga satuan.',
      ],
      quickTrick:
        'Perhatikan selisih harga Tablet: ALGORITMA lebih murah tepat Rp 20.000 (1.280k vs 1.300k). Namun membeli Tablet sendirian memicu biaya layanan tepat Rp 20.000! Jadi keuntungan Rp 20.000 langsung terhapus nol.',
      gacorTips:
        'Setiap soal promo dengan ambang gratis ongkir/layanan atau cashback, selalu cek apakah memecah transaksi (split) menghapus keuntungan selisih harga satuan!',
    },
  },
  {
    id: 2,
    groupId: 'teks-1',
    format: 'single_choice',
    topic: 'Aritmetika Sosial & Optimasi Biaya',
    difficultyLabel: 'HOTS Tinggi',
    lang: 'id-ID',
    irt: { a: 1.65, b: 1.35, c: 0.2 },
    prompt:
      'Total pembayaran termurah yang harus disediakan seorang pelanggan untuk membeli 1 unit Tablet Grafis, 1 unit Keyboard Mekanik, dan 1 unit Webcam 4K dari kedua toko tersebut adalah ...',
    options: [
      { key: 'A', label: 'Rp 2.550.000,00' },
      { key: 'B', label: 'Rp 2.580.000,00' },
      { key: 'C', label: 'Rp 2.590.000,00' },
      { key: 'D', label: 'Rp 2.600.000,00' },
      { key: 'E', label: 'Rp 2.606.000,00' },
    ],
    correctAnswer: 'B',
    narrationText:
      'Soal nomor 2. Total pembayaran termurah yang harus disediakan seorang pelanggan untuk membeli satu Tablet Grafis, satu Keyboard Mekanik, dan satu Webcam 4K dari kedua toko tersebut adalah. A: dua juta lima ratus lima puluh ribu rupiah. B: dua juta lima ratus delapan puluh ribu rupiah. C: dua juta lima ratus sembilan puluh ribu rupiah. D: dua juta enam ratus ribu rupiah. E: dua juta enam ratus enam ribu rupiah.',
    explanation: {
      answerSummary: 'B (Rp 2.580.000,00)',
      keyInformation: [
        'Tablet Grafis: ALG = Rp 1.280.000 | QNT = Rp 1.300.000.',
        'Keyboard Mekanik: ALG = Rp 600.000 | QNT = Rp 580.000.',
        'Webcam 4K: ALG = 0,8 × 0,75 × 1.200.000 = Rp 720.000 | QNT = 0,9 × 0,7 × 1.200.000 = Rp 756.000.',
      ],
      mathConcept:
        'Optimasi fungsi biaya piecewise (memiliki lompatan Rp 20.000 di ambang Rp 2.000.000 dan potongan Rp 30.000 di ambang Rp 1.500.000).',
      formalSteps: [
        'Langkah 1 — Semua di ALGORITMA: 1.280.000 + 600.000 + 720.000 = Rp 2.600.000 (gratis layanan).',
        'Langkah 2 — Semua di QUANTUM: 1.300.000 + 580.000 + 756.000 = Rp 2.636.000 − Rp 30.000 cashback = Rp 2.606.000.',
        'Langkah 3 — Tablet + Webcam di ALGORITMA, Keyboard di QUANTUM: Struk ALG = 1.280.000 + 720.000 = Rp 2.000.000 (tepat batas minimal → gratis layanan!). Struk QNT = Rp 580.000 (< 1,5 jt → tanpa cashback). Total = Rp 2.580.000.',
        'Langkah 4 — Webcam di ALGORITMA, Tablet + Keyboard di QUANTUM: Struk ALG = 720.000 + 20.000 = Rp 740.000. Struk QNT = (1.300.000 + 580.000) − 30.000 = Rp 1.850.000. Total = Rp 2.590.000.',
        'Langkah 5 — Nilai minimum di antara seluruh kombinasi adalah Rp 2.580.000,00.',
      ],
      whyCorrect:
        'Kombinasi Tablet + Webcam di ALGORITMA tepat menyentuh ambang bebas biaya layanan Rp 2.000.000 sehingga tidak ada tambahan Rp 20.000, sekaligus mengambil Keyboard termurah di QUANTUM seharga Rp 580.000.',
      distractorAnalysis: [
        'A (Rp 2.550.000): Salah menerapkan cashback Rp 30.000 di QUANTUM padahal belanja Keyboard hanya Rp 580.000 (< Rp 1.500.000).',
        'C (Rp 2.590.000): Strategi hampir optimal (Webcam di ALG + Tablet & Keyboard di QNT), masih kalah Rp 10.000 dari optimum.',
        'D (Rp 2.600.000) & E (Rp 2.606.000): Menganggap harus membeli seluruh barang di satu toko saja.',
      ],
      quickTrick:
        'Ambil dulu harga termurah tiap barang: Tablet ALG (1.280k) + Webcam ALG (720k) + Keyboard QNT (580k) = 2.580k. Cek syarat struk ALG: 1.280k + 720k = 2.000k (PAS bebas biaya!). Selesai dalam 10 detik!',
      gacorTips:
        'Saat mencari harga minimum lintas toko, selalu mulai dari memilih toko termurah untuk tiap item, lalu verifikasi syarat batas transaksi tiap toko!',
    },
  },
  {
    id: 3,
    groupId: 'teks-1',
    format: 'statement_combination',
    topic: 'Aritmetika Sosial & Optimasi Biaya',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.4, b: 0.9, c: 0.2 },
    prompt:
      'Dina membawa uang tepat Rp 2.450.000,00. Dengan memperhatikan aturan biaya layanan dan cashback per struk, perhatikan empat paket pembelian berikut:\n\n(1) 1 Tablet Grafis dari ALGORITMA dan 2 Keyboard Mekanik dari QUANTUM\n(2) 1 Tablet Grafis dan 2 Keyboard Mekanik dari QUANTUM\n(3) 2 Headphone ANC dari ALGORITMA dan 1 Keyboard Mekanik dari QUANTUM\n(4) 2 Headphone ANC dan 1 Keyboard Mekanik dari QUANTUM\n\nPaket pembelian yang DAPAT diperoleh Dina adalah ...',
    statements: [
      '1 Tablet Grafis dari ALGORITMA dan 2 Keyboard Mekanik dari QUANTUM',
      '1 Tablet Grafis dan 2 Keyboard Mekanik dari QUANTUM',
      '2 Headphone ANC dari ALGORITMA dan 1 Keyboard Mekanik dari QUANTUM',
      '2 Headphone ANC dan 1 Keyboard Mekanik dari QUANTUM',
    ],
    options: [
      { key: 'A', label: '1, 2, dan 3' },
      { key: 'B', label: '1 dan 3' },
      { key: 'C', label: '2 dan 4' },
      { key: 'D', label: '4' },
      { key: 'E', label: '1, 2, 3, dan 4' },
    ],
    correctAnswer: 'C',
    narrationText:
      'Soal nomor 3. Dina membawa uang tepat dua juta empat ratus lima puluh ribu rupiah. Paket satu: satu Tablet Grafis dari Algoritma dan dua Keyboard Mekanik dari Quantum. Paket dua: satu Tablet Grafis dan dua Keyboard Mekanik dari Quantum. Paket tiga: dua Headphone ANC dari Algoritma dan satu Keyboard Mekanik dari Quantum. Paket empat: dua Headphone ANC dan satu Keyboard Mekanik dari Quantum. Paket yang dapat diperoleh Dina adalah. A: 1, 2, dan 3. B: 1 dan 3. C: 2 dan 4. D: 4. E: 1, 2, 3, dan 4.',
    explanation: {
      answerSummary: 'C (2 dan 4)',
      keyInformation: [
        'Anggaran maksimal Dina: Rp 2.450.000,00.',
        'Aturan biaya layanan ALG: +Rp 20.000 jika struk < Rp 2.000.000.',
        'Aturan cashback QNT: −Rp 30.000 jika struk ≥ Rp 1.500.000.',
      ],
      mathConcept: 'Pertidaksamaan anggaran linear dengan penyesuaian biaya/potongan bersyarat.',
      formalSteps: [
        'Paket (1): ALG = 1.280.000 + 20.000 (layanan) = 1.300.000; QNT = 2 × 580.000 = 1.160.000 (< 1,5 jt, tanpa cashback). Total = Rp 2.460.000 > Rp 2.450.000 (TIDAK CUKUP).',
        'Paket (2): QNT = 1.300.000 + 1.160.000 = 2.460.000 (≥ 1,5 jt → cashback Rp 30.000) = Rp 2.430.000 ≤ Rp 2.450.000 (CUKUP, sisa Rp 20.000).',
        'Paket (3): ALG = 2 × 945.000 = 1.890.000 + 20.000 (layanan) = 1.910.000; QNT = 580.000. Total = Rp 2.490.000 > Rp 2.450.000 (TIDAK CUKUP).',
        'Paket (4): QNT = 2 × 930.000 + 580.000 = 2.440.000 (≥ 1,5 jt → cashback Rp 30.000) = Rp 2.410.000 ≤ Rp 2.450.000 (CUKUP, sisa Rp 40.000).',
      ],
      whyCorrect:
        'Hanya paket (2) sebesar Rp 2.430.000 dan paket (4) sebesar Rp 2.410.000 yang tidak melebihi anggaran Rp 2.450.000.',
      distractorAnalysis: [
        'A (1, 2, dan 3) & B (1 dan 3): Menjebak siswa yang lupa biaya layanan Rp 20.000 pada paket (1) sehingga mengira 1.280k + 1.160k = 2.440k masih cukup.',
        'D (4): Menjebak siswa yang lupa cashback Rp 30.000 pada paket (2) sehingga mengira totalnya Rp 2.460.000 (> anggaran).',
        'E (1, 2, 3, dan 4): Tidak menghitung batas anggaran secara cermat.',
      ],
      quickTrick:
        'Lihat pola opsi SNBT: jika (1) gagal karena +Rp 20.000 menembus batas Rp 2.450.000, opsi A, B, E langsung gugur! Tinggal uji paket (2) — ternyata cashback menyelamatkan paket (2), sehingga langsung C.',
      gacorTips:
        'Pada soal pernyataan (1)(2)(3)(4), uji dulu pernyataan yang paling tipis selisihnya terhadap anggaran agar langsung mengeliminasi 2–3 opsi sekaligus.',
    },
  },
  {
    id: 4,
    groupId: 'teks-1',
    format: 'single_choice',
    topic: 'Aritmetika Sosial & Optimasi Biaya',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.35, b: 0.65, c: 0.2 },
    prompt:
      'Nayla membeli 1 unit Headphone ANC dan 1 unit Webcam 4K di Toko QUANTUM dalam satu transaksi. Setelah dikurangi diskon barang dan cashback langsung yang berlaku, total tagihan tersebut dikenai PPN sebesar 11%. Jumlah akhir yang harus dibayar Nayla adalah ...',
    options: [
      { key: 'A', label: 'Rp 1.838.160,00' },
      { key: 'B', label: 'Rp 1.841.460,00' },
      { key: 'C', label: 'Rp 1.871.460,00' },
      { key: 'D', label: 'Rp 1.824.600,00' },
      { key: 'E', label: 'Rp 1.821.600,00' },
    ],
    correctAnswer: 'A',
    narrationText:
      'Soal nomor 4. Nayla membeli satu Headphone ANC dan satu Webcam 4K di Toko Quantum dalam satu transaksi. Setelah dikurangi diskon barang dan cashback langsung yang berlaku, total tagihan tersebut dikenai pajak pertambahan nilai sebesar sebelas persen. Jumlah akhir yang harus dibayar Nayla adalah. A: satu juta delapan ratus tiga puluh delapan ribu seratus enam puluh rupiah. B: satu juta delapan ratus empat puluh satu ribu empat ratus enam puluh rupiah. C: satu juta delapan ratus tujuh puluh satu ribu empat ratus enam puluh rupiah. D: satu juta delapan ratus dua puluh empat ribu enam ratus rupiah. E: satu juta delapan ratus dua puluh satu ribu enam ratus rupiah.',
    explanation: {
      answerSummary: 'A (Rp 1.838.160,00)',
      keyInformation: [
        'Headphone ANC di QUANTUM: 0,62 × Rp 1.500.000 = Rp 930.000.',
        'Webcam 4K di QUANTUM: 0,9 × 0,7 × Rp 1.200.000 = Rp 756.000.',
        'Cashback Rp 30.000 diberikan SEBELUM perhitungan PPN 11%.',
      ],
      mathConcept: 'Komposisi operasi persentase berurutan: Harga Akhir = (Subtotal Diskon − Cashback) × (1 + 0,11).',
      formalSteps: [
        'Subtotal setelah diskon barang = Rp 930.000 + Rp 756.000 = Rp 1.686.000.',
        'Karena Rp 1.686.000 ≥ Rp 1.500.000, Nayla berhak mendapat cashback langsung Rp 30.000.',
        'Dasar pengenaan pajak (DPP) = Rp 1.686.000 − Rp 30.000 = Rp 1.656.000.',
        'PPN 11% = 0,11 × Rp 1.656.000 = Rp 165.600 + Rp 16.560 = Rp 182.160.',
        'Total akhir = Rp 1.656.000 + Rp 182.160 = Rp 1.838.160,00.',
      ],
      whyCorrect:
        'Urutan operasi tepat mengikuti teks: diskon barang → cashback Rp 30.000 → PPN 11% atas sisa tagihan Rp 1.656.000.',
      distractorAnalysis: [
        'B (Rp 1.841.460): Kesalahan urutan — menghitung PPN 11% dulu baru dikurangi Rp 30.000 (selisih tepat 11% × 30.000 = Rp 3.300).',
        'C (Rp 1.871.460): Lupa mengurangkan cashback Rp 30.000.',
        'D (Rp 1.824.600) & E (Rp 1.821.600): Menggunakan tarif pajak lama 10% alih-alih 11%.',
      ],
      quickTrick:
        'Untuk mengalikan dengan 11%, cukup geser satu digit: 1.656.000 + 165.600 + 16.560. Cek dua digit terakhir ratusan/puluhan: ...160! Opsi dengan akhiran 160 tinggal A, B, C — lalu pastikan cashback dipotong sebelum PPN.',
      gacorTips:
        'Selalu perhatikan kata penghubung urutan seperti "setelah ... kemudian ..." karena sifat perkalian pajak tidak komutatif terhadap pengurangan nominal tetap.',
    },
  },

  // ================= TEKS 2: SOAL 5 - 8 =================
  {
    id: 5,
    groupId: 'teks-2',
    format: 'single_choice',
    topic: 'Kecepatan, Jarak, dan Waktu',
    difficultyLabel: 'Menengah',
    lang: 'id-ID',
    irt: { a: 1.25, b: 0.15, c: 0.2 },
    prompt: 'Jarak lintasan antara rumah Bima dan kampusnya adalah ...',
    options: [
      { key: 'A', label: '32 km' },
      { key: 'B', label: '36 km' },
      { key: 'C', label: '40 km' },
      { key: 'D', label: '45 km' },
      { key: 'E', label: '48 km' },
    ],
    correctAnswer: 'C',
    narrationText:
      'Soal nomor 5. Jarak lintasan antara rumah Bima dan kampusnya adalah. A: tiga puluh dua kilometer. B: tiga puluh enam kilometer. C: empat puluh kilometer. D: empat puluh lima kilometer. E: empat puluh delapan kilometer.',
    explanation: {
      answerSummary: 'C (40 km)',
      keyInformation: [
        'Pada v₁ = 32 km/jam → terlambat 27 menit (+27/60 jam).',
        'Pada v₂ = 60 km/jam → lebih awal 8 menit (−8/60 jam).',
        'Total selisih waktu tempuh Δt = 27 + 8 = 35 menit = 7/12 jam.',
      ],
      mathConcept: 'Persamaan linear satu variabel dari hubungan s = v × t.',
      formalSteps: [
        'Misalkan jarak rumah ke kampus adalah s km dan waktu ideal tepat waktu adalah T jam.',
        's / 32 = T + 27/60 dan s / 60 = T − 8/60.',
        'Kurangkan kedua persamaan: s/32 − s/60 = 35/60 = 7/12.',
        'Samakan penyebut dengan KPK(32, 60) = 480: (15s − 8s) / 480 = 7/12.',
        '7s / 480 = 7/12 → s = 480 / 12 = 40 km.',
      ],
      whyCorrect:
        'Pada jarak 40 km, waktu tempuh di 32 km/jam adalah 75 menit dan di 60 km/jam adalah 40 menit. Selisihnya tepat 35 menit (= 27 + 8 menit).',
      distractorAnalysis: [
        'A (32 km) & B (36 km): Terjadi jika salah menghitung selisih waktu menjadi 27 − 8 = 19 menit atau keliru membagi 480.',
        'D (45 km) & E (48 km): Mengalikan sembarangan angka menit terhadap kecepatan.',
      ],
      quickTrick:
        'Gunakan rumus langsung: s = (v₁ × v₂ × Δt) / (v₂ − v₁) = (32 × 60 × 35/60) / (60 − 32) = (32 × 35) / 28 = (32 × 5) / 4 = 40 km!',
      gacorTips:
        'Hati-hati dengan kata "terlambat" (+) dan "lebih awal" (−): selisih keduanya selalu DIJUMLAHKAN, bukan dikurangkan!',
    },
  },
  {
    id: 6,
    groupId: 'teks-2',
    format: 'single_choice',
    topic: 'Kecepatan, Jarak, dan Waktu',
    difficultyLabel: 'Menengah',
    lang: 'id-ID',
    irt: { a: 1.2, b: 0.25, c: 0.2 },
    prompt: 'Jadwal kuliah pertama di kampus Bima dimulai tepat pukul ...',
    options: [
      { key: 'A', label: '07.15 WIB' },
      { key: 'B', label: '07.22 WIB' },
      { key: 'C', label: '07.25 WIB' },
      { key: 'D', label: '07.30 WIB' },
      { key: 'E', label: '07.35 WIB' },
    ],
    correctAnswer: 'D',
    narrationText:
      'Soal nomor 6. Jadwal kuliah pertama di kampus Bima dimulai tepat pukul. A: tujuh lima belas. B: tujuh dua puluh dua. C: tujuh dua puluh lima. D: tujuh tiga puluh. E: tujuh tiga puluh lima waktu Indonesia barat.',
    explanation: {
      answerSummary: 'D (07.30 WIB)',
      keyInformation: [
        'Jam berangkat Bima: 06.42 WIB.',
        'Jarak rumah ke kampus: 40 km (dari Soal 5).',
        'Saat v = 60 km/jam, ia tiba 8 menit lebih awal.',
      ],
      mathConcept: 'Konversi jam-menit dan waktu tempuh t = s / v.',
      formalSteps: [
        'Waktu tempuh pada 60 km/jam: t₂ = 40 / 60 jam = 40 menit.',
        'Jam tiba Bima = 06.42 + 00.40 = 07.22 WIB.',
        'Karena 07.22 WIB adalah 8 menit sebelum kuliah dimulai, maka jam mulai = 07.22 + 00.08 = 07.30 WIB.',
        'Cek silang dengan v₁ = 32 km/jam: t₁ = 40 / 32 × 60 = 75 menit (1 jam 15 menit). Tiba = 06.42 + 01.15 = 07.57 WIB, benar terlambat 27 menit dari 07.30 WIB!',
      ],
      whyCorrect:
        'Kedua kondisi kecepatan secara konsisten menunjuk pukul 07.30 WIB sebagai jadwal kuliah dimulai.',
      distractorAnalysis: [
        'B (07.22 WIB): Jebakan paling sering — itu waktu tiba Bima saat 60 km/jam, belum ditambah 8 menit lebih awal.',
        'A, C, E: Kesalahan aritmetika penjumlahan jam 06.42 atau pengurangan menit.',
      ],
      quickTrick:
        'Selalu gunakan skenario kecepatan 60 km/jam dulu karena 1 km/menit! Jadi 40 km otomatis = 40 menit. 06.42 + 40 menit = 07.22, lalu +8 menit = 07.30 WIB.',
      gacorTips:
        'Kecepatan 60 km/jam itu emas di SNBT: ubah langsung menjadi "1 km per menit" agar bebas pecahan jam!',
    },
  },
  {
    id: 7,
    groupId: 'teks-2',
    format: 'integer_input',
    topic: 'Kecepatan, Jarak, dan Waktu',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.45, b: 0.75, c: 0.05 },
    prompt:
      'Agar Bima tiba tepat waktu saat kuliah dimulai (pukul 07.30 WIB), kecepatan konstan yang harus ia tempuh adalah ... km/jam. (Tuliskan jawaban Anda dalam bilangan cacah tanpa satuan.)',
    inputUnit: 'km/jam',
    inputHint: 'Masukkan bilangan cacah, contoh: 45',
    correctAnswer: '50',
    narrationText:
      'Soal nomor 7, isian singkat bilangan cacah. Agar Bima tiba tepat waktu saat kuliah dimulai, kecepatan konstan yang harus ia tempuh adalah titik-titik kilometer per jam. Tuliskan jawaban Anda dalam bilangan cacah tanpa satuan.',
    explanation: {
      answerSummary: '50 (km/jam)',
      keyInformation: [
        'Jarak rumah ke kampus s = 40 km.',
        'Waktu ideal T = 07.30 − 06.42 = 48 menit = 48/60 jam = 4/5 jam.',
      ],
      mathConcept: 'Kecepatan rata-rata wajib: v = s / T (bukan rata-rata aritmatika v₁ dan v₂).',
      formalSteps: [
        'Hitung waktu ideal: T = 48 menit = 48 / 60 = 4/5 jam.',
        'Hitung kecepatan tepat waktu: v = 40 / (4/5) = 40 × 5 / 4 = 50 km/jam.',
        'Verifikasi: pada 50 km/jam, waktu tempuh = 40/50 × 60 = 48 menit. 06.42 + 48 menit = 07.30 WIB tepat!',
      ],
      whyCorrect:
        'Kecepatan 50 km/jam tepat menghasilkan durasi perjalanan 48 menit sehingga tidak terlambat maupun terlalu awal.',
      distractorAnalysis: [
        'Jawaban 46 km/jam (salah): Menggunakan rata-rata aritmatika (32 + 60) / 2, padahal selisih waktu (+27 dan −8) tidak simetris.',
        'Jawaban 42 km/jam (salah): Menggunakan rata-rata harmonik 2v₁v₂/(v₁+v₂) yang hanya berlaku bila waktu tiba simetris.',
      ],
      quickTrick:
        'Gunakan rasio terbalik waktu: T / t₂ = 48 / 40 = 6 / 5, maka v = (5/6) × 60 = 50 km/jam!',
      gacorTips:
        'Soal isian singkat tidak punya tebakan opsi — selalu cek balik jawaban ke jam tiba awal (06.42 + s/v = 07.30)!',
    },
  },
  {
    id: 8,
    groupId: 'teks-2',
    format: 'true_false_matrix',
    topic: 'Kecepatan, Jarak, dan Waktu',
    difficultyLabel: 'HOTS Tinggi',
    lang: 'id-ID',
    irt: { a: 1.6, b: 1.25, c: 0.2 },
    prompt:
      'Evaluasi ketiga skenario perjalanan berikut berdasarkan data rumah–kampus Bima pada Teks 2, lalu tentukan apakah setiap pernyataan Benar atau Salah!',
    statements: [
      'Jika Bima menempuh setengah jarak pertama (20 km) dengan kecepatan 40 km/jam dan setengah jarak sisanya dengan kecepatan 60 km/jam, ia akan tiba tepat waktu.',
      'Jika suatu pagi Bima berangkat 8 menit lebih awal dari biasanya (pukul 06.34 WIB) dengan kecepatan konstan 40 km/jam, ia tetap akan terlambat 4 menit.',
      'Jika Bima berangkat pukul 06.42 WIB dengan kecepatan konstan 75 km/jam, ia akan tiba di kampus pukul 07.14 WIB.',
    ],
    options: [
      { key: 'A', label: 'BBS' },
      { key: 'B', label: 'BSB' },
      { key: 'C', label: 'SBS' },
      { key: 'D', label: 'SBB' },
      { key: 'E', label: 'SSS' },
    ],
    correctAnswer: 'D',
    correctMatrix: ['S', 'B', 'B'],
    narrationText:
      'Soal nomor 8. Evaluasi tiga skenario perjalanan berikut. Pernyataan pertama: Jika Bima menempuh setengah jarak pertama dengan kecepatan empat puluh kilometer per jam dan setengah jarak sisanya enam puluh kilometer per jam, ia akan tiba tepat waktu. Pernyataan kedua: Jika Bima berangkat delapan menit lebih awal pada pukul enam tiga puluh empat dengan kecepatan konstan empat puluh kilometer per jam, ia tetap akan terlambat empat menit. Pernyataan ketiga: Jika Bima berangkat pukul enam empat puluh dua dengan kecepatan konstan tujuh puluh lima kilometer per jam, ia akan tiba pukul tujuh empat belas waktu Indonesia barat. Pilihan A: BBS. B: BSB. C: SBS. D: SBB. E: SSS.',
    explanation: {
      answerSummary: 'D (SBB — Salah, Benar, Benar)',
      keyInformation: [
        'Jarak s = 40 km, jadwal mulai 07.30 WIB, durasi ideal T = 48 menit.',
        'Pada kecepatan dua fase dengan jarak sama, kecepatan rata-rata adalah rata-rata HARMONIK, bukan aritmatika.',
      ],
      mathConcept: 'Rata-rata harmonik v_rata = 2v₁v₂ / (v₁ + v₂) dan penjumlahan waktu tempuh per segmen.',
      formalSteps: [
        'Pernyataan 1: t = 20/40 + 20/60 = 30 menit + 20 menit = 50 menit (> 48 menit → terlambat 2 menit). Maka SALAH.',
        'Pernyataan 2: t = 40/40 = 1 jam = 60 menit. Berangkat 06.34 WIB → tiba pukul 07.34 WIB, terlambat 4 menit dari 07.30 WIB. Maka BENAR.',
        'Pernyataan 3: t = 40/75 jam = 40/75 × 60 = 32 menit. Berangkat 06.42 WIB → tiba pukul 07.14 WIB. Maka BENAR.',
      ],
      whyCorrect:
        'Urutan kebenaran ketiga pernyataan adalah Salah, Benar, Benar (SBB), sesuai dengan opsi D.',
      distractorAnalysis: [
        'A (BBS) & B (BSB): Jebakan terbesar di SNBT — mengira rata-rata 40 dan 60 km/jam adalah 50 km/jam sehingga tepat waktu, padahal kecepatan rata-ratanya hanya 2(40)(60)/(40+60) = 48 km/jam!',
        'C (SBS) & E (SSS): Salah mengonversi pecahan 40/75 jam menjadi menit atau keliru menghitung 06.34 + 60 menit.',
      ],
      quickTrick:
        'Ingat hukum emas jarak sama: rata-rata harmonik SELALU lebih kecil dari rata-rata aritmatika. Jadi 40 dan 60 km/jam PASTI menghasilkan kecepatan rata-rata < 50 km/jam → pasti terlambat! Pernyataan 1 langsung SALAH.',
      gacorTips:
        'Jangan pernah menjumlahkan dua kecepatan lalu membagi dua kecuali durasi waktu tempuh pada kedua kecepatan itu sama persis.',
    },
  },

  // ================= TEKS 3: SOAL 9 & 10 =================
  {
    id: 9,
    groupId: 'teks-3',
    format: 'single_choice',
    topic: 'Geometri Ruang (Limas Terpancung)',
    difficultyLabel: 'HOTS Tinggi',
    lang: 'id-ID',
    irt: { a: 1.7, b: 1.55, c: 0.2 },
    prompt: 'Volume ruang bagian dalam kap lampu (Bagian II) yang dirancang Nadia adalah ... cm³.',
    options: [
      { key: 'A', label: '1.896√7' },
      { key: 'B', label: '2.844√7' },
      { key: 'C', label: '3.120√7' },
      { key: 'D', label: '3.456√7' },
      { key: 'E', label: '3.792√7' },
    ],
    correctAnswer: 'E',
    narrationText:
      'Soal nomor 9. Volume ruang bagian dalam kap lampu Bagian dua yang dirancang Nadia adalah titik-titik sentimeter kubik. A: seribu delapan ratus sembilan puluh enam akar tujuh. B: dua ribu delapan ratus empat puluh empat akar tujuh. C: tiga ribu seratus dua puluh akar tujuh. D: tiga ribu empat ratus lima puluh enam akar tujuh. E: tiga ribu tujuh ratus sembilan puluh dua akar tujuh.',
    explanation: {
      answerSummary: 'E (3.792√7 cm³)',
      keyInformation: [
        'Alas bawah persegi s₂ = 42 cm → L₂ = 42² = 1.764 cm².',
        'Alas atas persegi s₁ = 18 cm → L₁ = 18² = 324 cm².',
        'Rusuk miring sisi tegak m = 20 cm.',
      ],
      mathConcept: 'Teorema Pythagoras dua tahap (mencari tinggi trapesium lalu tinggi tegak frustum) serta volume limas terpancung V = (h/3)(L₂ + √(L₁L₂) + L₁).',
      formalSteps: [
        'Langkah 1 — Setengah selisih sisi persegi: Δ = (42 − 18) / 2 = 12 cm.',
        'Langkah 2 — Tinggi sisi tegak trapesium (t_s): t_s = √(20² − 12²) = √(400 − 144) = √256 = 16 cm.',
        'Langkah 3 — Tinggi vertikal kap lampu (h): h = √(t_s² − Δ²) = √(16² − 12²) = √(256 − 144) = √112 = 4√7 cm.',
        'Langkah 4 — Volume frustum: V = (4√7 / 3) × (42² + 42×18 + 18²) = (4√7 / 3) × (1.764 + 756 + 324) = (4√7 / 3) × 2.844 = 4√7 × 948 = 3.792√7 cm³.',
        'Verifikasi kesebangunan: rasio s₁/s₂ = 18/42 = 3/7 → h_besar = 7√7, h_kecil = 3√7. V = (1/3)(1.764)(7√7) − (1/3)(324)(3√7) = 4.116√7 − 324√7 = 3.792√7 cm³.',
      ],
      whyCorrect:
        'Baik rumus langsung limas terpancung maupun selisih volume limas besar dan limas kecil sama-sama menghasilkan tepat 3.792√7 cm³.',
      distractorAnalysis: [
        'B (2.844√7): Mengalikan jumlah luas dengan h/3 namun memakai √7 saja (lupa faktor 4 pada 4√7) atau salah membagi 3.',
        'A (1.896√7): Setengah dari nilai benar akibat memakai s₂ − s₁ = 24 sebagai Δ alih-alih dibagi dua.',
        'C & D: Kesalahan penghitungan perkalian alas atas-bawah atau menggunakan m = 20 cm secara keliru sebagai tinggi trapesium.',
      ],
      quickTrick:
        'Gunakan tripel Pythagoras (12, 16, 20) untuk langsung mendapat tinggi trapesium 16 cm! Lalu h = √(16²−12²) = 4√7. Karena 42 = 6×7 dan 18 = 6×3, faktor persekutuan 6² = 36 membuat (s₂²+s₁s₂+s₁²)/3 = 12(49+21+9) = 12×79 = 948. Kali 4√7 = 3.792√7!',
      gacorTips:
        'Bedakan tiga jenis tinggi pada limas terpancung: rusuk miring (m), tinggi trapesium sisi tegak (t_s), dan tinggi tegak lurus ruang (h), dengan urutan wajib m > t_s > h!',
    },
  },
  {
    id: 10,
    groupId: 'teks-3',
    format: 'true_false_matrix',
    topic: 'Geometri Ruang (Limas Terpancung)',
    difficultyLabel: 'Sulit',
    lang: 'id-ID',
    irt: { a: 1.5, b: 1.0, c: 0.2 },
    prompt:
      'Berdasarkan ukuran rancangan kap lampu Bagian II pada Teks 3, tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      'Panjang minimum kawat yang dibutuhkan untuk membuat seluruh kerangka kap lampu tersebut adalah 320 cm.',
      'Total luas bagian atas dan bawah kap lampu yang terbuka (tidak tertutup kain) adalah 2.088 cm².',
      'Setiap potongan kain penutup sisi tegak berbentuk trapesium sama kaki dengan tinggi 20 cm.',
    ],
    options: [
      { key: 'A', label: 'BBS' },
      { key: 'B', label: 'BSB' },
      { key: 'C', label: 'BSS' },
      { key: 'D', label: 'SBS' },
      { key: 'E', label: 'SBB' },
    ],
    correctAnswer: 'A',
    correctMatrix: ['B', 'B', 'S'],
    narrationText:
      'Soal nomor 10. Berdasarkan ukuran rancangan kap lampu Bagian dua pada Teks tiga, tentukan benar atau salah. Pernyataan pertama: Panjang minimum kawat untuk seluruh kerangka kap lampu adalah tiga ratus dua puluh sentimeter. Pernyataan kedua: Total luas bagian atas dan bawah kap lampu yang terbuka adalah dua ribu delapan puluh delapan sentimeter persegi. Pernyataan ketiga: Setiap potongan kain penutup sisi tegak berbentuk trapesium sama kaki dengan tinggi dua puluh sentimeter. Pilihan A: BBS. B: BSB. C: BSS. D: SBS. E: SBB.',
    explanation: {
      answerSummary: 'A (BBS — Benar, Benar, Salah)',
      keyInformation: [
        'Kerangka limas terpancung terdiri atas 12 rusuk: 4 bawah (42 cm), 4 atas (18 cm), dan 4 miring (20 cm).',
        'Dua bidang terbuka berbentuk persegi: 42 × 42 dan 18 × 18.',
        '20 cm adalah rusuk miring (kaki trapesium), bukan tinggi trapesium.',
      ],
      mathConcept: 'Sifat bangun ruang limas segiempat beraturan terpancung dan identifikasi unsur trapesium sama kaki.',
      formalSteps: [
        'Pernyataan 1: Total panjang kawat = 4 × (42 + 18 + 20) = 4 × 80 = 320 cm → BENAR.',
        'Pernyataan 2: Luas bagian terbuka = L_alas + L_atas = 42² + 18² = 1.764 + 324 = 2.088 cm² → BENAR.',
        'Pernyataan 3: Bentuk kain memang trapesium sama kaki, TETAPI tingginya adalah t_s = √(20² − 12²) = 16 cm (bukan 20 cm!). Maka pernyataan SALAH.',
      ],
      whyCorrect:
        'Pernyataan 1 dan 2 bernilai Benar, sedangkan pernyataan 3 menjebak dengan menukar kaki trapesium (20 cm) sebagai tingginya.',
      distractorAnalysis: [
        'B (BSB) & C (BSS): Gagal menghitung 42² + 18² = 2.088 (atau hanya menghitung salah satu lubang saja).',
        'D (SBS) & E (SBB): Lupa mengalikan 4 rusuk untuk salah satu kelompok sisi atau tidak memeriksa definisi tinggi trapesium.',
      ],
      quickTrick:
        'Pada trapesium sama kaki, tinggi selalu LEBIH PENDEK dari kaki miringnya (20 cm). Jadi klaim "tinggi = 20 cm" otomatis langsung SALAH tanpa perlu hitung ulang!',
      gacorTips:
        'Cek kalimat majemuk di soal B/S: bagian pertama ("trapesium sama kaki") bisa benar, namun jebakan justru disembunyikan di angka pada bagian akhir kalimat.',
    },
  },
];
