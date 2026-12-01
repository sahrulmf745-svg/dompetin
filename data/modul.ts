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
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Masalah Klasik: Kaya di Awal, Kering di Akhir",
        isi: "Banyak mahasiswa merasa lega saat uang kiriman bulanan baru masuk, lalu belanja dan jajan tanpa rem di minggu pertama. Akibatnya, masuk minggu ketiga dompet mulai menipis dan harus bertahan dengan makan seadanya. Masalah ini biasanya bukan karena uang sakunya kurang, melainkan karena belum dibagi sejak hari pertama.",
      },
      {
        judul: "2. Kunci Utama: Ubah Bulanan Jadi Jatah Mingguan",
        isi: "Agar lebih mudah dikontrol, jangan melihat uang saku sebagai satu jumlah besar untuk sebulan penuh. Setelah membayar kebutuhan tetap seperti sewa kos dan kuota internet, bagi sisa uangmu menjadi empat bagian untuk empat minggu. Dengan cara ini, kamu langsung tahu batas maksimal jajan dan makanmu setiap minggu.",
      },
      {
        judul: "3. Pisahkan Amplop atau Tempat Penyimpanan",
        isi: "Mencampur semua uang dalam satu tempat membuat kita mudah tergoda memakai jatah minggu depan. Kamu bisa memisahkan uang per minggu ke dalam amplop berbeda, atau memisahkannya ke rekening cadangan yang jarang dibuka. Jika jatah minggu ini habis, kamu jadi sadar untuk menahan diri sampai minggu berikutnya dimulai.",
      },
      {
        judul: "4. Waspadai Pengeluaran Kecil yang Sering Bocor",
        isi: "Uang mahasiswa sering habis bukan karena beli barang mahal, tetapi karena pengeluaran kecil yang dilakukan berulang kali. Contohnya beli kopi kekinian setiap hari, ongkos antar makanan, atau patungan nongkrong mendadak. Coba catat pengeluaran selama seminggu agar kamu tahu ke mana uangmu paling sering mengalir.",
      },
      {
        judul: "5. Trik Hemat Simpel di Lingkungan Kampus",
        isi: "Mengatur uang saku bukan berarti kamu tidak boleh bersenang-senang bersama teman. Kamu bisa membawa botol minum sendiri ke kampus, memasak nasi di kos lalu membeli lauk saja, atau mencari kegiatan gratis di lingkungan kampus. Sisa uang mingguan yang tidak terpakai bisa langsung kamu simpan sebagai tabungan kecil.",
      },
    ],
    ingatIni:
      "Mengatur uang saku tidak butuh rumus rumit. Amankan biaya wajib di awal, bagi sisanya menjadi jatah mingguan, dan pisahkan tempat penyimpanannya agar akhir bulanmu tetap tenang.",
    soalKuis: [
      {
        pertanyaan:
          "Langkah pertama yang paling tepat dilakukan begitu uang kiriman bulananmu baru saja masuk adalah...",
        pilihan: [
          "Langsung mentraktir teman-teman sebagai perayaan awal bulan",
          "Membayar atau menyisihkan biaya wajib seperti kos dan membagi sisanya jadi jatah mingguan",
          "Membeli barang yang sudah lama diincar sebelum uangnya terpakai untuk makan",
          "Menyimpan seluruh uang tanpa dipakai sama sekali sampai minggu ketiga",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Menyisihkan kebutuhan wajib lebih dulu membuat tempat tinggal dan kebutuhan kuliahmu aman. Membagi sisanya menjadi jatah mingguan membantumu mengatur ritme belanja sampai akhir bulan.",
      },
      {
        pertanyaan:
          "Mengapa memisahkan jatah uang mingguan ke amplop atau tempat berbeda sangat membantu mahasiswa?",
        pilihan: [
          "Supaya jumlah uangnya terlihat bertambah banyak dengan sendirinya",
          "Agar kamu tidak perlu lagi mencatat atau memikirkan harga makanan",
          "Supaya batas belanja tiap minggu terlihat jelas dan jatah minggu depan tidak ikut terpakai",
          "Karena teman kos tidak akan tahu berapa banyak uang yang kamu simpan",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Memisahkan jatah mingguan memberi batas yang nyata. Saat jatah minggu berjalan menipis, kamu langsung mendapat sinyal untuk mengerem pengeluaran tanpa mengganggu jatah minggu berikutnya.",
      },
      {
        pertanyaan:
          "Di minggu kedua kuliah, jatah uang mingguanmu sudah hampir habis karena terlalu sering pesan antar makanan. Apa langkah terbaik selanjutnya?",
        pilihan: [
          "Mengambil jatah uang minggu keempat agar tetap bisa pesan antar tiap hari",
          "Menahan jajan, mencari pilihan makan yang lebih hemat seperti masak sederhana, dan mengevaluasi kebiasaan bocornya",
          "Berutang ke teman kos dengan janji bayar bulan depan",
          "Berhenti makan siang sepenuhnya sampai kiriman bulan berikutnya datang",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Menyesuaikan pilihan makan sementara dan mengevaluasi kebiasaan boros membantu jatah minggu depan tetap utuh tanpa harus berutang atau mengorbankan kesehatan.",
      },
    ],
  },
  {
    slug: "gaji-pertama-dibagi-ke-mana",
    nomor: 3,
    judul: "Gaji Pertama: Dibagi ke Mana?",
    ringkasan:
      "Panduan membagi gaji perdana antara kebutuhan hidup, apresiasi diri, dan tabungan masa depan.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Senang Boleh, Lupa Diri Jangan",
        isi: "Menerima gaji pertama adalah momen yang membanggakan karena itu hasil kerja kerasmu sendiri. Namun, banyak pekerja pemula terjebak euforia hingga gajinya langsung habis dalam beberapa hari untuk belanja dan traktiran. Merayakan hasil kerja itu wajar, asalkan kamu tetap menyisakan uang untuk bertahan sampai gajian berikutnya.",
      },
      {
        judul: "2. Amankan Pos Kebutuhan Hidup Terlebih Dahulu",
        isi: "Begitu gaji masuk, langkah pertama adalah memetakan pengeluaran wajib selama satu bulan ke depan. Contohnya biaya kos atau kontribusi ke keluarga, makan sehari-hari, ongkos transportasi ke kantor, dan tagihan listrik atau internet. Pastikan seluruh kebutuhan rutin ini sudah aman sebelum kamu memikirkan belanja hal lain.",
      },
      {
        judul: "3. Sisihkan Tabungan di Awal, Bukan dari Sisa",
        isi: "Kesalahan yang paling sering terjadi adalah menabung dari uang sisa di akhir bulan, padahal biasanya uang tidak pernah bersisa. Biasakan menyisihkan sebagian gaji untuk tabungan atau dana cadangan tepat di hari gajian. Jumlahnya tidak harus langsung besar; yang penting rutin terbentuk sejak gaji pertama.",
      },
      {
        judul: "4. Beri Ruang untuk Apresiasi Diri yang Terukur",
        isi: "Bekerja penuh waktu itu melelahkan, jadi kamu tetap butuh anggaran untuk hiburan dan hadiah bagi diri sendiri. Misalnya membeli makanan favorit bersama orang terdekat atau membeli barang yang memang kamu sukai. Tetapkan batas anggarannya sejak awal agar kamu bisa menikmatinya tanpa rasa bersalah atau merusak pos kebutuhan.",
      },
      {
        judul: "5. Hindari Gaya Hidup Naik Terlalu Cepat",
        isi: "Saat sudah punya penghasilan sendiri, godaan untuk langsung menyamakan gaya hidup dengan rekan kerja yang lebih senior sering muncul. Misalnya ikut nongkrong mahal setiap pekan atau mengambil cicilan barang yang belum perlu. Jalani hidup sesuai kemampuanmu sekarang agar kamu punya ruang napas keuangan yang lebih lega.",
      },
    ],
    ingatIni:
      "Saat menerima gaji pertama, atur urutannya dengan jelas: penuhi kebutuhan wajib, sisihkan tabungan di awal bulan, lalu nikmati jatah apresiasi diri sesuai batas yang sudah kamu tentukan.",
    soalKuis: [
      {
        pertanyaan:
          "Kapan waktu yang paling disarankan untuk menyisihkan uang tabungan bagi pekerja pemula?",
        pilihan: [
          "Di akhir bulan jika masih ada uang sisa di dompet",
          "Tepat di awal saat gaji baru saja diterima",
          "Saat mendapat bonus tahunan saja",
          "Setelah semua keinginan bulan itu terpenuhi",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Menunggu uang sisa di akhir bulan sering membuatmu gagal menabung karena pengeluaran selalu ada. Menyisihkan tabungan di awal saat gajian memastikan target tabunganmu langsung aman.",
      },
      {
        pertanyaan:
          "Kamu baru saja menerima gaji pertama dan ingin membelikan hadiah kecil untuk orang tua serta dirimu sendiri. Bagaimana cara terbaik melakukannya?",
        pilihan: [
          "Memakai seluruh gaji pertama untuk hadiah karena bulan depan akan gajian lagi",
          "Mengambil cicilan barang mewah agar hadiahnya terlihat paling mahal",
          "Menghitung kebutuhan hidup sebulan dan tabungan lebih dulu, lalu menentukan batas anggaran hadiah dari porsi sisanya",
          "Meminjam uang tambahan supaya gaji pertama tetap utuh",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Apresiasi diri dan berbagi dengan keluarga tetap bisa dilakukan dengan nyaman asalkan kebutuhan pokok selama sebulan ke depan dan tabungan awal sudah dipastikan aman.",
      },
      {
        pertanyaan:
          "Mengapa pekerja pemula sebaiknya tidak langsung meniru gaya hidup rekan kerja yang gajinya lebih besar?",
        pilihan: [
          "Karena hal itu bisa menguras gaji untuk gengsi dan membuatmu kesulitan menabung atau memenuhi kebutuhan rutin",
          "Karena pekerja baru dilarang ikut makan siang bersama rekan kerja",
          "Karena gaji pekerja pemula selalu harus disimpan seluruhnya tanpa dipakai hiburan",
          "Karena menabung hanya bisa dilakukan jika penghasilan sudah sangat tinggi",
        ],
        jawabanBenar: 0,
        penjelasan:
          "Setiap orang punya penghasilan dan tanggungan yang berbeda. Menyesuaikan pengeluaran dengan kemampuan diri sendiri menjaga kondisi keuanganmu tetap sehat dan bebas stres.",
      },
    ],
  },
  {
    slug: "dana-darurat-kenapa-dan-berapa",
    nomor: 4,
    judul: "Dana Darurat: Kenapa dan Berapa?",
    ringkasan:
      "Memahami pentingnya jaring pengaman finansial saat hal tak terduga terjadi dalam hidupmu.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Apa Itu Dana Darurat?",
        isi: "Dana darurat adalah uang simpanan khusus yang disiapkan untuk menghadapi kejadian mendadak di luar rencana. Contohnya saat tiba-tiba sakit, kendaraan rusak di jalan, atau kehilangan sumber penghasilan secara mendadak. Dengan dana darurat, kamu tidak perlu panik mencari utang saat musibah datang.",
      },
      {
        judul: "2. Bedakan Darurat dengan Sekadar Ingin",
        isi: "Dana darurat hanya boleh dipakai untuk hal mendesak yang jika tidak segera ditangani akan mengganggu keselamatan atau aktivitas pokokmu. Promo belanja besar-besaran, tiket konser mendadak, atau ingin ganti ponsel baru yang masih berfungsi jelas bukan kondisi darurat. Menjaga aturan ini membuat jaring pengamanmu tetap utuh saat benar-benar dibutuhkan.",
      },
      {
        judul: "3. Berapa Jumlah yang Perlu Disiapkan?",
        isi: "Besarnya dana darurat dihitung dari total pengeluaran wajib bulananmu, bukan dari gaya hidup mewahmu. Sebagai patokan umum, orang yang masih sendiri dan belum punya tanggungan bisa menargetkan sekitar 3 sampai 6 kali pengeluaran bulanan. Jika kamu sudah berkeluarga atau menanggung anggota keluarga lain, targetnya perlu lebih besar agar lebih aman.",
      },
      {
        judul: "4. Mulai dari Target Kecil Dulu agar Tidak Berat",
        isi: "Membayangkan mengumpulkan uang beberapa kali pengeluaran bulanan memang bisa terasa menakutkan di awal. Tidak apa-apa jika kamu belum bisa langsung mencapainya; mulailah dengan target awal mengumpulkan 1 kali pengeluaran bulanan terlebih dahulu. Menyisihkan nominal kecil secara rutin jauh lebih efektif daripada menunggu punya banyak uang sekaligus.",
      },
      {
        judul: "5. Di Mana Sebaiknya Dana Darurat Disimpan?",
        isi: "Karena keadaan darurat bisa datang kapan saja, dana ini harus mudah diambil saat dibutuhkan tanpa harus menunggu lama. Simpanlah di tempat yang aman dan terpisah dari rekening belanja harian agar tidak sengaja terpakai. Hindari menaruh dana darurat di tempat yang nilainya mudah turun drastis atau sulit dicairkan cepat.",
      },
    ],
    ingatIni:
      "Dana darurat adalah jaring pengaman hidupmu agar masalah mendadak tidak berubah menjadi utang. Mulai kumpulkan sedikit demi sedikit dari sekarang dan simpan terpisah dari uang belanja harian.",
    soalKuis: [
      {
        pertanyaan:
          "Manakah di bawah ini yang merupakan penggunaan dana darurat yang tepat?",
        pilihan: [
          "Membeli sepatu olahraga edisi terbatas karena sedang diskon besar",
          "Membayar biaya perbaikan kendaraan yang tiba-tiba mogok padahal dipakai kerja setiap hari",
          "Membayar liburan akhir pekan bersama teman karena bosan di rumah",
          "Mengganti ponsel yang masih lancar dipakai hanya agar kameranya lebih bagus",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Kendaraan yang mogok mendadak dan dipakai untuk bekerja adalah kejadian tidak terduga yang langsung mengganggu aktivitas pokokmu, sehingga tepat ditangani dengan dana darurat.",
      },
      {
        pertanyaan:
          "Mengapa dana darurat sebaiknya disimpan terpisah dari rekening atau dompet belanja harian?",
        pilihan: [
          "Agar tidak ikut terpakai tanpa sengaja untuk jajan atau belanja rutin",
          "Supaya jumlah uangnya langsung berlipat ganda dalam seminggu",
          "Karena uang belanja harian tidak boleh disimpan lebih dari sehari",
          "Agar tidak perlu menghitung pengeluaran bulanan sama sekali",
        ],
        jawabanBenar: 0,
        penjelasan:
          "Jika digabung dengan uang harian, batas antara uang jajan dan dana darurat menjadi kabur sehingga simpanan darurat rawan habis terpakai hal kecil.",
      },
      {
        pertanyaan:
          "Jika penghasilanmu masih pas-pasan dan target beberapa kali pengeluaran bulanan terasa terlalu berat, apa sikap yang paling bijak?",
        pilihan: [
          "Menunda menabung dana darurat sampai penghasilan naik berkali-kali lipat",
          "Meminjam uang dulu supaya langsung punya dana darurat dalam jumlah besar",
          "Memulai dari target kecil yang masuk akal, misalnya mengumpulkan 1 kali pengeluaran bulanan dulu secara bertahap",
          "Menganggap dana darurat hanya diperlukan oleh orang yang sudah menikah",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Dana darurat dibangun secara bertahap. Memulai dari nominal kecil dan mengejar target awal 1 kali pengeluaran bulanan membuatmu tetap punya perlindungan dasar tanpa merasa terbebani.",
      },
    ],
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
