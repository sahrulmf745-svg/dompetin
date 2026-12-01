import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang Kami - Dompetin",
  description:
    "Mengenal filosofi, visi, dan misi Dompetin dalam membangun literasi keuangan generasi muda Indonesia.",
};

// Ikon Bintang Hiasan
function StarIcon({ className = "w-5 h-5 text-[#F9C54D]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
    </svg>
  );
}

export default function TentangPage() {
  const filosofiList = [
    {
      nomor: "01",
      judul: "Melek Uang adalah Hak Semua Orang",
      deskripsi:
        "Siapa pun kamu, apa pun latar belakangmu, kamu berhak memahami cara kerja uang secara adil, mudah, dan transparan tanpa perlu bingung oleh istilah rumit.",
      ikon: "🌱",
    },
    {
      nomor: "02",
      judul: "Edukasi Dulu, Bukan Jualan",
      deskripsi:
        "Tujuan kami murni memahamkan kamu tentang dasar-dasar keuangan pribadi. Kami tidak menjual produk investasi tertentu atau membujukmu mengambil utang.",
      ikon: "💡",
    },
    {
      nomor: "03",
      judul: "Kecil Tetapi Konsisten",
      deskripsi:
        "Keuangan yang sehat tidak dibangun dalam satu malam. Kebiasaan menyisihkan uang sedikit demi sedikit jauh lebih ampuh daripada menunggu punya uang banyak.",
      ikon: "🎯",
    },
  ];

  const misiList = [
    {
      judul: "Materi Keuangan Sederhana",
      deskripsi:
        "Menyajikan materi finansial yang praktis dan to-the-point, bisa dipahami dalam waktu 5 menit tanpa rumus pusing.",
      ikon: "📖",
    },
    {
      judul: "Membangun Kebiasaan Sehat",
      deskripsi:
        "Melatih disiplin mengelola uang saku dan gaji lewat kuis harian, simulasi interaktif, dan pencatat streak.",
      ikon: "⚡",
    },
    {
      judul: "Melindungi dari Jebakan Bodong",
      deskripsi:
        "Membekali kamu dengan pemahaman cerdas agar tidak mudah tergiur tawaran pinjol ilegal dan investasi bodong.",
      ikon: "🛡️",
    },
  ];

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-10 sm:py-20 max-w-5xl mx-auto space-y-12 sm:space-y-24">
      {/* Header Halaman */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <StarIcon className="w-4 h-4 shrink-0" />
          <span>Kenali Dompetin Lebih Dekat</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-[#F9C54D] leading-tight">
          Filosofi, Visi &amp; Misi Kami
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-[#EBE9DD]/85 leading-relaxed">
          Kami percaya belajar mengatur uang seharusnya menyenangkan, realistis, dan bisa dipraktikkan langsung ke kehidupan nyata.
        </p>
      </section>

      {/* Bagian Visi */}
      <section className="relative bg-[#291d52] p-6 sm:p-10 lg:p-12 rounded-3xl border-2 border-[#4AAF9D]/40 shadow-2xl text-center space-y-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#104B5B] mx-auto flex items-center justify-center text-2xl sm:text-3xl border border-[#4AAF9D]/30">
          🔭
        </div>
        <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#4AAF9D]">
          Visi Dompetin
        </span>
        <h2 className="text-xl sm:text-3xl lg:text-4xl font-heading text-[#F9C54D] max-w-2xl mx-auto leading-snug">
          Menjadi platform edukasi keuangan pilihan generasi muda Indonesia.
        </h2>
        <p className="text-sm sm:text-base text-[#EBE9DD]/80 max-w-xl mx-auto">
          Mendampingi mahasiswa, pekerja pemula, hingga perintis usaha kecil untuk mencapai kemandirian finansial dengan penuh percaya diri.
        </p>
      </section>

      {/* Bagian Misi (3 Kartu) */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#F9C54D]">
            Langkah Nyata
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading text-[#EBE9DD]">
            Tiga Misi Utama Kami
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {misiList.map((misi, index) => (
            <div
              key={index}
              className="bg-[#2b1f54] p-5 sm:p-7 rounded-3xl border border-white/10 hover:border-[#4AAF9D]/50 transition-all flex flex-col space-y-4 shadow-lg"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl border border-[#4AAF9D]/30">
                {misi.ikon}
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#F9C54D]">{misi.judul}</h3>
              <p className="text-sm leading-relaxed text-[#EBE9DD]/80 flex-1">
                {misi.deskripsi}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bagian 3 Filosofi Kami */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#4AAF9D]">
            Prinsip Dasar
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading text-[#F9C54D]">
            3 Filosofi di Balik Dompetin
          </h2>
          <p className="text-sm sm:text-base text-[#EBE9DD]/80 max-w-xl mx-auto">
            Prinsip yang selalu kami pegang dalam setiap materi, kuis, dan simulasi yang kami buat.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filosofiList.map((item, index) => (
            <div
              key={index}
              className="bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-[#4AAF9D]/30 relative flex flex-col space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl sm:text-3xl font-heading text-[#4AAF9D]/60">{item.nomor}</span>
                <span className="text-2xl">{item.ikon}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-heading text-[#EBE9DD] leading-snug">
                {item.judul}
              </h3>
              <p className="text-sm leading-relaxed text-[#EBE9DD]/75 flex-1">
                {item.deskripsi}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Kotak Ajakan / Komitmen Edukasi */}
      <section className="bg-[#104B5B]/50 p-6 sm:p-10 lg:p-12 rounded-3xl border border-[#4AAF9D]/40 text-center space-y-5 sm:space-y-6 shadow-xl">
        <h3 className="text-xl sm:text-3xl font-heading text-[#F9C54D]">
          Mulai Belajar Bersama Kami
        </h3>
        <p className="text-sm sm:text-base text-[#EBE9DD]/90 max-w-xl mx-auto leading-relaxed">
          Tidak perlu menunggu punya gaji dua digit untuk belajar mengatur keuangan. Mulai dari yang kamu punya hari ini, pelajari caranya di kelas mikro Dompetin.
        </p>
        <div className="pt-2">
          <Link
            href="/kelas"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] active:scale-95 transition-all shadow-md"
          >
            Jelajahi Modul Belajar
          </Link>
        </div>
      </section>
    </div>
  );
}
