import type { Metadata } from "next";
import Link from "next/link";
import WaitlistForm from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Pilihan Harga & Paket - Dompetin",
  description:
    "Mulai belajar finansial gratis tanpa biaya tersembunyi. Dapatkan info paket belajar dan daftar tunggu Paket Premium Dompetin.",
};

export default function HargaPage() {
  const faqList = [
    {
      tanya: "Apakah paket Gratis benar-benar bisa diakses tanpa bayar selamanya?",
      jawab:
        "Benar sekali! Kamu bisa mengakses 10 modul dasar, kuis, tantangan harian, simulator anggaran, dan alat cek penipuan 100% gratis tanpa perlu memasukkan nomor kartu kredit.",
    },
    {
      tanya: "Kapan Paket Premium Rp 15.000 / bulan akan resmi dibuka?",
      jawab:
        "Paket Premium sedang dalam tahap persiapan materi lanjutan dan sistem sertifikat. Kamu bisa memasukkan emailmu di kolom daftar tunggu di atas agar mendapat pemberitahuan pertama saat fiturnya resmi meluncur.",
    },
    {
      tanya: "Apakah Dompetin menjual produk investasi tertentu?",
      jawab:
        "Sama sekali tidak. Dompetin berpegang teguh pada prinsip 'Edukasi Dulu, Bukan Jualan'. Kami tidak pernah menjadi agen penjualan produk investasi atau afiliasi pinjol apa pun.",
    },
    {
      tanya: "Bagaimana jika saya sama sekali awam dan belum pernah belajar finansial?",
      jawab:
        "Justru Dompetin dirancang khusus untuk pemula! Semua penjelasannya menggunakan bahasa santai sehari-hari, kalimat pendek, dan kartu geser ringkas yang membumi.",
    },
  ];

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-10 sm:py-20 max-w-5xl mx-auto space-y-12 sm:space-y-24">
      {/* Header Halaman */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <span>✨</span>
          <span>Transparan &amp; Tanpa Biaya Tersembunyi</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-[#F9C54D] leading-tight">
          Pilihan Paket Belajar
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-[#EBE9DD]/85 leading-relaxed">
          Mulai langkah pertamamu tanpa biaya. Pilih paket yang paling cocok dengan kebutuhan belajarmu saat ini.
        </p>
      </section>

      {/* Grid Dua Kolom: Gratis vs Premium */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 items-start">
        {/* Kolom Paket Gratis */}
        <div className="bg-[#291d52] p-6 sm:p-8 lg:p-10 rounded-3xl border-2 border-[#28C367] flex flex-col justify-between shadow-2xl relative space-y-7 sm:space-y-8">
          <div className="space-y-5 sm:space-y-6">
            <div className="inline-flex px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#28C367]/20 text-[#28C367] border border-[#28C367]/40">
              Akses Gratis Selamanya
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-heading text-[#EBE9DD]">Paket Gratis</h2>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-heading text-[#F9C54D]">Rp 0</span>
                <span className="text-xs text-[#EBE9DD]/60">/ selamanya</span>
              </div>
              <p className="text-xs text-[#EBE9DD]/70 mt-2 leading-relaxed">
                Fondasi lengkap untuk kamu yang ingin mulai melek finansial secara mandiri.
              </p>
            </div>

            {/* Daftar Fitur Gratis */}
            <div className="border-t border-white/10 pt-5 space-y-3.5 text-sm text-[#EBE9DD]/90">
              <div className="flex items-start gap-3">
                <span className="text-[#28C367] font-bold text-base">✓</span>
                <span>10 modul materi dasar (uang saku, gaji pertama, dana darurat)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#28C367] font-bold text-base">✓</span>
                <span>Kuis latihan di akhir setiap modul</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#28C367] font-bold text-base">✓</span>
                <span>Tantangan harian &amp; hitungan streak konsistensi</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#28C367] font-bold text-base">✓</span>
                <span>Simulator anggaran bulanan &amp; kalkulator dana darurat</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#28C367] font-bold text-base">✓</span>
                <span>Alat cek risiko tawaran pinjol dan investasi bodong</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <Link
              href="/kelas"
              className="w-full min-h-[48px] inline-flex items-center justify-center py-3.5 sm:py-4 px-5 sm:px-6 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] active:scale-95 transition-all text-center shadow-lg shadow-[#28C367]/30"
            >
              Mulai Belajar Sekarang (Gratis)
            </Link>
          </div>
        </div>

        {/* Kolom Paket Premium (Segera Hadir + Waitlist Form) */}
        <div className="bg-[#291d52] p-6 sm:p-8 lg:p-10 rounded-3xl border border-[#F9C54D]/40 flex flex-col justify-between shadow-2xl relative space-y-7 sm:space-y-8">
          <div className="space-y-5 sm:space-y-6">
            <div className="inline-flex px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F9C54D]/20 text-[#F9C54D] border border-[#F9C54D]/40">
              Segera Hadir (Fase 2)
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-heading text-[#EBE9DD]">Paket Premium</h2>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-heading text-[#F9C54D]">Rp 15.000</span>
                <span className="text-xs text-[#EBE9DD]/60">/ bulan</span>
              </div>
              <p className="text-xs text-[#EBE9DD]/70 mt-2 leading-relaxed">
                Untuk akselerasi literasi finansial mendalam dengan panduan terarah.
              </p>
            </div>

            {/* Daftar Fitur Premium */}
            <div className="border-t border-white/10 pt-5 space-y-3.5 text-sm text-[#EBE9DD]/90">
              <div className="flex items-start gap-3">
                <span className="text-[#4AAF9D] font-bold text-base">✓</span>
                <span>Semua akses yang ada di Paket Gratis</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#4AAF9D] font-bold text-base">✓</span>
                <span>Kelas lanjutan (pajak dasar, asuransi, instrumen pasar modal)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#4AAF9D] font-bold text-base">✓</span>
                <span>Jalur belajar personal sesuai tujuan finansialmu</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#4AAF9D] font-bold text-base">✓</span>
                <span>Sertifikat kelulusan digital setelah menuntaskan materi</span>
              </div>
            </div>
          </div>

          {/* Formulir Daftar Tunggu Interaktif */}
          <div className="pt-4 border-t border-white/10">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* Bagian Tanya Jawab (FAQ Singkat) */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#4AAF9D]">
            Pertanyaan Umum
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading text-[#F9C54D]">
            Tanya Jawab Seputar Dompetin
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {faqList.map((item, index) => (
            <div
              key={index}
              className="bg-[#2b1f54] p-5 sm:p-7 rounded-3xl border border-white/10 space-y-3 shadow-md"
            >
              <h3 className="font-heading text-base sm:text-lg text-[#EBE9DD] leading-snug">
                {item.tanya}
              </h3>
              <p className="text-sm leading-relaxed text-[#EBE9DD]/75">
                {item.jawab}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
