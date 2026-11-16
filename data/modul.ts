export interface KartuMateri {
  judul: string;
  isi: string;
}

export interface SoalKuis {
  pertanyaan: string;
  pilihan: string[];
  jawabanBenar: number; // Indeks jawaban yang benar (0, 1, 2, atau 3)
  penjelasan: string;
}

export interface Modul {
  slug: string;
  nomor: number;
  judul: string;
  ringkasan: string;
  tingkat: "Dasar";
  waktuBaca: string;
  status: "tersedia" | "segera-hadir";
  kartuMateri: KartuMateri[];
  ingatIni: string;
  soalKuis: SoalKuis[];
}

export const daftarModul: Modul[] = [
  {
    slug: "uang-kebutuhan-dan-keinginan",
    nomor: 1,
    judul: "Uang, Kebutuhan, dan Keinginan",
    ringkasan:
      "Pahami perbedaan mendasar antara kebutuhan yang wajib dipenuhi dan keinginan yang bisa ditunda agar uangmu tidak cepat habis.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Apa Sebenarnya Fungsi Uang?",
        isi: "Uang pada dasarnya adalah alat tukar yang memudahkan hidup kita, bukan tujuan akhir hidup. Uang membantumu mendapatkan tempat tinggal yang aman, makanan bergizi, dan akses belajar. Menguasai cara mengelola uang berarti kamu memegang kendali atas pilihan hidupmu sendiri.",
      },
      {
        judul: "2. Memahami Apa Itu Kebutuhan",
        isi: "Kebutuhan adalah hal-hal yang wajib kamu penuhi agar bisa bertahan hidup, sehat, dan beraktivitas dengan baik. Contohnya makanan sehari-hari, biaya sewa tempat tinggal atau kos, transportasi harian, dan obat saat sakit. Jika kebutuhan ini diabaikan, kehidupan sehari-harimu akan langsung terganggu.",
      },
      {
        judul: "3. Mengenali Apa Itu Keinginan",
        isi: "Keinginan adalah hal-hal yang membuat hidup terasa lebih seru dan nyaman, tetapi sebenarnya tidak berbahaya jika ditunda. Contohnya jajan minuman manis tiap sore, membeli baju baru saat lemari masih penuh, atau ganti barang karena tren. Memenuhi keinginan itu boleh, asalkan semua kebutuhan pokokmu sudah aman.",
      },
      {
        judul: "4. Waspadai Keinginan yang Menyamar",
        isi: "Sering kali keinginan menyamar seolah-olah menjadi kebutuhan. Misalnya: kamu memang 'butuh' makan siang, tetapi 'ingin' makan di restoran mahal. Kamu memang 'butuh' sepatu kerja, tetapi 'ingin' sepatu bermerek luar negeri edisi khusus. Belajarlah jujur membedakan fungsi dasar dari sekadar gengsi.",
      },
      {
        judul: "5. Cara Praktis Memilah Sebelum Membeli",
        isi: "Sebelum mengeluarkan uang untuk hal yang tidak direncanakan, beri jeda waktu sebentar. Tanyakan pada dirimu: Apakah aku benar-benar membutuhkannya hari ini? Apa akibatnya jika aku menundanya seminggu lagi? Kebiasaan berhenti sejenak ini ampuh menyelamatkan dompetmu dari rasa menyesal setelah belanja.",
      },
    ],
    ingatIni:
      "Kebutuhan adalah hal pokok agar hidupmu berjalan aman, sedangkan keinginan adalah pemanis yang bisa ditunda. Dahulukan kebutuhanmu, lalu nikmati keinginan dengan sadar dan terkontrol.",
    soalKuis: [
      {
        pertanyaan: "Manakah di bawah ini yang paling tepat dikategorikan sebagai Kebutuhan pokok harian?",
        pilihan: [
          "Langganan tiga aplikasi hiburan video sekaligus",
          "Membeli makanan bergizi untuk makan siang",
          "Membeli sepatu keluaran terbaru karena teman memilikinya",
          "Nongkrong di kafe setiap pulang kerja atau kuliah",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Makanan bergizi adalah kebutuhan pokok agar tubuhmu tetap berenergi dan sehat. Hiburan dan nongkrong adalah keinginan yang porsinya bisa diatur.",
      },
      {
        pertanyaan:
          "Kamu butuh jaket karena musim hujan, tapi tergoda membeli jaket bermerek mahal yang menghabiskan seluruh tabunganmu. Situasi ini contoh dari:",
        pilihan: [
          "Kebutuhan mendesak yang wajib dibeli",
          "Keinginan yang sedang menyamar sebagai kebutuhan",
          "Langkah investasi masa depan yang aman",
          "Pengeluaran darurat yang tidak bisa ditolak",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Fungsi dasarnya adalah kehangatan tubuh (kebutuhan), namun memilih barang mewah yang mengorbankan seluruh tabungan adalah keinginan yang menumpang di atas kebutuhan.",
      },
      {
        pertanyaan:
          "Apa langkah bijak yang sebaiknya kamu lakukan saat tiba-tiba ingin membeli barang yang tidak kamu rencanakan?",
        pilihan: [
          "Langsung bayar sebelum diskonnya selesai",
          "Pakai uang sewa kos bulan depan dulu",
          "Beri jeda waktu dan tanyakan apakah hidupmu terganggu jika pembelian ditunda",
          "Pinjam uang teman agar tabungan pribadi tidak berkurang",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Memberi jeda waktu beberapa jam atau beberapa hari membantu pikiranmu tenang sehingga bisa membedakan mana kebutuhan sungguhan dan mana sekadar lapar mata.",
      },
    ],
  },
  {
    slug: "mengatur-uang-saku-tanpa-drama",
    nomor: 2,
    judul: "Mengatur Uang Saku Tanpa Drama",
    ringkasan:
      "Trik simpel membagi uang kiriman bulanan agar tidak habis di minggu pertama kuliah.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
  {
    slug: "gaji-pertama-dibagi-ke-mana",
    nomor: 3,
    judul: "Gaji Pertama: Dibagi ke Mana?",
    ringkasan:
      "Panduan membagi gaji perdana antara kebutuhan hidup, apresiasi diri, dan tabungan masa depan.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
  {
    slug: "dana-darurat-kenapa-dan-berapa",
    nomor: 4,
    judul: "Dana Darurat: Kenapa dan Berapa?",
    ringkasan:
      "Memahami pentingnya jaring pengaman finansial saat hal tak terduga terjadi dalam hidupmu.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
  {
    slug: "menabung-kecil-tapi-konsisten",
    nomor: 5,
    judul: "Menabung Kecil tapi Konsisten",
    ringkasan:
      "Cara membangun kebiasaan menabung rutin dari nominal kecil tanpa rasa terbebani.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
  {
    slug: "kenali-pinjol-ilegal",
    nomor: 6,
    judul: "Kenali Pinjol Ilegal",
    ringkasan:
      "Ciri-ciri jebakan pinjaman online ilegal dan cara aman menjaga data pribadimu.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
  {
    slug: "kenali-investasi-bodong",
    nomor: 7,
    judul: "Kenali Investasi Bodong",
    ringkasan:
      "Kenali modus janji keuntungan pasti dan cara memeriksa keabsahan tawaran investasi.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
  {
    slug: "paham-bunga-cicilan-dan-paylater",
    nomor: 8,
    judul: "Paham Bunga, Cicilan, dan Paylater",
    ringkasan:
      "Cara cerdas menggunakan fitur paylater agar tidak menjadi beban utang yang menumpuk.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
  {
    slug: "investasi-dasar-untuk-pemula",
    nomor: 9,
    judul: "Investasi Dasar untuk Pemula",
    ringkasan:
      "Mengenal konsep dasar investasi, risiko, dan pentingnya tujuan keuangan sebelum mulai menanam modal.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
  {
    slug: "pembukuan-sederhana-untuk-usaha-kecil",
    nomor: 10,
    judul: "Pembukuan Sederhana untuk Usaha Kecil",
    ringkasan:
      "Langkah memisahkan kas pribadi dan kas usaha serta mencatat pemasukan dagang dengan rapi.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "segera-hadir",
    kartuMateri: [],
    ingatIni: "",
    soalKuis: [],
  },
];
