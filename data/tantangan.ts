export interface SoalTantangan {
  pertanyaan: string;
  pilihan: string[];
  jawabanBenar: number; // Indeks pilihan yang benar (0, 1, 2, atau 3)
  penjelasan: string;
}

export type TipeTantangan = "misi" | "kuis";

export interface Tantangan {
  id: string;
  nomorHari: number; // 1-7
  namaHari: string; // Senin, Selasa, dst.
  tipe: TipeTantangan;
  judul: string;
  ringkasan: string;
  deskripsi: string;
  poin: number;
  ikon: string;
  langkahMisi?: string[];
  soalKuis?: SoalTantangan[];
}

export const daftarTantangan: Tantangan[] = [
  {
    id: "tantangan-senin",
    nomorHari: 1,
    namaHari: "Senin",
    tipe: "misi",
    judul: "Catat 3 Pengeluaranmu Hari Ini",
    ringkasan: "Luangkan waktu 2 menit untuk menulis 3 hal yang kamu bayar atau beli hari ini.",
    deskripsi:
      "Langkah paling awal untuk memahami keuangan adalah menyadari ke mana saja uangmu pergi. Tuliskan tiga pengeluaran terakhirmu hari ini, sekecil apa pun itu—mulai dari ongkos, parkir, sampai camilan.",
    poin: 10,
    ikon: "📝",
    langkahMisi: [
      "Buka aplikasi catatan di ponselmu atau gunakan selembar kertas kecil.",
      "Tuliskan 3 transaksi belanja atau pembayaran yang kamu lakukan hari ini beserta perkiraan biayanya.",
      "Beri tanda sederhana: mana yang termasuk kebutuhan pokok, dan mana yang sekadar jajan spontan.",
    ],
  },
  {
    id: "tantangan-selasa",
    nomorHari: 2,
    namaHari: "Selasa",
    tipe: "kuis",
    judul: "Kuis Kilat: Trik Mengendalikan Belanja Spontan",
    ringkasan: "Jawab 3 pertanyaan singkat untuk menguji refleksmu dalam menghadapi godaan belanja.",
    deskripsi:
      "Sering lapar mata saat melihat promo atau barang lucu? Uji pemahamanmu tentang trik sederhana agar uang saku atau gajimu tidak cepat ludes.",
    poin: 10,
    ikon: "🎯",
    soalKuis: [
      {
        pertanyaan:
          "Kamu melihat pakaian bagus dengan diskon besar, padahal barang itu tidak ada dalam rencanamu. Apa langkah paling bijak?",
        pilihan: [
          "Beli segera sebelum promonya habis",
          "Beri jeda waktu 24 jam untuk berpikir apakah kamu benar-benar butuh",
          "Pinjam uang teman agar bisa langsung bayar",
          "Beli dua sekalian mumpung sedang diskon",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Memberi jeda waktu 24 jam memberi kesempatan pikiranmu menjadi tenang, sehingga kamu bisa membedakan mana kebutuhan sungguhan dan mana sekadar keinginan sesaat.",
      },
      {
        pertanyaan: "Apa manfaat utama membuat daftar belanja sebelum pergi ke pasar atau minimarket?",
        pilihan: [
          "Supaya belanja terasa lebih lambat",
          "Membantu fokus hanya membeli barang yang memang dibutuhkan",
          "Menghabiskan seluruh uang tunai di saku",
          "Agar kasir tidak bingung melayani",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Daftar belanja menjadi pengingat tegas di tanganmu agar tidak mudah tergoda membeli barang lain yang dipajang di rak toko.",
      },
      {
        pertanyaan:
          "Jika saldo uangmu bulan ini hanya tersisa untuk kebutuhan makan pokok, sikap terbaik saat diajak nongkrong mahal adalah:",
        pilihan: [
          "Jujur mengatakan ada prioritas lain dan usulkan alternatif nongkrong hemat",
          "Pakai uang sewa tempat tinggal dulu demi gengsi",
          "Mengambil pinjaman cepat untuk nongkrong",
          "Ikut saja dan berharap ada yang membayarkan",
        ],
        jawabanBenar: 0,
        penjelasan:
          "Kebutuhan pokok dan stabilitas keuanganmu selalu lebih penting daripada rasa sungkan. Teman yang baik akan mengerti situasi dan prioritasmu.",
      },
    ],
  },
  {
    id: "tantangan-rabu",
    nomorHari: 3,
    namaHari: "Rabu",
    tipe: "misi",
    judul: "Periksa Langganan Digital yang Terlupakan",
    ringkasan: "Cek aplikasi di ponselmu dan temukan biaya langganan yang sudah jarang disentuh.",
    deskripsi:
      "Tanpa sadar, kita sering berlangganan aplikasi musik, video, atau layanan penyimpanan yang sudah berbulan-bulan tidak digunakan. Biaya kecil yang terpotong otomatis ini bisa menjadi beban tak kasat mata.",
    poin: 10,
    ikon: "🔍",
    langkahMisi: [
      "Buka menu pengaturan langganan di tokomu (Google Play Store atau Apple App Store).",
      "Lihat daftar layanan aktif yang menagih secara bulanan atau tahunan.",
      "Pertimbangkan untuk membatalkan layanan yang sudah tidak kamu buka dalam 30 hari terakhir.",
    ],
  },
  {
    id: "tantangan-kamis",
    nomorHari: 4,
    namaHari: "Kamis",
    tipe: "kuis",
    judul: "Kuis Kilat: Keamanan Akun dan Uang Digital",
    ringkasan: "Uji seberapa waspada kamu dalam melindungi dompet digital dan kata sandi pribadimu.",
    deskripsi:
      "Kemudahan uang digital perlu dibarengi kehati-hatian. Pastikan kamu tahu cara menjaga data penting agar akunmu tetap aman dari pihak tidak bertanggung jawab.",
    poin: 10,
    ikon: "🛡️",
    soalKuis: [
      {
        pertanyaan:
          "Ada telepon dari orang yang mengaku petugas resmi dan mendesakmu membacakan kode OTP SMS. Apa yang kamu lakukan?",
        pilihan: [
          "Langsung bacakan karena dia berbicara sangat sopan",
          "Tolak tegas dan jangan pernah membagikan kode OTP kepada siapa pun",
          "Kirimkan tangkapan layar SMS-nya saja",
          "Berikan kodenya asalkan dia berjanji tidak mengutak-atik saldo",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Kode OTP adalah kunci rahasia sekali pakai milikmu. Petugas resmi lembaga keuangan mana pun tidak akan pernah meminta kode OTP pelanggan.",
      },
      {
        pertanyaan: "Mengapa memakai kombinasi angka tanggal lahir untuk PIN ponsel atau ATM sangat berisiko?",
        pilihan: [
          "Karena sistem aplikasi otomatis memblokir tanggal lahir",
          "Karena tanggal lahir mudah diketahui orang lain melalui kartu identitas atau media sosial",
          "Supaya kamu tidak lupa tanggal ulang tahunmu sendiri",
          "Karena nomornya terlalu panjang",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Tanggal lahir adalah data pribadi yang mudah dicari orang lain. Gunakan kombinasi angka unik yang tidak berhubungan dengan identitas publikmu.",
      },
      {
        pertanyaan:
          "Kamu menerima pesan WhatsApp dari nomor asing berisi tautan hadiah uang tunai dengan tombol klaim cepat. Tindakan paling aman adalah:",
        pilihan: [
          "Abaikan pesan tersebut dan jangan mengeklik tautan apa pun",
          "Buka tautannya di browser untuk membuktikan",
          "Kirimkan nomor rekening dan nomor PIN untuk mencairkan hadiah",
          "Teruskan pesan ke semua teman kontakmu",
        ],
        jawabanBenar: 0,
        penjelasan:
          "Tautan asing yang menjanjikan hadiah mendadak sering kali merupakan modus penipuan (phishing) untuk mencuri data akun atau saldo dompetmu.",
      },
    ],
  },
  {
    id: "tantangan-jumat",
    nomorHari: 5,
    namaHari: "Jumat",
    tipe: "misi",
    judul: "Hari Sadar Belanja (Tahan Godaan Jajan)",
    ringkasan: "Tantang dirimu selama 24 jam untuk hanya belanja hal yang benar-benar esensial.",
    deskripsi:
      "Hari Jumat sering jadi momen lengah untuk jajan berlebih menjelang akhir pekan. Luangkan satu hari penuh ini dengan niat menahan pembelian impulsif di luar rencana kebutuhan harianmu.",
    poin: 10,
    ikon: "☕",
    langkahMisi: [
      "Bawa bekal minum atau camilan sendiri dari rumah jika kamu bepergian.",
      "Bila muncul godaan membeli barang lucu atau jajan manis spontan, beri catatan 'tunda dulu sampai besok'.",
      "Rasakan kepuasan di malam hari saat melihat sisa uang harianmu tetap utuh.",
    ],
  },
  {
    id: "tantangan-sabtu",
    nomorHari: 6,
    namaHari: "Sabtu",
    tipe: "kuis",
    judul: "Kuis Kilat: Memulai Kebiasaan Menabung Ringan",
    ringkasan: "Pahami cara menyisihkan uang tanpa rasa tertekan atau merasa kekurangan.",
    deskripsi:
      "Menabung bukan tentang siapa yang bisa langsung menyetor jutaan rupiah, melainkan tentang siapa yang bisa konsisten menyisihkan uang secara berkala.",
    poin: 10,
    ikon: "🌱",
    soalKuis: [
      {
        pertanyaan: "Kapan waktu paling tepat untuk menyisihkan uang untuk tabungan?",
        pilihan: [
          "Di akhir bulan dari uang yang kebetulan masih tersisa",
          "Di awal saat uang saku atau gaji baru saja masuk",
          "Hanya saat ada uang bonus yang tak terduga",
          "Ketika sedang ingin membeli barang mahal",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Prinsip 'bayar dirimu dulu' di awal memastikan uang tabungan sudah aman disisihkan sebelum habis terpakai untuk pengeluaran sehari-hari.",
      },
      {
        pertanyaan: "Jika kamu merasa sulit menabung dalam nominal besar, langkah awal terbaik adalah:",
        pilihan: [
          "Menunda menabung sampai penghasilanmu naik berkali-kali lipat",
          "Mulai dari nominal kecil yang ringan namun rutin disisihkan setiap hari atau minggu",
          "Meminjam uang orang lain untuk disimpan di tabungan",
          "Tidak makan selama dua hari agar bisa menabung banyak",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Konsistensi kebiasaan jauh lebih berharga di tahap awal. Nominal kecil yang rutin akan membangun disiplin diri yang kuat.",
      },
      {
        pertanyaan: "Apa alasan utama memisahkan rekening tabungan dengan rekening belanja harian?",
        pilihan: [
          "Supaya uang tabungan tidak sengaja tergesek untuk jajan sehari-hari",
          "Agar terlihat memiliki banyak rekening bank",
          "Supaya saldo belanja terlihat selalu banyak",
          "Karena aturan bank mewajibkan punya dua rekening",
        ],
        jawabanBenar: 0,
        penjelasan:
          "Pemisahan rekening menciptakan batas yang jelas antara uang yang boleh dipakai belanja dan uang yang sedang kamu simpan untuk tujuan masa depan.",
      },
    ],
  },
  {
    id: "tantangan-minggu",
    nomorHari: 7,
    namaHari: "Minggu",
    tipe: "misi",
    judul: "Cek Sisa Saldo & Siapkan Rencana Seminggu",
    ringkasan: "Luangkan 3 menit untuk mengevaluasi sisa saldo dan menyusun rencana pengeluaran minggu depan.",
    deskripsi:
      "Hari Minggu adalah waktu terbaik untuk bernapas sejenak dan mengecek kondisi dompetmu. Dengan mengetahui sisa uangmu hari ini, kamu bisa memasuki hari Senin tanpa rasa was-was.",
    poin: 10,
    ikon: "📊",
    langkahMisi: [
      "Buka mutasi rekening atau hitung sisa uang tunai yang tersisa di dompetmu.",
      "Perkirakan perkiraan ongkos transportasi dan makan wajib untuk 7 hari ke depan.",
      "Tentukan batas maksimal jajan santai untuk minggu depan agar tidak melebihi kemampuanmu.",
    ],
  },
];

/**
 * Mengambil tantangan harian sesuai dengan tanggal perangkat.
 * Perputaran 7 hari menggunakan index hari dalam seminggu (0 = Senin, 6 = Minggu).
 */
export function getDailyChallenge(date: Date = new Date()): Tantangan {
  // getDay(): 0 = Minggu, 1 = Senin, ..., 6 = Sabtu
  // Konversi ke format Senin = 0, Selasa = 1, ..., Minggu = 6
  const dayIndex = (date.getDay() + 6) % 7;
  return daftarTantangan[dayIndex % daftarTantangan.length];
}

/**
 * Format tanggal lokal perangkat ke format YYYY-MM-DD.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Hitung selisih hari kalender antara dua tanggal string (YYYY-MM-DD).
 * Positif jika dateStr2 lebih baru dari dateStr1.
 */
export function getDayDifference(dateStr1: string, dateStr2: string): number {
  const [y1, m1, d1] = dateStr1.split("-").map(Number);
  const [y2, m2, d2] = dateStr2.split("-").map(Number);
  const utc1 = Date.UTC(y1, m1 - 1, d1);
  const utc2 = Date.UTC(y2, m2 - 1, d2);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((utc2 - utc1) / msPerDay);
}

/**
 * Format tanggal ke bahasa Indonesia yang ramah (contoh: "Senin, 16 November 2026").
 */
export function formatTanggalIndonesia(date: Date = new Date()): string {
  const namaHari = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
  ][date.getDay()];

  const namaBulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ][date.getMonth()];

  return `${namaHari}, ${date.getDate()} ${namaBulan} ${date.getFullYear()}`;
}
