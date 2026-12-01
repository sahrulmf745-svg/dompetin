import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kerja Sama & Kemitraan - Dompetin",
  description:
    "Berkolaborasi bersama Dompetin untuk memperluas edukasi dan literasi keuangan generasi muda Indonesia di kampus, perusahaan, dan komunitas.",
};

export default function KerjaSamaPage() {
  const pilarKerjaSama = [
    {
      judul: "Kampus & Perusahaan",
      subjudul: "Program Literasi & Pelatihan",
      deskripsi:
        "Workshop interaktif manajemen uang saku untuk mahasiswa dan kelas pengelolaan gaji perdana bagi karyawan baru perusahaan.",
      poin: [
        "Sesi interaktif daring atau tatap muka",
        "Materi terapan seputar budgeting & dana darurat",
        "Studi kasus nyata tanpa jargon perbankan yang kaku",
      ],
      ikon: "🏛️",
      warnaAksen: "border-[#4AAF9D]/40",
    },
    {
      judul: "Webinar Bersama Pakar",
      subjudul: "Kelas Khusus & Diskusi Terarah",
      deskripsi:
        "Kolaborasi edukasi bersama praktisi perencana keuangan (financial planner) independen untuk membahas topik-topik tematik yang relevan.",
      poin: [
        "Diskusi tanya jawab interaktif dua arah",
        "Edukasi perencanaan pajak pemula & asuransi",
        "Bebas promosi produk finansial terselubung",
      ],
      ikon: "🎙️",
      warnaAksen: "border-[#F9C54D]/40",
    },
    {
      judul: "Lembaga Berizin OJK",
      subjudul: "Sosialisasi Finansial Aman & Resmi",
      deskripsi:
        "Kemitraan bersama institusi finansial terdaftar dan diawasi oleh Otoritas Jasa Keuangan (OJK) untuk mengedukasi masyarakat.",
      poin: [
        "Kampanye waspada pinjol ilegal & investasi bodong",
        "Pengenalan produk tabungan dan investasi resmi",
        "Meningkatkan indeks inklusi finansial nasional",
      ],
      ikon: "🏛️",
      warnaAksen: "border-[#28C367]/40",
    },
  ];

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-10 sm:py-20 max-w-5xl mx-auto space-y-12 sm:space-y-24">
      {/* Header Halaman */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <span>🤝</span>
          <span>Bermitra untuk Indonesia Melek Finansial</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-[#F9C54D] leading-tight">
          Peluang Kemitraan &amp; Kerja Sama
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-[#EBE9DD]/85 leading-relaxed">
          Kami membuka pintu kolaborasi bersama institusi pendidikan, korporasi, komunitas anak muda, dan lembaga resmi untuk memperluas dampak literasi keuangan.
        </p>
      </section>

      {/* 3 Blok Bentuk Kerja Sama */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#4AAF9D]">
            Bentuk Kolaborasi
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading text-[#EBE9DD]">
            Tiga Jalur Kerja Sama Utama
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {pilarKerjaSama.map((blok, index) => (
            <div
              key={index}
              className={`bg-[#291d52] p-6 sm:p-8 rounded-3xl border ${blok.warnaAksen} flex flex-col justify-between shadow-xl space-y-6 hover:translate-y-[-4px] transition-transform duration-200`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl sm:text-3xl border border-white/10">
                  {blok.ikon}
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading text-[#F9C54D]">{blok.judul}</h3>
                  <p className="text-xs font-bold text-[#4AAF9D] mt-0.5">{blok.subjudul}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#EBE9DD]/80">
                  {blok.deskripsi}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2.5">
                {blok.poin.map((p, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#EBE9DD]/75">
                    <span className="text-[#28C367] font-bold">✓</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Formulir Kontak Kemitraan */}
      <section className="bg-[#291d52] p-6 sm:p-10 lg:p-12 rounded-3xl border-2 border-[#4AAF9D]/40 shadow-2xl space-y-6 sm:space-y-8">
        <div className="space-y-2 text-center sm:text-left">
          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#F9C54D]">
            Hubungi Tim Dompetin
          </span>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-heading text-[#EBE9DD]">
            Ajukan Rencana Kolaborasi
          </h2>
          <p className="text-sm sm:text-base text-[#EBE9DD]/80">
            Isi formulir singkat di bawah ini. Tim kami akan segera meninjau dan menghubungimu kembali.
          </p>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
