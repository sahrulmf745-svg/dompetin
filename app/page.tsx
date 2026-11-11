import Link from "next/link";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 sm:py-24 text-center">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Badge Sederhana */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold tracking-wide">
          <span>🌱</span>
          <span>Fondasi Tampilan Siap</span>
        </div>

        {/* Judul Hero Singkat */}
        <h1 className="text-4xl sm:text-6xl font-heading text-[#F9C54D] leading-tight drop-shadow-sm">
          Melek Uang, Mulai dari Sini
        </h1>

        {/* Deskripsi Singkat */}
        <p className="text-base sm:text-xl text-[#EBE9DD]/90 leading-relaxed font-normal">
          Platform edukasi keuangan digital santai untuk mahasiswa, fresh graduate, pekerja pemula, dan pelaku UMKM. Belajar atur uang tanpa ribet.
        </p>

        {/* Tombol Aksi */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/kelas"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-base text-white bg-[#28C367] hover:bg-[#24b05c] shadow-lg shadow-[#28C367]/30 transition active:scale-95"
          >
            Mulai Belajar Gratis
          </Link>
          <Link
            href="/cek-penipuan"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-base text-[#F9C54D] border-2 border-[#F9C54D]/40 hover:border-[#F9C54D] hover:bg-[#F9C54D]/10 transition active:scale-95"
          >
            Cek Risiko Pinjol &amp; Investasi
          </Link>
        </div>
      </div>
    </div>
  );
}
