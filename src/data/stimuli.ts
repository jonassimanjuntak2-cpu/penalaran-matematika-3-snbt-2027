import type { StimulusGroup } from '../types/exam';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    code: 'TEKS 1',
    title: 'Promo Diskon Bertingkat & Aturan Struk Toko Elektronik',
    subtitle: 'Untuk menjawab soal nomor 1 sampai 4',
    stimulusType: 'narrative_table',
    topic: 'Aritmetika Sosial & Optimasi Biaya',
    questionIds: [1, 2, 3, 4],
    lang: 'id-ID',
    paragraphs: [
      'Menyambut musim ujian dan tahun ajaran baru, dua gerai perlengkapan belajar digital, yaitu Toko "ALGORITMA" dan Toko "QUANTUM", menyelenggarakan promo besar-besaran. Untuk pembelian 1 unit barang yang sama, skema diskon yang ditawarkan kedua toko disajikan pada tabel berikut. Diskon bertingkat a% + b% berarti harga awal dipotong sebesar a% terlebih dahulu, kemudian harga sisa dipotong kembali sebesar b%.',
    ],
    tableData: {
      caption: 'Daftar Harga Normal dan Skema Diskon per 1 Unit Barang',
      headers: ['Jenis Barang', 'Harga Normal', 'Toko ALGORITMA', 'Toko QUANTUM'],
      rows: [
        {
          item: 'Tablet Grafis',
          price: 'Rp 2.000.000,00',
          storeA: 'Diskon 20% + 20%',
          storeB: 'Diskon 35%',
        },
        {
          item: 'Keyboard Mekanik',
          price: 'Rp 1.000.000,00',
          storeA: 'Diskon 25% + 20%',
          storeB: 'Diskon 42%',
        },
        {
          item: 'Headphone ANC',
          price: 'Rp 1.500.000,00',
          storeA: 'Diskon 30% + 10%',
          storeB: 'Diskon 38%',
        },
        {
          item: 'Webcam 4K',
          price: 'Rp 1.200.000,00',
          storeA: 'Diskon 20% + 25%',
          storeB: 'Diskon 10% + 30%',
        },
      ],
    },
    rules: [
      'Toko ALGORITMA mengenakan biaya layanan pengemasan sebesar Rp 20.000,00 per struk hanya jika total belanja setelah diskon kurang dari Rp 2.000.000,00 (gratis jika minimal Rp 2.000.000,00).',
      'Toko QUANTUM memberikan potongan tambahan (cashback langsung) sebesar Rp 30.000,00 per struk jika total belanja setelah diskon minimal Rp 1.500.000,00.',
      'Untuk satu kunjungan di toko yang sama, seluruh barang digabung dalam satu struk transaksi. Jika tidak membeli barang di suatu toko, tidak ada transaksi maupun biaya di toko tersebut.',
    ],
    narrationText:
      'Teks satu. Promo diskon bertingkat dan aturan struk toko elektronik. Menyambut musim ujian dan tahun ajaran baru, Toko Algoritma dan Toko Quantum menawarkan diskon. Diskon bertingkat a persen ditambah b persen berarti harga awal dipotong a persen terlebih dahulu, lalu sisa harga dipotong lagi b persen. Tabel daftar barang: Tablet Grafis harga normal dua juta rupiah, di Toko Algoritma diskon dua puluh persen tambah dua puluh persen, di Toko Quantum diskon tiga puluh lima persen. Keyboard Mekanik harga normal satu juta rupiah, di Toko Algoritma diskon dua puluh lima persen tambah dua puluh persen, di Toko Quantum diskon empat puluh dua persen. Headphone ANC harga normal satu juta lima ratus ribu rupiah, di Toko Algoritma diskon tiga puluh persen tambah sepuluh persen, di Toko Quantum diskon tiga puluh delapan persen. Webcam 4K harga normal satu juta dua ratus ribu rupiah, di Toko Algoritma diskon dua puluh persen tambah dua puluh lima persen, di Toko Quantum diskon sepuluh persen tambah tiga puluh persen. Aturan tambahan per struk: Toko Algoritma mengenakan biaya layanan dua puluh ribu rupiah hanya jika total belanja setelah diskon kurang dari dua juta rupiah, dan gratis jika minimal dua juta rupiah. Toko Quantum memberikan cashback langsung tiga puluh ribu rupiah jika total belanja setelah diskon minimal satu juta lima ratus ribu rupiah.',
  },
  {
    id: 'teks-2',
    code: 'TEKS 2',
    title: 'Perjalanan Harian & Optimalisasi Kecepatan Menuju Kampus',
    subtitle: 'Untuk menjawab soal nomor 5 sampai 8',
    stimulusType: 'narrative',
    topic: 'Kecepatan, Jarak, dan Waktu',
    questionIds: [5, 6, 7, 8],
    lang: 'id-ID',
    paragraphs: [
      'Setiap pagi Bima berangkat dari rumahnya menuju kampus tepat pukul 06.42 WIB menggunakan sepeda motor listrik dengan rute yang selalu sama. Apabila ia memacu motornya pada kecepatan konstan 32 km/jam, ia tiba di kampus terlambat 27 menit dari jadwal kuliah pertama dimulai.',
      'Sebaliknya, apabila ia mengendarai motornya pada kecepatan konstan 60 km/jam melalui rute yang sama, ia tiba di kampus 8 menit lebih awal sebelum jadwal kuliah pertama dimulai.',
    ],
    rules: [
      'Waktu tempuh diasumsikan murni bergantung pada jarak lintasan dan kecepatan konstan (abaikan waktu berhenti di lampu merah atau percepatan awal).',
    ],
    narrationText:
      'Teks dua. Perjalanan harian dan optimalisasi kecepatan menuju kampus. Setiap pagi Bima berangkat dari rumahnya menuju kampus tepat pukul enam lewat empat puluh dua menit waktu Indonesia barat menggunakan sepeda motor listrik dengan rute yang selalu sama. Jika ia memacu motornya pada kecepatan konstan tiga puluh dua kilometer per jam, ia tiba terlambat dua puluh tujuh menit dari jadwal kuliah pertama. Jika ia berkendara pada kecepatan konstan enam puluh kilometer per jam melalui rute yang sama, ia tiba delapan menit lebih awal sebelum jadwal kuliah pertama dimulai.',
  },
  {
    id: 'teks-3',
    code: 'TEKS 3',
    title: 'Rancangan Kap Lampu Limas Persegi Terpancung',
    subtitle: 'Untuk menjawab soal nomor 9 sampai 12',
    stimulusType: 'narrative_image_diagram3d',
    topic: 'Geometri Ruang (Limas Terpancung)',
    questionIds: [9, 10, 11, 12],
    lang: 'id-ID',
    paragraphs: [
      'Nadia merancang sebuah kap lampu gantung minimalis untuk ruang belajarnya menggunakan rangka kawat baja tipis dan penutup berbahan kain linen. Bentuk kap lampu yang ia inginkan menyerupai limas segiempat beraturan (alas persegi) yang dipotong sejajar alas.',
      'Pada gambar rancangan di bawah, limas utuh T.ABCD dipotong sejajar bidang alas ABCD sehingga terbagi menjadi dua bagian: Bagian I (limas puncak T.EFGH yang dilepas) dan Bagian II (limas terpancung ABCD.EFGH yang dijadikan kap lampu). Kedua ujung persegi atas dan bawah dibiarkan terbuka agar cahaya lampu dapat menyebar.',
    ],
    rules: [
      'Rusuk alas bawah persegi ABCD: AB = BC = CD = DA = 42 cm.',
      'Rusuk alas atas persegi EFGH: EF = FG = GH = HE = 18 cm.',
      'Rusuk miring sisi tegak Bagian II: AE = BF = CG = DH = 20 cm.',
    ],
    visualCaption:
      'Kiri: Ilustrasi kap lampu gantung persegi dengan rangka kawat dan kain linen. Kanan: Diagram geometri 3D limas T.ABCD dipotong sejajar alas membentuk Bagian I (T.EFGH) dan Bagian II (ABCD.EFGH) dengan AB = 42 cm, EF = 18 cm, dan AE = 20 cm.',
    narrationText:
      'Teks tiga. Rancangan kap lampu limas persegi terpancung. Nadia merancang kap lampu gantung minimalis dari rangka kawat baja dan penutup kain linen berbentuk limas segiempat beraturan yang dipotong sejajar alas. Pada ilustrasi dan diagram tiga dimensi, limas utuh T A B C D dipotong sejajar alas sehingga terbagi menjadi Bagian satu yaitu limas puncak T E F G H yang dilepas, dan Bagian dua yaitu limas terpancung A B C D E F G H yang dijadikan kap lampu. Bagian atas E F G H dan bawah A B C D dibiarkan terbuka tanpa kain. Dimensi diketahui: panjang rusuk alas bawah persegi A B sama dengan empat puluh dua sentimeter, panjang rusuk alas atas persegi E F sama dengan delapan belas sentimeter, dan panjang rusuk miring sisi tegak A E sama dengan dua puluh sentimeter.',
  },
  {
    id: 'teks-4',
    code: 'TEKS 4',
    title: 'Alur Produksi & Distribusi Kedelai Sentra Pangan',
    subtitle: 'Untuk menjawab soal nomor 13 sampai 16',
    stimulusType: 'narrative_pie_flowchart',
    topic: 'Analisis Data, Proporsi, dan Diagram Alir',
    questionIds: [13, 14, 15, 16],
    lang: 'id-ID',
    paragraphs: [
      'Setiap hari Sentra Pangan "Sari Kedelai Nusantara" mengolah bahan baku kedelai menjadi beberapa produk turunan. Data kebutuhan bahan baku kedelai (dalam kilogram) selama 3 hari produksi disajikan dalam diagram lingkaran di bawah ini, sedangkan tahapan pemilahan dan pengolahan ditampilkan dalam diagram alir produksi.',
      'Sebanyak 40% dari seluruh bahan baku kedelai setiap harinya merupakan kedelai nonimpor, dan sisanya merupakan kedelai impor. Dari seluruh kedelai nonimpor tersebut, 65% digunakan untuk pembuatan tahu potong dan sisanya digunakan untuk pembuatan susu kedelai.',
    ],
    rules: [
      '1 kg kedelai menghasilkan 45 potong tahu.',
      '1 kg kedelai menghasilkan 3 bungkus tempe ukuran 500 gram ATAU 6 bungkus tempe ukuran 250 gram.',
      '1 kg kedelai menghasilkan 12 liter susu kedelai.',
    ],
    visualCaption:
      'Kiri: Diagram lingkaran kebutuhan kedelai selama 3 hari (Hari ke-1: 1.200 kg, Hari ke-2: 1.800 kg, Hari ke-3: 3.000 kg; total 6.000 kg). Kanan: Diagram alir produksi kedelai — Impor diarahkan ke pembuatan tempe (ukuran 500 g atau 250 g), sedangkan nonimpor dipilah ke tahu potong atau susu kedelai.',
    narrationText:
      'Teks empat. Alur produksi dan distribusi kedelai sentra pangan. Diagram lingkaran menunjukkan kebutuhan bahan baku kedelai selama tiga hari: Hari ke-satu sebanyak seribu dua ratus kilogram atau dua puluh persen, Hari ke-dua sebanyak seribu delapan ratus kilogram atau tiga puluh persen, dan Hari ke-tiga sebanyak tiga ribu kilogram atau lima puluh persen, sehingga total tiga hari adalah enam ribu kilogram. Diagram alir menunjukkan bahan baku kedelai dicek apakah impor: jika ya, masuk ke pembuatan tempe lalu dipilah ukuran lima ratus gram atau dua ratus lima puluh gram. Jika tidak atau nonimpor, dicek apakah untuk tahu: jika ya, menjadi tahu potong; jika tidak, menjadi susu kedelai. Komposisi setiap hari: empat puluh persen kedelai adalah nonimpor dan enam puluh persen adalah impor. Dari kedelai nonimpor, enam puluh lima persen digunakan untuk tahu potong dan tiga puluh lima persen untuk susu kedelai. Konversi hasil per satu kilogram kedelai: empat puluh lima potong tahu, tiga bungkus tempe ukuran lima ratus gram atau enam bungkus tempe ukuran dua ratus lima puluh gram, serta dua belas liter susu kedelai.',
  },
  {
    id: 'teks-5',
    code: 'TEKS 5',
    title: 'Dinamika Dua Tumpahan Minyak Berbentuk Lingkaran',
    subtitle: 'Untuk menjawab soal nomor 17 sampai 20',
    stimulusType: 'narrative_schematic',
    topic: 'Fungsi Eksponensial & Pemodelan Geometri',
    questionIds: [17, 18, 19, 20],
    lang: 'id-ID',
    paragraphs: [
      'Di permukaan laut lepas pantai terdeteksi dua tumpahan minyak berbentuk lingkaran (silinder tipis) berlabel A dan B dengan ketebalan seragam pada masing-masing tumpahan. Jarak antara pusat lingkaran A dan pusat lingkaran B tetap konstan sebesar 576 meter.',
      'Pada saat pengamatan awal (t = 0), tumpahan A memiliki ketebalan 0,8 m dan jari-jari 8 m, sedangkan tumpahan B memiliki ketebalan 0,6 m dan jari-jari 1 m. Seiring waktu, jari-jari tumpahan A bertambah menjadi 2 kali lipat setiap 2 jam, sedangkan jari-jari tumpahan B bertambah menjadi 8 kali lipat setiap 2 jam. Volume masing-masing tumpahan minyak selalu tetap konstan sepanjang waktu.',
    ],
    rules: [
      'Model volume silinder tipis: V = π × r² × h (dengan r = jari-jari dan h = ketebalan).',
      'Karena tidak terjadi penguapan maupun penambahan minyak, maka r²(t) × h(t) = konstan untuk masing-masing tumpahan.',
    ],
    visualCaption:
      'Sketsa posisi awal (t = 0) dua tumpahan minyak A dan B dengan jarak antar pusat 576 meter (tidak digambar sesuai skala).',
    narrationText:
      'Teks lima. Dinamika dua tumpahan minyak berbentuk lingkaran. Di permukaan laut lepas pantai terdeteksi dua tumpahan minyak berbentuk lingkaran tipis berlabel A dan B. Jarak antar pusat kedua lingkaran tetap sebesar lima ratus tujuh puluh enam meter. Saat pengamatan awal t sama dengan nol, tumpahan A memiliki tebal nol koma delapan meter dan jari-jari delapan meter, sedangkan tumpahan B memiliki tebal nol koma enam meter dan jari-jari satu meter. Jari-jari tumpahan A menjadi dua kali lipat setiap dua jam, sedangkan jari-jari tumpahan B menjadi delapan kali lipat setiap dua jam. Volume masing-masing tumpahan selalu tetap konstan sepanjang waktu.',
  },
];
