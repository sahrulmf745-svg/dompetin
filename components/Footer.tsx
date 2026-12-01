import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#271d4d] border-t border-[#EBE9DD]/10 text-[#EBE9DD]/80 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        {/* Brand & Tagline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-heading text-[#F9C54D] tracking-wide">
              Dompetin
            </span>
          </div>
          <p className="text-sm font-semibold text-[#EBE9DD]/90">
            Melek Uang, Mulai dari Sini.
          </p>
          <p className="text-xs text-[#EBE9DD]/60 max-w-sm">
            Platform edukasi keuangan digital untuk mahasiswa, fresh graduate, pekerja pemula, dan UMKM.
          </p>
        </div>

        {/* Tautan Navigasi Footer */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm font-bold">
          <Link
            href="/tentang"
            className="min-h-[44px] inline-flex items-center px-3 py-2 -ml-3 sm:ml-0 rounded-xl hover:text-[#F9C54D] hover:bg-white/5 transition-colors"
          >
            Tentang
          </Link>
          <Link
            href="/kerja-sama"
            className="min-h-[44px] inline-flex items-center px-3 py-2 rounded-xl hover:text-[#F9C54D] hover:bg-white/5 transition-colors"
          >
            Kerja Sama
          </Link>
        </div>
      </div>

      {/* Garis Pembatas & Catatan Edukasi Keuangan */}
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 space-y-3">
        <p className="text-xs leading-relaxed text-[#EBE9DD]/60 text-center sm:text-left bg-black/15 p-3 rounded-xl border border-white/5">
          <strong className="text-[#F9C54D] font-bold">Catatan Edukasi:</strong> Seluruh isi kelas, kuis, dan simulator di Dompetin ditujukan untuk pembelajaran dan edukasi finansial pribadi, <span className="underline">bukan merupakan nasihat keuangan</span> atau rekomendasi produk investasi resmi.
        </p>

        <p className="text-xs text-center sm:text-left text-[#EBE9DD]/40">
          © 2026 Dompetin. Dibuat dengan semangat literasi keuangan untuk Indonesia.
        </p>
      </div>
    </footer>
  );
}
