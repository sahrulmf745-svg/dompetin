import Link from "next/link";

// Komponen Ikon Bintang (SVG Hiasan)
function StarIcon({ className = "w-5 h-5 text-[#F9C54D]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
    </svg>
  );
}

// Komponen Bentuk Bergerigi / Bunga Ceria (SVG Hiasan)
function ScallopBadge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative inline-flex items-center justify-center p-3 rounded-2xl bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] ${className}`}>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
      {/* =========================================================================
          1. HERO SECTION
          ========================================================================= */}
      <section className="relative px-4 sm:px-6 pt-10 pb-14 sm:pt-20 sm:pb-28 max-w-6xl mx-auto w-full">
        {/* Hiasan Bintang Melayang di Latar Belakang */}
        <div className="absolute top-6 left-4 sm:left-6 opacity-60 animate-pulse pointer-events-none">
          <StarIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#F9C54D]" />
        </div>
        <div className="absolute top-12 sm:top-16 right-4 sm:right-10 opacity-70 animate-bounce pointer-events-none">
          <StarIcon className="w-6 h-6 sm:w-8 sm:h-8 text-[#4AAF9D]" />
        </div>
        <div className="absolute bottom-8 left-1/4 opacity-40 pointer-events-none">
          <StarIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#8ACF62]" />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12 text-center lg:text-left">
          {/* Kolom Teks Hero */}
          <div className="flex-1 space-y-5 sm:space-y-6 w-full min-w-0">
            {/* Lencana Slogan */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#104B5B]/80 border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold shadow-sm max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#28C367] animate-ping shrink-0" />
              <span>Platform Edukasi Keuangan Digital</span>
            </div>

            {/* Judul Besar Hero */}
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-heading text-[#F9C54D] leading-[1.12] tracking-wide">
              Melek Uang, <br className="hidden sm:inline" />
              <span className="text-[#EBE9DD]">Mulai dari Sini</span>
            </h1>

            {/* Satu Kalimat Penjelasan */}
            <p className="text-sm sm:text-lg lg:text-xl text-[#EBE9DD]/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Belajar atur uang saku, gaji pertama, sampai hindari jebakan pinjol dengan modul santai 5 menit dan simulasi praktis tanpa bikin pusing.
            </p>

            {/* Tombol Aksi Hero */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <Link
                href="/kelas"
                className="min-h-[48px] inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg text-white bg-[#28C367] hover:bg-[#24b05c] shadow-lg shadow-[#28C367]/30 hover:shadow-[#28C367]/50 active:scale-95 transition-all text-center"
              >
                Mulai Belajar Gratis
              </Link>
              <Link
                href="/cek-penipuan"
                className="min-h-[48px] inline-flex items-center justify-center px-6 sm:px-7 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg text-[#F9C54D] border-2 border-[#F9C54D]/50 hover:border-[#F9C54D] hover:bg-[#F9C54D]/10 active:scale-95 transition-all text-center"
              >
                Cek Risiko Pinjol / Investasi
              </Link>
            </div>
          </div>

          {/* Kolom Ilustrasi Hero (Dompet Hijau Bertunas) */}
          <div className="flex-1 w-full max-w-md flex justify-center">
            <div className="relative w-64 h-64 sm:w-88 sm:h-88 max-w-full rounded-3xl bg-[#291d52] border-2 border-[#4AAF9D]/30 p-6 sm:p-8 flex flex-col items-center justify-center shadow-2xl">
              {/* Ornamen Sudut Bergerigi */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4">
                <StarIcon className="w-8 h-8 sm:w-10 sm:h-10 text-[#F9C54D]" />
              </div>
              <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4">
                <StarIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#4AAF9D]" />
              </div>

              {/* Maskot Ilustrasi Dompet Bertunas */}
              <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-3xl bg-[#104B5B] border-4 border-[#28C367] flex items-center justify-center shadow-inner relative group">
                {/* Tunas Hijau */}
                <div className="absolute -top-6 sm:-top-7 flex items-center justify-center">
                  <span className="text-3xl sm:text-4xl animate-pulse">🌱</span>
                </div>
                {/* Ikon Dompet */}
                <svg
                  className="w-14 h-14 sm:w-20 sm:h-20 text-[#EBE9DD]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a8 8 0 0 1-8 5H6a2 2 0 0 1-2-2V7" />
                  <circle cx="16" cy="14" r="1.5" fill="#F9C54D" stroke="none" />
                </svg>
              </div>

              <div className="mt-4 sm:mt-5 text-center">
                <p className="font-heading text-base sm:text-xl text-[#F9C54D]">Dompet Sehat &amp; Bertumbuh</p>
                <p className="text-xs text-[#EBE9DD]/70 mt-1">Edukasi dulu, bukan jualan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. BAGIAN MASALAH (3 KARTU)
          ========================================================================= */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 bg-[#2b1f54]/60 border-y border-white/5">
        <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#4AAF9D]">
              Tantangan Finansial Nyata
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading text-[#F9C54D]">
              Kenapa Dompetin Hadir?
            </h2>
            <p className="text-sm sm:text-base text-[#EBE9DD]/80">
              Mengelola uang sering kali terasa membingungkan saat kamu baru pertama kali memegang penghasilan sendiri.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Kartu Masalah 1 */}
            <div className="bg-[#332563] p-5 sm:p-7 rounded-3xl border border-white/10 hover:border-[#F9C54D]/50 transition-all shadow-lg flex flex-col space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl border border-[#4AAF9D]/40">
                ⚠️
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#EBE9DD]">
                Mudah Tergoda Pinjol &amp; Investasi Bodong
              </h3>
              <p className="text-sm leading-relaxed text-[#EBE9DD]/75 flex-1">
                Tawaran pinjaman instan dan janji untung berlipat ada di mana-mana. Tanpa pemahaman yang tepat, jebakan bunga mencekik sangat mudah mengintai.
              </p>
            </div>

            {/* Kartu Masalah 2 */}
            <div className="bg-[#332563] p-5 sm:p-7 rounded-3xl border border-white/10 hover:border-[#F9C54D]/50 transition-all shadow-lg flex flex-col space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl border border-[#4AAF9D]/40">
                📚
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#EBE9DD]">
                Materi Keuangan Sering Terlalu Rumit
              </h3>
              <p className="text-sm leading-relaxed text-[#EBE9DD]/75 flex-1">
                Buku tebal, rumus berbelit, dan istilah perbankan yang kaku bikin malas belajar sebelum sempat mempraktikkannya ke kehidupan sehari-hari.
              </p>
            </div>

            {/* Kartu Masalah 3 */}
            <div className="bg-[#332563] p-5 sm:p-7 rounded-3xl border border-white/10 hover:border-[#F9C54D]/50 transition-all shadow-lg flex flex-col space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl border border-[#4AAF9D]/40">
                🎯
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#EBE9DD]">
                Ingin Menabung tapi Bingung Mulai dari Mana
              </h3>
              <p className="text-sm leading-relaxed text-[#EBE9DD]/75 flex-1">
                Uang saku atau gaji bulanan selalu terasa habis tanpa sisa. Sulit membedakan batas antara kebutuhan mendesak dan sekadar keinginan sesaat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CARA KERJA (3 LANGKAH)
          ========================================================================= */}
      <section className="px-4 sm:px-6 py-12 sm:py-24 max-w-6xl mx-auto w-full space-y-10 sm:space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#F9C54D]">
            Simpel &amp; Bertahap
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading text-[#EBE9DD]">
            Cara Belajar di Dompetin
          </h2>
          <p className="text-sm sm:text-base text-[#EBE9DD]/80">
            Tiga langkah mudah untuk membangun kebiasaan finansial yang kokoh tanpa rasa terbebani.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Langkah 1 */}
          <div className="relative bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-[#4AAF9D]/30 flex flex-col items-center text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#F9C54D] text-[#332563] font-heading text-xl sm:text-2xl flex items-center justify-center shadow-md">
              1
            </div>
            <h3 className="text-xl sm:text-2xl font-heading text-[#F9C54D]">Belajar Sebentar</h3>
            <p className="text-sm leading-relaxed text-[#EBE9DD]/85">
              Cukup luangkan waktu ±5 menit per hari untuk membaca materi singkat berbentuk kartu geser dengan bahasa yang santai.
            </p>
          </div>

          {/* Langkah 2 */}
          <div className="relative bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-[#4AAF9D]/30 flex flex-col items-center text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#4AAF9D] text-white font-heading text-xl sm:text-2xl flex items-center justify-center shadow-md">
              2
            </div>
            <h3 className="text-xl sm:text-2xl font-heading text-[#4AAF9D]">Latihan &amp; Simulasi</h3>
            <p className="text-sm leading-relaxed text-[#EBE9DD]/85">
              Uji pemahamanmu lewat kuis ringkas 3 soal dan hitung alokasi gaji nyata dengan simulator interaktif.
            </p>
          </div>

          {/* Langkah 3 */}
          <div className="relative bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-[#4AAF9D]/30 flex flex-col items-center text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#28C367] text-white font-heading text-xl sm:text-2xl flex items-center justify-center shadow-md">
              3
            </div>
            <h3 className="text-xl sm:text-2xl font-heading text-[#28C367]">Jadikan Kebiasaan</h3>
            <p className="text-sm leading-relaxed text-[#EBE9DD]/85">
              Selesaikan tantangan harian kecil dan jaga hitungan hari beruntun (*streak*) agar finansialmu tetap konsisten.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. FITUR UTAMA (4 KARTU)
          ========================================================================= */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 bg-[#271d4d] border-y border-white/5">
        <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#4AAF9D]">
              Semua yang Kamu Butuhkan
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading text-[#F9C54D]">
              Fitur Utama Aplikasi
            </h2>
            <p className="text-sm sm:text-base text-[#EBE9DD]/80">
              Dirancang khusus dengan alat bantu yang interaktif, praktis, dan langsung bisa kamu gunakan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* Fitur 1: Kelas Mikro */}
            <div className="bg-[#332563] p-5 sm:p-6 rounded-3xl border border-white/10 hover:border-[#4AAF9D] transition-all flex flex-col space-y-3.5 sm:space-y-4 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                📖
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#EBE9DD]">Kelas Mikro</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#EBE9DD]/75 flex-1">
                10 modul ringkas berisi 5 kartu materi per modul, kotak ringkasan ide penting, dan kuis akhir.
              </p>
              <Link
                href="/kelas"
                className="min-h-[44px] text-xs sm:text-sm font-bold text-[#F9C54D] hover:text-[#28C367] transition-colors inline-flex items-center gap-1 py-2"
              >
                Lihat Daftar Modul →
              </Link>
            </div>

            {/* Fitur 2: Kuis & Tantangan Harian */}
            <div className="bg-[#332563] p-5 sm:p-6 rounded-3xl border border-white/10 hover:border-[#4AAF9D] transition-all flex flex-col space-y-3.5 sm:space-y-4 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🔥
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#EBE9DD]">Kuis &amp; Tantangan</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#EBE9DD]/75 flex-1">
                1 misi per hari seperti mencatat pengeluaran atau kuis cepat, lengkap dengan penghitung hari beruntun (*streak*).
              </p>
              <Link
                href="/tantangan"
                className="min-h-[44px] text-xs sm:text-sm font-bold text-[#F9C54D] hover:text-[#28C367] transition-colors inline-flex items-center gap-1 py-2"
              >
                Coba Tantangan Hari Ini →
              </Link>
            </div>

            {/* Fitur 3: Simulator Keuangan */}
            <div className="bg-[#332563] p-5 sm:p-6 rounded-3xl border border-white/10 hover:border-[#4AAF9D] transition-all flex flex-col space-y-3.5 sm:space-y-4 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🧮
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#EBE9DD]">Simulator Keuangan</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#EBE9DD]/75 flex-1">
                Dua kalkulator praktis: pembagi anggaran bulanan (kebutuhan/keinginan/tabungan) dan kalkulator dana darurat.
              </p>
              <Link
                href="/simulator"
                className="min-h-[44px] text-xs sm:text-sm font-bold text-[#F9C54D] hover:text-[#28C367] transition-colors inline-flex items-center gap-1 py-2"
              >
                Buka Simulator →
              </Link>
            </div>

            {/* Fitur 4: Cek Risiko Penipuan */}
            <div className="bg-[#332563] p-5 sm:p-6 rounded-3xl border border-white/10 hover:border-[#4AAF9D] transition-all flex flex-col space-y-3.5 sm:space-y-4 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🛡️
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#EBE9DD]">Cek Risiko Penipuan</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#EBE9DD]/75 flex-1">
                Alat bantu 8 pertanyaan untuk mengecek apakah tawaran pinjol atau investasi yang kamu temui berpotensi berbahaya.
              </p>
              <Link
                href="/cek-penipuan"
                className="min-h-[44px] text-xs sm:text-sm font-bold text-[#F9C54D] hover:text-[#28C367] transition-colors inline-flex items-center gap-1 py-2"
              >
                Mulai Pengecekan →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. UNTUK SIAPA (3 KARTU)
          ========================================================================= */}
      <section className="px-4 sm:px-6 py-12 sm:py-24 max-w-6xl mx-auto w-full space-y-10 sm:space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#F9C54D]">
            Sasaran Pengguna
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading text-[#EBE9DD]">
            Untuk Siapa Dompetin?
          </h2>
          <p className="text-sm sm:text-base text-[#EBE9DD]/80">
            Disesuaikan dengan situasi nyata yang sering dihadapi di fase awal mengelola uang sendiri.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Untuk Mahasiswa */}
          <div className="bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-[#4AAF9D]/25 space-y-3.5 sm:space-y-4 flex flex-col shadow-xl">
            <ScallopBadge className="self-start">
              <span className="text-xl">🎓</span>
            </ScallopBadge>
            <h3 className="text-xl sm:text-2xl font-heading text-[#F9C54D]">Mahasiswa</h3>
            <p className="text-sm font-semibold text-[#4AAF9D]">Atur Uang Saku Tanpa Drama</p>
            <p className="text-sm leading-relaxed text-[#EBE9DD]/80 flex-1">
              Belajar membagi uang kiriman atau beasiswa bulanan agar tidak habis di minggu pertama, plus trik menabung kecil tapi konsisten.
            </p>
          </div>

          {/* Untuk Fresh Graduate & Pekerja Pemula */}
          <div className="bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-[#4AAF9D]/25 space-y-3.5 sm:space-y-4 flex flex-col shadow-xl">
            <ScallopBadge className="self-start">
              <span className="text-xl">💼</span>
            </ScallopBadge>
            <h3 className="text-xl sm:text-2xl font-heading text-[#F9C54D]">Pekerja Pemula</h3>
            <p className="text-sm font-semibold text-[#4AAF9D]">Atur Gaji Pertama &amp; Dana Darurat</p>
            <p className="text-sm leading-relaxed text-[#EBE9DD]/80 flex-1">
              Panduan membagi gaji perdana antara kebutuhan harian, hiburan, dan pos tabungan darurat sebelum tergiur cicilan konsumtif.
            </p>
          </div>

          {/* Untuk UMKM Kecil */}
          <div className="bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-[#4AAF9D]/25 space-y-3.5 sm:space-y-4 flex flex-col shadow-xl">
            <ScallopBadge className="self-start">
              <span className="text-xl">🏪</span>
            </ScallopBadge>
            <h3 className="text-xl sm:text-2xl font-heading text-[#F9C54D]">Pelaku UMKM Kecil</h3>
            <p className="text-sm font-semibold text-[#4AAF9D]">Pembukuan Sederhana &amp; Arus Kas</p>
            <p className="text-sm leading-relaxed text-[#EBE9DD]/80 flex-1">
              Langkah awal memisahkan rekening pribadi dengan kas usaha dagang, serta cara mencatat pemasukan dan pengeluaran secara teratur.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. CUPLIKAN HARGA (GRATIS VS PREMIUM)
          ========================================================================= */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 bg-[#271d4d] border-y border-white/5">
        <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#4AAF9D]">
              Transparan Tanpa Biaya Tersembunyi
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading text-[#F9C54D]">
              Pilihan Paket Belajar
            </h2>
            <p className="text-sm sm:text-base text-[#EBE9DD]/80">
              Kamu bisa mengakses seluruh fitur dasar secara gratis. Paket lanjutan dipersiapkan untuk kebutuhan belajar yang lebih personal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* Paket Gratis */}
            <div className="bg-[#332563] p-6 sm:p-8 rounded-3xl border-2 border-[#28C367] flex flex-col justify-between shadow-2xl relative">
              <div className="space-y-5 sm:space-y-6">
                <div className="flex justify-between items-center">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#28C367]/20 text-[#28C367] border border-[#28C367]/40">
                    Akses Utama
                  </span>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading text-[#EBE9DD]">Paket Gratis</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-heading text-[#F9C54D]">Rp 0</span>
                    <span className="text-xs text-[#EBE9DD]/60">/ selamanya</span>
                  </div>
                  <p className="text-xs text-[#EBE9DD]/70 mt-2">
                    Cukup untuk membangun fondasi literasi keuanganmu dari nol.
                  </p>
                </div>

                <ul className="space-y-3 text-sm text-[#EBE9DD]/85 pt-2">
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#28C367] font-bold">✓</span>
                    <span>10 modul kelas mikro dasar</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#28C367] font-bold">✓</span>
                    <span>Kuis latihan dan tantangan harian</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#28C367] font-bold">✓</span>
                    <span>Simulator alokasi anggaran &amp; dana darurat</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#28C367] font-bold">✓</span>
                    <span>Alat cek risiko pinjol &amp; investasi bodong</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href="/kelas"
                  className="w-full min-h-[48px] inline-flex items-center justify-center py-3.5 px-6 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] active:scale-95 transition-all text-center shadow-md"
                >
                  Mulai Belajar Sekarang
                </Link>
              </div>
            </div>

            {/* Paket Premium (Segera Hadir) */}
            <div className="bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-between shadow-xl relative opacity-95">
              <div className="space-y-5 sm:space-y-6">
                <div className="flex justify-between items-center">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F9C54D]/20 text-[#F9C54D] border border-[#F9C54D]/40">
                    Segera Hadir
                  </span>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading text-[#EBE9DD]">Paket Premium</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-heading text-[#F9C54D]">Rp 15.000</span>
                    <span className="text-xs text-[#EBE9DD]/60">/ bulan</span>
                  </div>
                  <p className="text-xs text-[#EBE9DD]/70 mt-2">
                    Untuk kamu yang ingin pendalaman materi dan sertifikat resmi.
                  </p>
                </div>

                <ul className="space-y-3 text-sm text-[#EBE9DD]/85 pt-2">
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#4AAF9D] font-bold">✓</span>
                    <span>Semua fitur di Paket Gratis</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#4AAF9D] font-bold">✓</span>
                    <span>Kelas lanjutan mendalam</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#4AAF9D] font-bold">✓</span>
                    <span>Jalur belajar yang dipersonalisasi</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#4AAF9D] font-bold">✓</span>
                    <span>Sertifikat kelulusan modul</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href="/harga"
                  className="w-full min-h-[48px] inline-flex items-center justify-center py-3.5 px-6 rounded-full font-bold text-sm sm:text-base text-[#F9C54D] border-2 border-[#F9C54D]/40 hover:border-[#F9C54D] hover:bg-[#F9C54D]/10 active:scale-95 transition-all text-center"
                >
                  Masuk Daftar Tunggu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. AJAKAN PENUTUP (CTA FINAL)
          ========================================================================= */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 max-w-5xl mx-auto w-full text-center">
        <div className="relative bg-[#291d52] p-6 sm:p-10 lg:p-14 rounded-3xl border-2 border-[#4AAF9D]/40 space-y-5 sm:space-y-6 shadow-2xl overflow-hidden">
          {/* Hiasan Bintang di Sudut Kontainer */}
          <div className="absolute top-4 left-4 sm:left-6 opacity-40 pointer-events-none">
            <StarIcon className="w-6 h-6 sm:w-8 sm:h-8 text-[#F9C54D]" />
          </div>
          <div className="absolute bottom-4 right-4 sm:right-6 opacity-40 pointer-events-none">
            <StarIcon className="w-6 h-6 sm:w-8 sm:h-8 text-[#4AAF9D]" />
          </div>

          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#104B5B] mx-auto flex items-center justify-center text-2xl sm:text-3xl border border-[#4AAF9D]/30">
            🌱
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading text-[#F9C54D] leading-snug">
            Mulai Perjalanan Finansialmu Hari Ini
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#EBE9DD]/90 max-w-xl mx-auto leading-relaxed">
            Keuangan yang sehat bukan soal seberapa banyak uangmu sekarang, tapi seberapa pintar kamu mengelolanya. Mari melangkah kecil tapi konsisten bersama Dompetin.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-3 sm:pt-4">
            <Link
              href="/kelas"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] shadow-lg shadow-[#28C367]/30 hover:shadow-[#28C367]/50 active:scale-95 transition-all"
            >
              Mulai Belajar Sekarang (Gratis)
            </Link>
            <Link
              href="/cek-penipuan"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-6 sm:px-7 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base text-[#F9C54D] border-2 border-[#F9C54D]/50 hover:border-[#F9C54D] hover:bg-[#F9C54D]/10 active:scale-95 transition-all"
            >
              Cek Risiko Pinjol / Investasi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
