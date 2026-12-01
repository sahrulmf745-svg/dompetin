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
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Masalahnya Bukan Jumlahnya, Tapi Kebiasaannya",
        isi: "Banyak orang menunda menabung karena merasa uangnya belum cukup banyak. Padahal, menunggu sampai penghasilan besar sering membuat kita tidak pernah mulai sama sekali. Menabung dari jumlah kecil justru melatih otot kebiasaan agar kelak saat penghasilan bertambah, kamu sudah terbiasa menyisihkannya.",
      },
      {
        judul: "2. Mulai dari Nominal yang Tidak Terasa Berat",
        isi: "Pilih angka menabung yang terasa ringan untuk kondisi keuanganmu saat ini, misalnya setara harga segelas es teh atau ongkos jajan harianmu. Tujuannya bukan langsung terkumpul banyak dalam seminggu, melainkan agar kamu sanggup melakukannya terus-menerus tanpa merasa tersiksa. Nominal kecil yang rutin jauh lebih berguna daripada niat besar yang berhenti di tengah jalan.",
      },
      {
        judul: "3. Jadikan Rutinitas dengan Jadwal Jelas",
        isi: "Agar tidak mudah lupa atau terlewat, tentukan waktu tetap kapan kamu harus menabung. Kamu bisa melakukannya setiap hari Senin pagi, setiap akhir pekan, atau langsung setiap kali menerima uang masuk. Mengaitkan kebiasaan menabung dengan jadwal rutin membuatmu tidak perlu berpikir ulang setiap kali ingin menyisihkan uang.",
      },
      {
        judul: "4. Buat Tempat Simpanan Tidak Mudah Digoda",
        isi: "Tabungan sering bocor bukan karena tidak ada uangnya, melainkan karena terlalu gampang diambil lagi untuk jajan. Simpanlah uang tabungan di wadah atau rekening terpisah yang tidak terhubung dengan belanja harianmu. Semakin sedikit aksesmu melihat saldo tabungan itu setiap hari, semakin aman uangmu terkumpul.",
      },
      {
        judul: "5. Beri Tujuan yang Jelas dan Rayakan Progres Kecil",
        isi: "Menabung tanpa tujuan sering terasa membosankan sehingga mudah berhenti di tengah jalan. Beri nama jelas untuk tabunganmu, misalnya untuk biaya servis kendaraan, beli buku, atau dana cadangan keluarga. Sesekali lihat catatan progresmu agar kamu tetap bersemangat menjaga konsistensi.",
      },
    ],
    ingatIni:
      "Nominal kecil bukan penghalang untuk mulai menabung. Kuncinya ada pada jadwal yang rutin, tempat penyimpanan yang terpisah, dan tujuan jelas yang membuatmu konsisten.",
    soalKuis: [
      {
        pertanyaan:
          "Mengapa memulai menabung dari nominal kecil tetap penting meskipun hasilnya terlihat lambat?",
        pilihan: [
          "Karena tabungan kecil otomatis berubah menjadi jumlah besar tanpa perlu ditambah lagi",
          "Karena kebiasaan menabung lebih mudah terbentuk saat dilakukan ringan dan rutin tanpa rasa terbebani",
          "Karena uang pecahan kecil tidak laku dipakai untuk belanja kebutuhan sehari-hari",
          "Karena menabung dalam jumlah besar tidak diperbolehkan sebelum punya usaha sendiri",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Kebiasaan jauh lebih penting daripada nominal di awal. Jika jumlahnya ringan, kamu tidak terbebani dan lebih mudah menjaga konsistensi dalam jangka panjang.",
      },
      {
        pertanyaan:
          "Apa cara paling praktis agar kamu tidak lupa menyisihkan uang tabungan setiap pekan?",
        pilihan: [
          "Menunggu sampai semua keinginan belanja bulan itu terpenuhi dulu",
          "Menetapkan jadwal rutin, misalnya setiap kali uang masuk atau di hari tertentu tiap minggu",
          "Menghitung sisa uang receh di saku hanya saat akhir tahun",
          "Menitipkan seluruh uang harian ke teman supaya tidak bisa dipakai makan",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Jadwal yang jelas—seperti tiap hari gajian atau tiap akhir pekan—membuat kegiatan menabung menjadi rutinitas otomatis tanpa menunggu sisa belanja.",
      },
      {
        pertanyaan:
          "Kamu sering mengambil kembali uang tabunganmu untuk membeli camilan atau belanja impulsif. Solusi sederhana untuk masalah ini adalah...",
        pilihan: [
          "Berhenti menabung sama sekali sampai kebiasaan jajan hilang sendiri",
          "Memindahkan tabungan ke rekening atau wadah terpisah yang tidak dipakai untuk belanja harian",
          "Mencampurkan uang tabungan ke dompet utama supaya lebih mudah diawasi",
          "Memakai seluruh tabungan untuk membeli barang mahal agar tidak bisa dipakai jajan",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Memisahkan tabungan dari uang belanja harian menciptakan jarak yang sehat sehingga kamu tidak mudah tergoda mengambilnya untuk keperluan mendadak yang tidak penting.",
      },
    ],
  },
  {
    slug: "kenali-pinjol-ilegal",
    nomor: 6,
    judul: "Kenali Pinjol Ilegal",
    ringkasan:
      "Ciri-ciri jebakan pinjaman online ilegal dan cara aman menjaga data pribadimu.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Apa Bedanya Pinjaman Resmi dan Ilegal?",
        isi: "Saat kepepet butuh dana cepat, tawaran pinjaman online sering terlihat seperti jalan keluar paling mudah. Padahal, pinjaman online ilegal beroperasi tanpa izin resmi dan tidak diawasi oleh pihak berwenang. Karena tidak diawasi, cara mereka menetapkan biaya dan menagih sering kali merugikan peminjam.",
      },
      {
        judul: "2. Waspadai Penawaran Lewat Pesan Pribadi",
        isi: "Pinjaman ilegal sering menyebar tawaran secara acak lewat pesan singkat atau aplikasi percakapan dengan janji cair sangat cepat tanpa syarat jelas. Layanan keuangan yang resmi dan diawasi tidak boleh menawarkan pinjaman lewat pesan pribadi tanpa persetujuanmu. Jika kamu menerima pesan berisi tautan pinjaman yang mencurigakan, sebaiknya langsung abaikan dan hapus.",
      },
      {
        judul: "3. Ciri Jebakan: Meminta Akses Data Pribadi Berlebihan",
        isi: "Aplikasi pinjaman ilegal biasanya meminta izin mengakses seluruh daftar kontak, galeri foto, hingga riwayat panggilan di ponselmu. Akses ini sering disalahgunakan untuk mengintimidasi atau menyebarkan data pribadimu jika terjadi keterlambatan bayar. Pinjaman resmi hanya boleh meminta izin akses yang wajar sesuai kebutuhan verifikasi dasar.",
      },
      {
        judul: "4. Biaya Tidak Jelas dan Penagihan Kasar",
        isi: "Pada pinjaman ilegal, potongan awal dan biaya tambahan sering kali tidak dijelaskan secara terbuka sebelum kamu setuju. Saat jatuh tempo, cara penagihannya kerap disertai ancaman, kata-kata kasar, atau menghubungi orang-orang di sekitarmu. Jika dari awal rincian biaya disembunyikan dan syaratnya terkesan terlalu mudah, itu tanda bahaya.",
      },
      {
        judul: "5. Cek Legalitas Lewat Kanal Resmi OJK Sebelum Pinjam",
        isi: "Sebelum mengunduh aplikasi atau mengajukan pinjaman apa pun, biasakan memeriksa status izinnya terlebih dahulu lewat kanal resmi OJK. Pastikan nama layanan tersebut benar-benar terdaftar dan diawasi, bukan sekadar meniru nama layanan lain yang terkenal. Jika tidak yakin atau tidak punya kemampuan membayar kembali tepat waktu, lebih baik tunda dan cari solusi lain tanpa utang.",
      },
    ],
    ingatIni:
      "Jangan tergiur janji pinjaman cair cepat lewat pesan pribadi, dan jangan pernah memberi izin akses kontak serta galeri ke aplikasi yang tidak jelas. Selalu cek status izin layanan pinjaman lewat kanal resmi OJK sebelum menggunakannya.",
    soalKuis: [
      {
        pertanyaan:
          "Kamu tiba-tiba menerima pesan singkat dari nomor tidak dikenal yang menawarkan pinjaman cepat cair tanpa syarat rumit lengkap dengan tautan unduhan. Apa tindakan paling aman?",
        pilihan: [
          "Langsung mengklik tautan tersebut untuk mencoba peruntungan",
          "Mengabaikan dan menghapus pesan tersebut karena layanan resmi tidak menawarkan pinjaman lewat pesan pribadi secara acak",
          "Mengirimkan foto kartu identitas terlebih dahulu untuk menanyakan syaratnya",
          "Meneruskan pesan tersebut ke grup keluarga agar semua orang tahu",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Penawaran pinjaman lewat pesan pribadi secara acak dan tautan tidak dikenal adalah ciri umum pinjaman ilegal. Mengabaikan dan tidak mengklik tautannya menjaga ponsel dan datamu tetap aman.",
      },
      {
        pertanyaan:
          "Mengapa permintaan izin akses ke seluruh kontak dan galeri foto di ponsel oleh sebuah aplikasi pinjaman perlu diwaspadai?",
        pilihan: [
          "Karena aplikasi butuh foto liburanmu untuk mempercepat pencairan dana",
          "Karena data kontak dan foto berisiko disalahgunakan untuk mengancam atau mempermalukanmu saat penagihan",
          "Karena hal itu otomatis membuat cicilan bulananmu menjadi gratis",
          "Karena daftar kontak diperlukan untuk memilihkan pekerjaan sampingan bagimu",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Pinjaman ilegal kerap menyalahgunakan daftar kontak dan galeri foto untuk melakukan intimidasi saat menagih. Layanan resmi hanya memerlukan akses data yang wajar untuk verifikasi.",
      },
      {
        pertanyaan:
          "Langkah paling tepat sebelum memutuskan menggunakan layanan pinjaman online adalah...",
        pilihan: [
          "Memilih aplikasi berdasarkan warna ikonnya yang paling menarik",
          "Langsung meminjam dalam jumlah besar agar prosesnya sekali jalan",
          "Memeriksa legalitasnya lewat kanal resmi OJK dan memastikan kamu sanggup membayar cicilannya",
          "Memakai data pribadi teman agar datamu sendiri tidak tercatat",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Mengecek status izin lewat kanal resmi OJK memastikan layanan tersebut diawasi dengan benar, sementara mengukur kemampuan bayar mencegahmu terjebak masalah utang.",
      },
    ],
  },
  {
    slug: "kenali-investasi-bodong",
    nomor: 7,
    judul: "Kenali Investasi Bodong",
    ringkasan:
      "Kenali modus janji keuntungan pasti dan cara memeriksa keabsahan tawaran investasi.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Apa Itu Investasi Bodong?",
        isi: "Investasi bodong adalah tawaran menanam modal yang meniru kegiatan investasi asli, tetapi sebenarnya bertujuan menipu atau mengambil uang peserta. Biasanya pengelola tidak punya usaha nyata yang menghasilkan keuntungan, melainkan hanya memutar uang dari pendaftar baru. Begitu pendaftar baru berhenti datang, dana peserta lama pun ikut lenyap.",
      },
      {
        judul: "2. Ciri Utama: Janji Untung Besar, Cepat, dan Pasti",
        isi: "Dalam investasi yang wajar, potensi keuntungan selalu berjalan beriringan dengan risiko, sehingga hasilnya tidak bisa dijamin pasti untung terus. Jika ada tawaran yang menjanjikan untung besar dalam waktu singkat dan mengaku bebas risiko, kamu wajib langsung curiga. Prinsip sederhana yang perlu diingat: jika kedengarannya terlalu indah untuk jadi kenyataan, biasanya itu jebakan.",
      },
      {
        judul: "3. Waspadai Tekanan agar Cepat Transfer dan Ajak Orang Lain",
        isi: "Pelaku penipuan investasi sering menciptakan kesan mendesak, misalnya menyebut kuota tinggal sedikit atau kesempatan hanya berlaku hari ini saja. Selain itu, mereka kerap memberi iming-iming hadiah besar jika kamu berhasil mengajak keluarga atau teman ikut menyetor uang. Tujuannya agar kamu terburu-buru mentransfer uang sebelum sempat berpikir jernih dan mengecek kebenarannya.",
      },
      {
        judul: "4. Periksa Dua Hal: Legal dan Logis",
        isi: "Sebelum menaruh uang di mana pun, terapkan dua saringan sederhana: apakah tawarannya legal dan apakah cara kerjanya logis. Legal berarti pihak pengelola benar-benar memiliki izin resmi, bukan sekadar pamer sertifikat atau foto bersama tokoh terkenal. Logis berarti kamu benar-benar paham dari mana keuntungan berasal dan risikonya masuk akal.",
      },
      {
        judul: "5. Cek Legalitas Lewat Kanal Resmi OJK Sebelum Menyetor",
        isi: "Jangan hanya percaya pada tangkapan layar bukti transfer atau cerita sukses di media sosial karena semua itu sangat mudah direkayasa. Selalu periksa izin dan legalitas pihak yang menawarkan investasi melalui kanal resmi OJK sebelum kamu mengeluarkan uang sepeser pun. Ingat juga bahwa materi ini bersifat edukasi, bukan nasihat keuangan untuk memilih instrumen tertentu.",
      },
    ],
    ingatIni:
      "Investasi asli selalu memiliki risiko dan tidak pernah menjanjikan keuntungan pasti tanpa kerja nyata. Gunakan prinsip cek legal dan logis, serta selalu pastikan izinnya lewat kanal resmi OJK sebelum menyetor uang (catatan: materi ini adalah edukasi, bukan nasihat keuangan).",
    soalKuis: [
      {
        pertanyaan:
          "Seorang kenalan di media sosial menawarkan titip dana dengan janji keuntungan besar setiap minggu dan dijamin tidak pernah rugi. Sikap yang paling bijak adalah...",
        pilihan: [
          "Langsung ikut menyetor uang kecil dulu karena takut kehabisan kuota",
          "Menolak atau sangat waspada karena investasi asli selalu punya risiko dan tidak bisa menjamin untung pasti setiap waktu",
          "Mengajak seluruh teman sekantor supaya sama-sama cepat kaya",
          "Meminjam uang darurat keluarga untuk modal ikut tawaran tersebut",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Janji keuntungan besar, cepat, dan bebas risiko adalah ciri paling umum investasi bodong. Setiap investasi wajar selalu memiliki risiko dan hasil yang tidak bisa dipastikan tetap untung.",
      },
      {
        pertanyaan:
          "Apa yang dimaksud dengan prinsip 'Legal dan Logis' sebelum memutuskan menaruh uang dalam sebuah tawaran investasi?",
        pilihan: [
          "Tawarannya ramai dibicarakan di grup chat dan sudah banyak bukti tangkapan layar transfer",
          "Tawarannya punya izin resmi dari otoritas berwenang serta cara kerja dan risikonya masuk akal untuk dipahami",
          "Pengelolanya memakai setelan rapi dan sering memamerkan barang mewah",
          "Keuntungannya langsung dibagikan setiap hari tanpa perlu usaha apa pun",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Legal berarti terdaftar dan diawasi secara resmi, bukan sekadar pamer foto atau bukti transfer. Logis berarti asal keuntungannya jelas dan risikonya masuk akal.",
      },
      {
        pertanyaan:
          "Jika kamu menemukan tawaran investasi baru dan ingin memastikan keabsahannya sebelum menyetor dana, langkah terbaik yang harus dilakukan adalah...",
        pilihan: [
          "Bertanya langsung kepada admin grup promosi tawaran tersebut",
          "Mencoba mentransfer nominal kecil dulu untuk melihat apakah benar cair",
          "Memeriksa izin dan legalitasnya lewat kanal resmi OJK",
          "Mengandalkan ulasan dari akun media sosial yang belum jelas identitasnya",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Mengecek langsung lewat kanal resmi OJK membantu memastikan apakah pihak penawar benar-benar berizin dan diawasi, sebelum kamu mengambil risiko kehilangan uang.",
      },
    ],
  },
  {
    slug: "paham-bunga-cicilan-dan-paylater",
    nomor: 8,
    judul: "Paham Bunga, Cicilan, dan Paylater",
    ringkasan:
      "Cara cerdas menggunakan fitur paylater agar tidak menjadi beban utang yang menumpuk.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Apa Itu Paylater dan Cicilan?",
        isi: "Paylater dan cicilan pada dasarnya adalah bentuk utang: kamu membawa barang atau memakai jasa sekarang, lalu membayarnya nanti secara penuh atau bertahap. Fitur ini sering terasa ringan karena harga barang dipecah menjadi bayaran kecil setiap bulan. Namun, ingat bahwa setiap kali kamu memakai fitur ini, kamu sedang meminjam penghasilanmu di masa depan.",
      },
      {
        judul: "2. Kenali Biaya Tambahan di Balik Harga Barang",
        isi: "Saat membayar dengan cicilan atau paylater, total uang yang kamu keluarkan biasanya lebih besar daripada harga tunai barangnya. Hal ini terjadi karena adanya bunga serta biaya layanan atau administrasi yang ditambahkan ke tagihanmu. Jika terlambat membayar melewati tanggal jatuh tempo, tagihan masih bisa bertambah lagi dengan denda keterlambatan.",
      },
      {
        judul: "3. Jebakan Cicilan Kecil yang Menumpuk",
        isi: "Satu cicilan bulanan untuk membeli sepatu atau pesan makanan memang terlihat ringan dan tidak mengganggu dompet. Masalahnya muncul ketika kamu mengambil beberapa cicilan kecil sekaligus dari berbagai belanja yang berbeda. Saat tanggal jatuh tempo tiba bersamaan, total tagihan bisa langsung memakan sebagian besar gaji atau uang sakumu.",
      },
      {
        judul: "4. Aturan Aman Sebelum Memakai Paylater",
        isi: "Jika ingin menggunakan paylater atau cicilan, pakai hanya untuk kebutuhan mendesak atau barang produktif, bukan sekadar belanja impulsif saat ada promo. Pastikan juga kamu sudah menghitung apakah total cicilan bulanan masih muat di anggaran tanpa mengganggu makan, kos, dan tabungan. Lebih baik lagi jika kamu sebenarnya sudah punya uangnya dan hanya memakai fitur tersebut untuk mengatur waktu bayar dengan disiplin.",
      },
      {
        judul: "5. Pastikan Layanan Berizin dan Bayar Tepat Waktu",
        isi: "Sebelum mengaktifkan layanan cicilan atau paylater apa pun, pastikan penyedianya terdaftar dan diawasi melalui kanal resmi OJK agar hakmu sebagai pengguna terlindungi. Catat setiap tanggal jatuh tempo di pengingat ponselmu supaya kamu tidak pernah telat bayar dan terkena denda tambahan. Jika masih ragu sanggup melunasinya bulan depan, menabung dulu lalu membeli tunai tetap menjadi pilihan paling tenang.",
      },
    ],
    ingatIni:
      "Paylater bukan uang gratis, melainkan utang yang membawa bunga dan biaya tambahan. Hitung total tagihan sebelum membeli, bayar tepat waktu, dan pastikan layanan yang dipakai berizin lewat kanal resmi OJK.",
    soalKuis: [
      {
        pertanyaan:
          "Mengapa total uang yang dibayar saat membeli barang dengan cicilan atau paylater sering kali lebih mahal dibanding beli tunai?",
        pilihan: [
          "Karena harga barang otomatis naik saat dikirim ke rumah",
          "Karena ada tambahan bunga, biaya layanan, serta potensi denda jika telat membayar",
          "Karena penjual selalu memberi barang yang ukurannya lebih besar",
          "Karena pembayaran tunai tidak menggunakan uang asli",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Selain harga pokok barang, layanan cicilan dan paylater umumnya mengenakan bunga dan biaya layanan, serta denda bila pembayaran melewati tanggal jatuh tempo.",
      },
      {
        pertanyaan:
          "Kamu melihat banyak promo menarik dan tergoda membeli baju, makan siang, serta aksesori memakai paylater sekaligus karena cicilannya terlihat kecil. Risiko utama dari kebiasaan ini adalah...",
        pilihan: [
          "Tagihan dari banyak transaksi kecil menumpuk menjadi beban besar saat jatuh tempo bersamaan",
          "Uang tunaimu di dompet akan bertambah secara otomatis",
          "Semua barang tersebut menjadi gratis di bulan berikutnya",
          "Batas pengeluaran bulananmu menjadi tidak perlu dihitung lagi",
        ],
        jawabanBenar: 0,
        penjelasan:
          "Beberapa cicilan kecil yang diambil bersamaan akan terakumulasi menjadi tagihan bulanan yang berat dan bisa mengganggu pos kebutuhan pokok.",
      },
      {
        pertanyaan:
          "Kapan penggunaan fitur cicilan atau paylater masih tergolong bijak dan terkendali?",
        pilihan: [
          "Saat kamu tidak punya uang sama sekali dan belum tahu cara membayarnya bulan depan",
          "Hanya karena takut ketinggalan diskon barang keinginan yang tidak penting",
          "Untuk kebutuhan yang jelas, layanannya berizin resmi lewat kanal OJK, dan cicilannya muat di anggaran tanpa mengganggu kebutuhan pokok",
          "Ketika kamu ingin menyembunyikan pengeluaran dari catatan keuanganmu",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Cicilan hanya aman jika layanannya jelas berizin dan kamu sudah memastikan tagihannya sanggup dibayar tepat waktu tanpa mengorbankan kebutuhan rutin.",
      },
    ],
  },
  {
    slug: "investasi-dasar-untuk-pemula",
    nomor: 9,
    judul: "Investasi Dasar untuk Pemula",
    ringkasan:
      "Mengenal konsep dasar investasi, risiko, dan pentingnya tujuan keuangan sebelum mulai menanam modal.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Apa Bedanya Menabung dan Berinvestasi?",
        isi: "Menabung berarti menyimpan uang agar aman dan mudah dipakai dalam waktu dekat, seperti untuk belanja bulanan atau dana darurat. Berinvestasi berarti menaruh uang pada suatu aset atau kegiatan dengan harapan nilainya berkembang dalam jangka waktu lebih panjang. Perbedaan utamanya ada pada tujuan waktu dan potensi naik-turunnya nilai uangmu.",
      },
      {
        judul: "2. Pahami Hubungan Risiko dan Potensi Hasil",
        isi: "Setiap pilihan investasi selalu memiliki risiko, termasuk kemungkinan nilainya turun sementara waktu atau tidak sesuai harapan. Umumnya, pilihan yang berpotensi memberi hasil lebih tinggi juga membawa risiko naik-turun yang lebih besar. Karena itu, tidak ada investasi yang bisa menjanjikan keuntungan pasti tanpa risiko.",
      },
      {
        judul: "3. Tentukan Tujuan dan Pakai Uang Dingin",
        isi: "Sebelum mulai berinvestasi, tentukan dulu untuk apa uang itu disiapkan dan kapan akan dipakai, misalnya untuk kebutuhan beberapa tahun ke depan. Gunakan hanya 'uang dingin', yaitu uang yang tidak akan dipakai untuk makan, sewa kos, atau dana darurat dalam waktu dekat. Dengan memakai uang dingin, kamu tidak perlu panik menjual saat nilainya sedang turun.",
      },
      {
        judul: "4. Pahami Dulu Sebelum Menaruh Uang",
        isi: "Jangan ikut-ikutan menaruh uang di suatu tempat hanya karena melihat teman atau orang di media sosial melakukannya. Pelajari dulu cara kerjanya secara sederhana, risiko terburuk yang bisa terjadi, serta bagaimana cara mencairkan dananya nanti. Jika kamu belum paham bagaimana nilainya bergerak, lebih baik belajar dulu sebelum mulai.",
      },
      {
        judul: "5. Cek Legalitas Lewat Kanal Resmi OJK dan Ingat Batasnya",
        isi: "Selalu pastikan pihak atau platform tempatmu belajar dan berinvestasi memiliki izin resmi dengan mengeceknya lewat kanal resmi OJK. Mulailah dari langkah kecil setelah kebutuhan pokok dan dana daruratmu sudah aman. Catatan penting: seluruh isi modul ini bersifat edukasi keuangan dasar, bukan nasihat keuangan atau ajakan membeli instrumen tertentu.",
      },
    ],
    ingatIni:
      "Investasi selalu mengandung risiko dan tidak pernah menjamin keuntungan pasti. Pastikan dana darurat aman, gunakan uang dingin, pahami cara kerjanya, cek legalitas lewat kanal resmi OJK, dan ingat bahwa materi ini adalah edukasi, bukan nasihat keuangan.",
    soalKuis: [
      {
        pertanyaan:
          "Apa yang dimaksud dengan 'uang dingin' yang disarankan untuk digunakan saat mulai belajar berinvestasi?",
        pilihan: [
          "Uang sewa kos atau uang makan minggu depan yang belum terpakai hari ini",
          "Uang pinjaman dari teman yang harus segera dikembalikan bulan depan",
          "Uang sisa yang memang tidak dibutuhkan untuk keperluan pokok atau dana darurat dalam waktu dekat",
          "Seluruh uang di rekening gaji sebelum kebutuhan wajib dibayar",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Uang dingin adalah dana di luar kebutuhan hidup rutin dan dana darurat, sehingga jika nilai investasi sedang turun sementara, kebutuhan sehari-harimu tidak terganggu.",
      },
      {
        pertanyaan:
          "Manakah pernyataan yang paling tepat mengenai risiko dalam berinvestasi?",
        pilihan: [
          "Investasi yang baik selalu memberi keuntungan pasti setiap bulan tanpa pernah turun",
          "Setiap investasi memiliki risiko, dan potensi hasil yang lebih tinggi umumnya sejalan dengan risiko yang lebih besar",
          "Risiko hanya dialami oleh orang yang berinvestasi dengan uang sedikit",
          "Jika sudah lama berinvestasi, nilai uang tidak mungkin pernah berkurang",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Dalam investasi, hasil dan risiko berjalan beriringan. Tidak ada instrumen investasi yang bisa menjamin keuntungan pasti bebas risiko.",
      },
      {
        pertanyaan:
          "Sebelum memutuskan mulai menaruh dana pada suatu sarana investasi, langkah awal yang paling bijak adalah...",
        pilihan: [
          "Langsung ikut karena sedang ramai dibicarakan di media sosial",
          "Menanyakan ramalan keuntungan pasti minggu depan kepada teman",
          "Menentukan tujuan waktu, memahami cara kerja dan risikonya, serta mengecek izinnya lewat kanal resmi OJK",
          "Memakai dana darurat keluarga agar modal awalnya langsung besar",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Menentukan tujuan, memahami cara kerja beserta risikonya, dan memastikan legalitas melalui kanal resmi OJK adalah langkah dasar yang aman sebelum menaruh dana.",
      },
    ],
  },
  {
    slug: "pembukuan-sederhana-untuk-usaha-kecil",
    nomor: 10,
    judul: "Pembukuan Sederhana untuk Usaha Kecil",
    ringkasan:
      "Langkah memisahkan kas pribadi dan kas usaha serta mencatat pemasukan dagang dengan rapi.",
    tingkat: "Dasar",
    waktuBaca: "±5 menit",
    status: "tersedia",
    kartuMateri: [
      {
        judul: "1. Aturan Pertama: Pisahkan Uang Usaha dan Uang Pribadi",
        isi: "Kesalahan paling umum pemilik warung atau usaha kecil adalah mencampur uang dagangan dengan uang belanja rumah tangga di satu dompet yang sama. Akibatnya, dagangan terlihat ramai, tetapi saat harus belanja stok baru uangnya malah habis. Mulailah dengan memisahkan wadah atau rekening khusus untuk usaha dan khusus untuk pribadi.",
      },
      {
        judul: "2. Gaji Diri Sendiri Secara Jelas",
        isi: "Agar kebutuhan rumah tangga tidak terus-menerus mengambil uang kas toko sesuka hati, tetapkan jatah uang pribadi untuk dirimu sendiri secara berkala. Anggaplah dirimu sebagai pekerja di usahamu sendiri yang menerima bayaran tetap sesuai kemampuan usaha. Dengan cara ini, uang modal dagang tetap aman dan kebutuhan keluarga tetap terpenuhi.",
      },
      {
        judul: "3. Catat Semua Uang Masuk dan Keluar Setiap Hari",
        isi: "Pembukuan tidak harus langsung memakai program komputer yang rumit; buku tulis bergaris atau catatan di ponsel pun sudah sangat cukup. Biasakan mencatat setiap uang penjualan yang masuk dan setiap biaya yang keluar, termasuk pembelian bahan kecil seperti plastik, gas, atau ongkos kirim. Luangkan waktu beberapa menit setiap malam sebelum tutup agar tidak ada yang lupa.",
      },
      {
        judul: "4. Bedakan Uang Penjualan dengan Keuntungan Bersih",
        isi: "Uang yang masuk ke laci kasir hari ini bukanlah seluruhnya keuntungan yang boleh langsung dihabiskan. Di dalamnya masih ada uang modal untuk membeli bahan baku besok dan biaya operasional seperti listrik atau kemasan. Keuntungan bersih baru terlihat setelah total uang masuk dikurangi seluruh biaya modal dan operasional usaha.",
      },
      {
        judul: "5. Evaluasi Catatan Setiap Akhir Minggu atau Bulan",
        isi: "Catatan harian baru benar-benar bermanfaat jika kamu membacanya kembali secara berkala. Setiap akhir minggu atau akhir bulan, lihat produk mana yang paling laris dan pengeluaran mana yang paling membengkak. Dari catatan sederhana inilah kamu bisa mengambil keputusan dagang yang lebih tepat tanpa sekadar menebak-nebak.",
      },
    ],
    ingatIni:
      "Usaha kecil yang sehat dimulai dari kas yang terpisah antara milik pribadi dan milik dagangan. Catat uang masuk dan keluar setiap hari agar kamu tahu modal yang harus diputar dan keuntungan bersih yang sebenarnya.",
    soalKuis: [
      {
        pertanyaan:
          "Pemilik kedai minuman mengambil uang dari laci kasir setiap hari untuk belanja dapur pribadi tanpa mencatatnya. Apa dampak utama dari kebiasaan ini?",
        pilihan: [
          "Usaha terlihat makin untung karena uang selalu berputar",
          "Modal usaha terancam habis tanpa disadari sehingga sulit membeli bahan baku berikutnya",
          "Pelanggan akan merasa minuman menjadi lebih mahal",
          "Catatan penjualan menjadi lebih cepat selesai di akhir bulan",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Mencampur kas pribadi dan usaha tanpa catatan membuat uang modal terpakai untuk kebutuhan rumah tangga, sehingga usaha bisa kesulitan memutar stok dagangan.",
      },
      {
        pertanyaan:
          "Hari ini warung makanmu menerima uang penjualan kotor dari pelanggan. Kapan kamu boleh menyebut sebagian uang itu sebagai keuntungan bersih?",
        pilihan: [
          "Begitu pelanggan membayar di kasir, seluruh uangnya adalah keuntungan bersih",
          "Setelah total uang masuk dikurangi seluruh biaya bahan baku dan pengeluaran operasional usaha",
          "Setelah uangnya dipindahkan ke dompet pribadi untuk belanja",
          "Hanya jika semua makanan di hari itu habis tanpa sisa",
        ],
        jawabanBenar: 1,
        penjelasan:
          "Total uang penjualan masih mencakup modal bahan baku dan biaya operasional. Keuntungan bersih adalah selisih setelah semua biaya usaha tersebut dikurangi.",
      },
      {
        pertanyaan:
          "Kapan waktu yang paling baik untuk mencatat transaksi harian pada usaha kecil agar tidak ada yang terlewat?",
        pilihan: [
          "Sekali setahun saat libur panjang",
          "Menunggu sampai stok barang di gudang habis seluruhnya",
          "Setiap hari secara rutin, misalnya beberapa menit sebelum toko tutup",
          "Hanya saat penjualan sedang sepi saja",
        ],
        jawabanBenar: 2,
        penjelasan:
          "Mencatat setiap hari membuat ingatan tentang transaksi masih segar, sehingga pengeluaran kecil seperti kemasan atau bahan tambahan tidak terlupakan.",
      },
    ],
  },
];
