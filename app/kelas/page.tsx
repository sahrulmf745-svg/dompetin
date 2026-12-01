import type { Metadata } from "next";
import { daftarModul } from "@/data/modul";
import KelasModulList from "@/components/KelasModulList";

export const metadata: Metadata = {
  title: "Daftar Kelas & Modul Belajar - Dompetin",
  description:
    "Pelajari 10 modul ringkas seputar uang saku, gaji pertama, dana darurat, hingga pencegahan pinjol ilegal.",
};

export default function KelasPage() {
  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-10 sm:py-20 max-w-5xl mx-auto space-y-10 sm:space-y-16">
      {/* Header Halaman */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <span>📖</span>
          <span>10 Modul Pembelajaran Finansial</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-[#F9C54D] leading-tight">
          Kelas Mikro Dompetin
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-[#EBE9DD]/85 leading-relaxed">
          Belajar mandiri dengan kartu geser 5 menit dan kuis pemahaman. Mulai dari modul pertama yang sudah tersedia di bawah!
        </p>
      </section>

      {/* Grid Daftar 10 Modul dengan Progres Tersimpan */}
      <KelasModulList daftarModul={daftarModul} />
    </div>
  );
}
