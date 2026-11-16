import type { Metadata } from "next";
import Link from "next/link";
import { daftarModul } from "@/data/modul";

export const metadata: Metadata = {
  title: "Daftar Kelas & Modul Belajar - Dompetin",
  description:
    "Pelajari 10 modul ringkas seputar uang saku, gaji pertama, dana darurat, hingga pencegahan pinjol ilegal.",
};

export default function KelasPage() {
  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-12 sm:py-20 max-w-5xl mx-auto space-y-12 sm:space-y-16">
      {/* Header Halaman */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <span>📖</span>
          <span>10 Modul Pembelajaran Finansial</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-heading text-[#F9C54D] leading-tight">
          Kelas Mikro Dompetin
        </h1>
        <p className="text-base sm:text-lg text-[#EBE9DD]/85 leading-relaxed">
          Belajar mandiri dengan kartu geser 5 menit dan kuis pemahaman. Mulai dari modul pertama yang sudah tersedia di bawah!
        </p>
      </section>

      {/* Grid Daftar 10 Modul */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {daftarModul.map((modul) => {
          const isAvailable = modul.status === "tersedia";

          if (isAvailable) {
            return (
              <Link
                key={modul.slug}
                href={`/kelas/${modul.slug}`}
                className="group bg-[#291d52] p-7 sm:p-8 rounded-3xl border-2 border-[#28C367] hover:border-[#F9C54D] flex flex-col justify-between shadow-xl space-y-6 transition-all duration-200 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  {/* Label Atas */}
                  <div className="flex items-center justify-between">
                    <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#104B5B] text-[#F9C54D] border border-[#4AAF9D]/40">
                      Modul #{modul.nomor}
                    </span>
                    <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#28C367]/20 text-[#28C367] border border-[#28C367]/40">
                      Tersedia
                    </span>
                  </div>

                  <h2 className="text-2xl font-heading text-[#EBE9DD] group-hover:text-[#F9C54D] transition-colors leading-snug">
                    {modul.judul}
                  </h2>

                  <p className="text-sm leading-relaxed text-[#EBE9DD]/80">
                    {modul.ringkasan}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-[#EBE9DD]/60">
                    <span>Tingkat {modul.tingkat}</span>
                    <span>•</span>
                    <span>⏱️ {modul.waktuBaca}</span>
                  </div>
                  <span className="text-xs font-bold text-[#28C367] group-hover:text-[#F9C54D] inline-flex items-center gap-1 transition-colors">
                    Mulai Belajar →
                  </span>
                </div>
              </Link>
            );
          }

          // Kartu Segera Hadir (tidak bisa diklik)
          return (
            <div
              key={modul.slug}
              className="bg-[#241a47] p-7 sm:p-8 rounded-3xl border border-white/5 opacity-75 flex flex-col justify-between space-y-6 cursor-not-allowed select-none"
            >
              <div className="space-y-4">
                {/* Label Atas */}
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/5 text-[#EBE9DD]/60">
                    Modul #{modul.nomor}
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/5 text-[#EBE9DD]/40 border border-white/10">
                    Segera Hadir
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-heading text-[#EBE9DD]/60 leading-snug">
                  {modul.judul}
                </h2>

                <p className="text-sm leading-relaxed text-[#EBE9DD]/40">
                  {modul.ringkasan}
                </p>
              </div>

              <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-[#EBE9DD]/40">
                  <span>Tingkat {modul.tingkat}</span>
                  <span>•</span>
                  <span>⏱️ {modul.waktuBaca}</span>
                </div>
                <span className="text-xs font-semibold text-[#EBE9DD]/30">
                  Materi Sedang Disiapkan
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
