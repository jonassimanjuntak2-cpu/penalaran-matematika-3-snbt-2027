/**
 * Kalimat motivasi lucu, cerdas, dan menghibur yang berbeda pada setiap slide (header & footer).
 * Tidak ada kalimat yang diulang antar slide.
 */
export interface SlideMotivation {
  header: string;
  footer: string;
}

export const COVER_MOTIVATION =
  'Rumus boleh lupa sejenak, tapi logika wajib nyala terus sampai lolos PTN impian!';

export const SLIDE_MOTIVATIONS: SlideMotivation[] = [
  {
    header: 'Jangan takut soal diskon bertingkat — takutlah kalau isi dompet ikut terdiskon gara-gara asal menebak.',
    footer: 'Diskon 20% + 20% bukan 40%, sama seperti niat belajar setengah-setengah yang tak pernah jadi 100%!',
  },
  {
    header: 'Kecepatan motor bisa diatur, tapi kecepatan berpikir jernih itu yang mengantarmu tepat waktu ke PTN impian.',
    footer: 'Jangan cuma yakin "kayaknya C", pastikan dengan perhitungan biar tidak terlambat masuk jurusan favorit!',
  },
  {
    header: 'Bangun ruang itu bikin pusing cuma kalau kamu menghadapinya sambil melamun. Gambar sketsanya, taklukkan sudutnya!',
    footer: 'Kapasitas otakmu jauh lebih besar daripada volume kap lampu limas terpancung ini. Gas terus!',
  },
  {
    header: 'Diagram alir dan lingkaran bukan teka-teki mantan — ikuti panahnya satu per satu, pasti ketemu jawabannya!',
    footer: 'PTN impian tidak menerima alasan "soalnya panjang banget", tapi menerima hasil bacaan teliti dan perjuangan nyata.',
  },
  {
    header: 'Lima soal terakhir! Ingat, eksponensial itu seperti usahamu hari ini: konsisten sedikit demi sedikit, ujungnya melejit!',
    footer: 'Tumpahan minyak boleh menipis saat melebar, tapi semangatmu menuju SNBT 2027 justru makin tebal!',
  },
];

export const RESULT_MOTIVATION: SlideMotivation = {
  header: 'Hasil try out hari ini adalah peta jalanmu, bukan vonis akhir perjuanganmu!',
  footer: 'Salah di latihan itu investasi murah. Benar di SNBT 2027 itu kemenangan mahal!',
};
