export type PilihanJawaban = "Ya" | "Tidak" | "Tidak tahu";

export interface PertanyaanPenipuan {
  id: number;
  pertanyaan: string;
  penjelasanSingkat: string; // Teks bantuan konteks pertanyaan
  jawabanBerisiko: PilihanJawaban[]; // Jawaban yang terhitung sebagai risiko
  penjelasanBahaya: string; // Penjelasan yang muncul di halaman hasil jika berisiko
}

export const daftarPertanyaanPenipuan: PertanyaanPenipuan[] = [
  {
    id: 1,
    pertanyaan: "Apakah penyedianya terdaftar atau berizin OJK?",
    penjelasanSingkat:
      "Lembaga keuangan resmi di Indonesia wajib memiliki izin atau terdaftar di otoritas resmi.",
    jawabanBerisiko: ["Tidak", "Tidak tahu"],
    penjelasanBahaya:
      "Penyedia yang belum dipastikan berizin atau terdaftar di OJK berisiko tinggi beroperasi secara ilegal tanpa pengawasan resmi dan tanpa perlindungan konsumen.",
  },
  {
    id: 2,
    pertanyaan: "Apakah menjanjikan untung besar dan pasti dalam waktu singkat?",
    penjelasanSingkat:
      "Perhatikan apakah imbal hasil yang dijanjikan terdengar tidak masuk akal atau tanpa risiko penurunan.",
    jawabanBerisiko: ["Ya"],
    penjelasanBahaya:
      "Janji keuntungan besar, pasti, dan instan adalah ciri khas penipuan investasi atau skema perputaran uang semu, karena semua kegiatan usaha nyata selalu memiliki fluktuasi risiko.",
  },
  {
    id: 3,
    pertanyaan: "Apakah meminta akses ke kontak, galeri, atau lokasi di HP-mu?",
    penjelasanSingkat:
      "Aplikasi legal hanya meminta akses kamera, mikrofon, dan lokasi untuk keperluan verifikasi identitas dasar saat proses pengajuan.",
    jawabanBerisiko: ["Ya"],
    penjelasanBahaya:
      "Permintaan akses ke seluruh kontak telepon dan berkas galeri pribadi adalah tanda bahaya pinjaman ilegal yang biasanya disalahgunakan untuk mempermalukan atau mengancam peminjam.",
  },
  {
    id: 4,
    pertanyaan: "Apakah bunga, denda, dan biayanya tidak dijelaskan jelas di awal?",
    penjelasanSingkat:
      "Semua potongan biaya administrasi dan aturan denda keterlambatan harus transparan sebelum kamu menyetujui transaksi.",
    jawabanBerisiko: ["Ya"],
    penjelasanBahaya:
      "Biaya dan denda yang disembunyikan di awal bertujuan menjebak pengguna dengan tagihan membengkak tiba-tiba yang jauh melampaui jumlah uang yang diterima.",
  },
  {
    id: 5,
    pertanyaan: "Apakah kamu ditekan harus memutuskan sekarang juga?",
    penjelasanSingkat:
      "Pihak penipu sering menciptakan rasa panik atau buru-buru agar korban tidak sempat berpikir jernih.",
    jawabanBerisiko: ["Ya"],
    penjelasanBahaya:
      "Tekanan waktu yang memaksa keputusan instan adalah trik psikologis agar kamu tidak sempat mencari tahu kebenaran atau memeriksa legalitas pihak yang menawarkan.",
  },
  {
    id: 6,
    pertanyaan:
      "Apakah tawarannya datang dari orang atau pesan yang tidak kamu kenal (chat, SMS, media sosial)?",
    penjelasanSingkat:
      "Lembaga resmi tidak diperbolehkan menawarkan pinjaman atau investasi pribadi secara acak melalui pesan pribadi tanpa persetujuan.",
    jawabanBerisiko: ["Ya"],
    penjelasanBahaya:
      "Tawaran dana atau investasi instan lewat pesan singkat atau chat dari kontak tidak dikenal merupakan jalur utama penyebaran modus penipuan massal.",
  },
  {
    id: 7,
    pertanyaan: "Apakah kamu diminta mengajak orang lain bergabung supaya dapat untung?",
    penjelasanSingkat:
      "Cermati apakah keuntunganmu berasal dari penjualan produk sungguhan atau sekadar dari uang setoran anggota baru.",
    jawabanBerisiko: ["Ya"],
    penjelasanBahaya:
      "Kewajiban merekrut anggota baru untuk memperoleh bonus atau mencairkan dana mengarah pada skema piramida yang pasti merugikan anggota di tingkat bawah saat rekrutmen berhenti.",
  },
  {
    id: 8,
    pertanyaan:
      "Apakah ada cerita atau laporan penagihan kasar atau penyebaran data pribadi dari penyedia ini?",
    penjelasanSingkat:
      "Cari tahu ulasan atau pengalaman pengguna lain di internet atau komunitas sekitarmu.",
    jawabanBerisiko: ["Ya"],
    penjelasanBahaya:
      "Adanya laporan teror penagihan, kata-kata kasar, atau penyebaran data pribadi membuktikan penyedia tersebut tidak beretika dan mengabaikan batas privasi pengguna.",
  },
];
