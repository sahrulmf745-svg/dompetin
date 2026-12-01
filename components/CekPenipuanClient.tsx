"use client";

import { useState } from "react";
import Link from "next/link";
import {
  daftarPertanyaanPenipuan,
  PilihanJawaban,
  PertanyaanPenipuan,
} from "@/data/cekPenipuan";

export default function CekPenipuanClient() {
  // Indeks pertanyaan aktif: 0 sampai 7 (pertanyaan 1 s/d 8), atau 8 (halaman hasil)
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Jawaban pengguna hanya disimpan di memori state komponen selama sesi, tidak disimpan ke mana pun
  const [userAnswers, setUserAnswers] = useState<Record<number, PilihanJawaban>>({});

  const totalQuestions = daftarPertanyaanPenipuan.length;
  const isFinished = currentStep >= totalQuestions;
  const currentQuestion = daftarPertanyaanPenipuan[currentStep];

  // Memilih jawaban
  const handleSelectAnswer = (jawaban: PilihanJawaban) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentStep]: jawaban,
    }));

    // Otomatis berpindah ke langkah berikutnya
    setCurrentStep((prev) => prev + 1);
  };

  // Kembali ke pertanyaan sebelumnya
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Ulangi penilaian dari awal
  const handleReset = () => {
    setUserAnswers({});
    setCurrentStep(0);
  };

  // Hitung jumlah jawaban berisiko dan evaluasi aturan OJK
  const riskyItems: { q: PertanyaanPenipuan; answer: PilihanJawaban }[] = [];
  daftarPertanyaanPenipuan.forEach((q, idx) => {
    const ans = userAnswers[idx];
    if (ans && q.jawabanBerisiko.includes(ans)) {
      riskyItems.push({ q, answer: ans });
    }
  });

  const skorRisiko = riskyItems.length;
  const isNo1Berisiko =
    userAnswers[0] === "Tidak" || userAnswers[0] === "Tidak tahu";

  // Penentuan Tingkat Risiko:
  // 0 - 2 = Rendah, 3 - 5 = Sedang, 6 - 8 = Tinggi.
  // Aturan tambahan: jika jawaban nomor 1 berisiko, hasil minimal Sedang.
  let tingkatRisiko: "Rendah" | "Sedang" | "Tinggi" = "Rendah";
  if (skorRisiko <= 2) {
    tingkatRisiko = isNo1Berisiko ? "Sedang" : "Rendah";
  } else if (skorRisiko <= 5) {
    tingkatRisiko = "Sedang";
  } else {
    tingkatRisiko = "Tinggi";
  }

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-10 sm:py-16 max-w-3xl mx-auto space-y-10 sm:space-y-12">
      {/* =========================================================================
          HEADER HALAMAN
          ========================================================================= */}
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <span>🛡️</span>
          <span>Edukasi Deteksi Bahaya Finansial</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-[#F9C54D] leading-tight">
          Cek Risiko Tawaran
        </h1>
        <p className="text-sm sm:text-base text-[#EBE9DD]/85 leading-relaxed">
          Alat bantu edukasi mandiri untuk menilai tingkat risiko tawaran pinjaman online atau investasi yang kamu temui. Jawabanmu tidak disimpan ke mana pun.
        </p>
      </section>

      {/* =========================================================================
          MODE 1: STEPPER PERTANYAAN (SATU PER LAYAR)
          ========================================================================= */}
      {!isFinished && currentQuestion && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Bar Indikator Progres & Tombol Kembali */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-2 -ml-2 py-2 text-xs sm:text-sm font-bold text-[#F9C54D] hover:underline disabled:opacity-30 disabled:no-underline disabled:cursor-not-allowed transition"
            >
              ← Kembali
            </button>

            <span className="text-xs sm:text-sm font-bold text-[#4AAF9D]">
              Pertanyaan {currentStep + 1} dari {totalQuestions}
            </span>
          </div>

          {/* Bilah Progres Bar */}
          <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-[#28C367] h-full transition-all duration-300"
              style={{
                width: `${((currentStep + 1) / totalQuestions) * 100}%`,
              }}
            />
          </div>

          {/* Kartu Pertanyaan Aktif */}
          <div className="bg-[#291d52] p-5 sm:p-10 rounded-3xl border-2 border-[#4AAF9D]/40 shadow-2xl space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#104B5B] text-[#F9C54D] border border-[#4AAF9D]/40 inline-block">
                Nomor {currentQuestion.id}
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading text-[#EBE9DD] leading-snug">
                {currentQuestion.pertanyaan}
              </h2>
              <p className="text-xs sm:text-sm text-[#EBE9DD]/75 leading-relaxed">
                {currentQuestion.penjelasanSingkat}
              </p>
            </div>

            {/* Pilihan Jawaban: Ya, Tidak, Tidak tahu */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4AAF9D] block">
                Pilih jawabanmu:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(["Ya", "Tidak", "Tidak tahu"] as PilihanJawaban[]).map((opsi) => {
                  const isSelected = userAnswers[currentStep] === opsi;
                  return (
                    <button
                      key={opsi}
                      type="button"
                      onClick={() => handleSelectAnswer(opsi)}
                      className={`min-h-[48px] p-4 rounded-2xl border font-bold text-sm sm:text-base transition-all duration-150 flex items-center justify-center gap-2 active:scale-95 ${
                        isSelected
                          ? "bg-[#28C367] border-[#28C367] text-white shadow-lg"
                          : "bg-[#1e153d] border-white/15 text-[#EBE9DD] hover:border-[#F9C54D] hover:bg-[#1e153d]/80"
                      }`}
                    >
                      <span>
                        {opsi === "Ya" ? "👍 Ya" : opsi === "Tidak" ? "👎 Tidak" : "🤷 Tidak tahu"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODE 2: HALAMAN HASIL PENILAIAN RISIKO
          ========================================================================= */}
      {isFinished && (
        <div className="space-y-8 animate-in zoom-in-95 duration-200">
          {/* Kartu Status Tingkat Risiko dengan Warna dan Ikon */}
          <div
            className={`p-6 sm:p-10 rounded-3xl border-2 shadow-2xl text-center space-y-4 ${
              tingkatRisiko === "Tinggi"
                ? "bg-red-500/15 border-red-500 text-[#EBE9DD]"
                : tingkatRisiko === "Sedang"
                ? "bg-[#F9C54D]/15 border-[#F9C54D] text-[#EBE9DD]"
                : "bg-[#28C367]/15 border-[#28C367] text-[#EBE9DD]"
            }`}
          >
            {/* Ikon Tingkat Risiko */}
            <div className="text-4xl sm:text-6xl animate-bounce">
              {tingkatRisiko === "Tinggi" ? "🚨" : tingkatRisiko === "Sedang" ? "⚠️" : "🛡️"}
            </div>

            <div className="space-y-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-black/25 text-[#EBE9DD] inline-block">
                Hasil Penilaian Mandiri
              </span>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-heading ${
                  tingkatRisiko === "Tinggi"
                    ? "text-red-400"
                    : tingkatRisiko === "Sedang"
                    ? "text-[#F9C54D]"
                    : "text-[#28C367]"
                }`}
              >
                {tingkatRisiko === "Tinggi" && "🚨 Tingkat Risiko: Tinggi"}
                {tingkatRisiko === "Sedang" && "⚠️ Tingkat Risiko: Sedang"}
                {tingkatRisiko === "Rendah" && "🟢 Tingkat Risiko: Rendah"}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#EBE9DD]/90 max-w-xl mx-auto leading-relaxed">
              {tingkatRisiko === "Tinggi" &&
                "Terdeteksi banyak sinyal bahaya serius. Sangat disarankan untuk segera menghentikan komunikasi dan menolak tawaran ini."}
              {tingkatRisiko === "Sedang" &&
                "Ditemukan beberapa indikasi yang perlu diwaspadai. Jangan langsung tergiur atau mentransfer uang sebelum memeriksa status resminya."}
              {tingkatRisiko === "Rendah" &&
                "Dari pertanyaan di atas, tidak ditemukan sinyal bahaya umum yang mencolok. Meski demikian, tetaplah berhati-hati."}
            </p>

            {/* Info Penyesuaian Aturan Nomor 1 */}
            {isNo1Berisiko && skorRisiko <= 2 && (
              <div className="p-3 rounded-xl bg-black/20 text-xs text-[#F9C54D] max-w-md mx-auto">
                💡 <strong>Catatan Khusus:</strong> Karena legalitas penyedia di OJK belum dapat dipastikan, hasil akhir disesuaikan minimal berada pada tingkat <strong>Sedang</strong>.
              </div>
            )}

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs sm:text-sm font-bold text-[#EBE9DD]">
                <span>📊 Skor Jawaban Berisiko:</span>
                <strong
                  className={`text-base ${
                    tingkatRisiko === "Tinggi"
                      ? "text-red-300"
                      : tingkatRisiko === "Sedang"
                      ? "text-[#F9C54D]"
                      : "text-[#28C367]"
                  }`}
                >
                  {skorRisiko} dari {totalQuestions}
                </strong>
              </span>
            </div>
          </div>

          {/* Rincian Penjelasan Setiap Jawaban yang Berisiko */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-heading text-[#F9C54D]">
              Penjelasan Sinyal Risiko yang Terdeteksi
            </h3>

            {riskyItems.length > 0 ? (
              <div className="space-y-3">
                {riskyItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-2xl bg-[#291d52] border border-white/10 space-y-2 shadow-md"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#F9C54D] bg-[#104B5B] px-2.5 py-1 rounded-lg border border-[#4AAF9D]/30">
                        Pertanyaan #{item.q.id}
                      </span>
                      <span className="text-xs font-bold text-red-300 bg-red-500/20 px-2.5 py-1 rounded-lg border border-red-500/30">
                        Jawabanmu: {item.answer}
                      </span>
                    </div>

                    <h4 className="font-heading text-base sm:text-lg text-[#EBE9DD]">
                      {item.q.pertanyaan}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#EBE9DD]/80 leading-relaxed pt-1">
                      {item.q.penjelasanBahaya}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-[#291d52] border border-white/10 text-center text-xs sm:text-sm text-[#EBE9DD]/80">
                ✅ Tidak ada jawaban berisiko yang terdeteksi dari 8 pertanyaan di atas.
              </div>
            )}
          </div>

          {/* Catatan Edukasi & Penafian (Disclaimer Wajib) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#104B5B] border border-[#F9C54D]/40 space-y-2 text-xs sm:text-sm text-[#EBE9DD] leading-relaxed">
            <div className="flex items-center gap-2 font-bold text-[#F9C54D]">
              <span className="text-lg">📌</span>
              <span>Catatan Penting untuk Kamu:</span>
            </div>
            <p className="text-[#EBE9DD]/90">
              Hasil Rendah bukan jaminan aman. Alat ini hanyalah alat bantu edukasi, bukan putusan hukum. Pastikan kamu selalu mengecek legalitas penyedia secara langsung lewat situs atau layanan kontak resmi OJK sebelum menyetujui transaksi atau mengirimkan uang apa pun.
            </p>
          </div>

          {/* Tombol Ulangi & Tautan Navigasi */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-sm text-white bg-[#28C367] hover:bg-[#24b05c] shadow-lg shadow-[#28C367]/25 active:scale-95 transition-all text-center"
            >
              🔄 Ulangi Penilaian
            </button>
            <Link
              href="/simulator"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-full font-bold text-sm text-[#F9C54D] border border-[#F9C54D]/40 hover:bg-[#F9C54D]/10 transition text-center"
            >
              Buka Simulator Keuangan →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
