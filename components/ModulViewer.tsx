"use client";

import { useState } from "react";
import Link from "next/link";
import { Modul } from "@/data/modul";

export default function ModulViewer({ modul }: { modul: Modul }) {
  // State navigasi kartu materi
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  // State kuis
  // answers menyimpan indeks pilihan yang dipilih user untuk tiap soal: { [soalIndex]: pilihanIndex }
  const [userAnswers, setUserAnswers] = useState<{ [soalIndex: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const totalCards = modul.kartuMateri.length;
  const currentCard = modul.kartuMateri[currentCardIndex];

  // Navigasi kartu materi
  const handlePrevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };

  const handleNextCard = () => {
    if (currentCardIndex < totalCards - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  // Pilih jawaban kuis
  const handleSelectOption = (soalIndex: number, optionIndex: number) => {
    if (quizSubmitted) return; // Kunci setelah selesai jika diinginkan, atau izinkan ganti
    setUserAnswers((prev) => ({
      ...prev,
      [soalIndex]: optionIndex,
    }));
  };

  // Hitung skor kuis
  const answeredCount = Object.keys(userAnswers).length;
  const totalQuestions = modul.soalKuis.length;
  const correctCount = modul.soalKuis.reduce((acc, soal, idx) => {
    return userAnswers[idx] === soal.jawabanBenar ? acc + 1 : acc;
  }, 0);

  const handleFinishQuiz = () => {
    setQuizSubmitted(true);
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-12">
      {/* Tombol Kembali ke Daftar Kelas */}
      <div>
        <Link
          href="/kelas"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F9C54D] hover:underline"
        >
          ← Kembali ke Daftar Kelas
        </Link>
      </div>

      {/* Header Modul */}
      <div className="space-y-4 text-center sm:text-left border-b border-white/10 pb-8">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#104B5B] text-[#F9C54D] border border-[#4AAF9D]/40">
            Modul #{modul.nomor}
          </span>
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-[#EBE9DD]">
            Tingkat {modul.tingkat}
          </span>
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-[#4AAF9D]">
            ⏱️ {modul.waktuBaca}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-heading text-[#F9C54D] leading-tight">
          {modul.judul}
        </h1>
        <p className="text-sm sm:text-base text-[#EBE9DD]/85 leading-relaxed">
          {modul.ringkasan}
        </p>
      </div>

      {/* =========================================================================
          BAGIAN 1: KARTU MATERI GESER (SLIDER)
          ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#4AAF9D]">
            Materi Pembelajaran
          </span>
          <span className="text-xs sm:text-sm font-bold text-[#F9C54D]">
            Kartu {currentCardIndex + 1} dari {totalCards}
          </span>
        </div>

        {/* Indikator Progres Bar */}
        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
          <div
            className="bg-[#28C367] h-full transition-all duration-300"
            style={{ width: `${((currentCardIndex + 1) / totalCards) * 100}%` }}
          />
        </div>

        {/* Kartu Materi Aktif */}
        {currentCard && (
          <div className="bg-[#291d52] p-8 sm:p-12 rounded-3xl border-2 border-[#4AAF9D]/40 shadow-2xl space-y-6 min-h-[260px] flex flex-col justify-between transition-all">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-heading text-[#F9C54D]">
                {currentCard.judul}
              </h2>
              <p className="text-base sm:text-lg text-[#EBE9DD]/90 leading-relaxed">
                {currentCard.isi}
              </p>
            </div>

            {/* Tombol Geser: Sebelumnya & Berikutnya */}
            <div className="flex items-center justify-between pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={handlePrevCard}
                disabled={currentCardIndex === 0}
                className="px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm text-[#EBE9DD] bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                ← Sebelumnya
              </button>

              <div className="flex gap-1.5">
                {modul.kartuMateri.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentCardIndex(idx)}
                    aria-label={`Buka kartu ${idx + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      idx === currentCardIndex ? "bg-[#F9C54D] w-6" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextCard}
                disabled={currentCardIndex === totalCards - 1}
                className="px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm text-white bg-[#28C367] hover:bg-[#24b05c] disabled:opacity-30 disabled:cursor-not-allowed transition shadow-md"
              >
                Berikutnya →
              </button>
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          BAGIAN 2: KOTAK INGAT INI
          ========================================================================= */}
      {modul.ingatIni && (
        <section className="bg-[#104B5B] p-7 sm:p-9 rounded-3xl border-2 border-[#F9C54D]/50 shadow-xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💡</span>
            <h3 className="font-heading text-xl sm:text-2xl text-[#F9C54D]">
              Ingat Ini Baik-Baik
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#EBE9DD] leading-relaxed">
            {modul.ingatIni}
          </p>
        </section>
      )}

      {/* =========================================================================
          BAGIAN 3: KUIS PEMAHAMAN (3 SOAL)
          ========================================================================= */}
      {modul.soalKuis.length > 0 && (
        <section className="space-y-8 pt-4">
          <div className="space-y-2">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#4AAF9D]">
              Uji Pemahaman
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading text-[#F9C54D]">
              Kuis Cepat Modul 1
            </h2>
            <p className="text-xs sm:text-sm text-[#EBE9DD]/80">
              Pilih satu jawaban yang paling tepat. Penjelasan akan langsung muncul setelah kamu menjawab!
            </p>
          </div>

          <div className="space-y-8">
            {modul.soalKuis.map((soal, soalIdx) => {
              const selectedAnswer = userAnswers[soalIdx];
              const isAnswered = selectedAnswer !== undefined;
              const isCorrect = selectedAnswer === soal.jawabanBenar;

              return (
                <div
                  key={soalIdx}
                  className="bg-[#291d52] p-6 sm:p-8 rounded-3xl border border-white/10 space-y-5 shadow-lg"
                >
                  {/* Pertanyaan */}
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-xl bg-[#104B5B] text-[#F9C54D] font-heading flex items-center justify-center shrink-0 border border-white/10">
                      {soalIdx + 1}
                    </span>
                    <h3 className="font-heading text-lg sm:text-xl text-[#EBE9DD] leading-snug pt-0.5">
                      {soal.pertanyaan}
                    </h3>
                  </div>

                  {/* Pilihan Jawaban */}
                  <div className="space-y-2.5 pt-1">
                    {soal.pilihan.map((opsi, opsiIdx) => {
                      const isOptionSelected = selectedAnswer === opsiIdx;
                      const isOptionCorrect = opsiIdx === soal.jawabanBenar;

                      let buttonStyle = "bg-[#1e153d] border-white/10 text-[#EBE9DD] hover:border-[#F9C54D]/50";

                      if (isAnswered) {
                        if (isOptionCorrect) {
                          buttonStyle = "bg-[#28C367]/20 border-[#28C367] text-[#EBE9DD] font-semibold";
                        } else if (isOptionSelected && !isCorrect) {
                          buttonStyle = "bg-red-500/20 border-red-500 text-[#EBE9DD]";
                        } else {
                          buttonStyle = "bg-[#1e153d]/50 border-white/5 text-[#EBE9DD]/40";
                        }
                      }

                      return (
                        <button
                          key={opsiIdx}
                          type="button"
                          onClick={() => handleSelectOption(soalIdx, opsiIdx)}
                          className={`w-full text-left p-4 rounded-2xl border text-sm sm:text-base transition-all flex items-start gap-3 ${buttonStyle}`}
                        >
                          <span className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + opsiIdx)}
                          </span>
                          <span className="flex-1 leading-snug">{opsi}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Umpan Balik Jawaban & Penjelasan */}
                  {isAnswered && (
                    <div
                      className={`p-4 sm:p-5 rounded-2xl border text-xs sm:text-sm leading-relaxed animate-in fade-in duration-200 ${
                        isCorrect
                          ? "bg-[#28C367]/15 border-[#28C367]/40 text-[#EBE9DD]"
                          : "bg-[#F9C54D]/15 border-[#F9C54D]/40 text-[#EBE9DD]"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5 font-bold">
                        <span>{isCorrect ? "✅ Jawaban Kamu Benar!" : "⚠️ Belum Tepat, Ini Penjelasannya:"}</span>
                      </div>
                      <p className="text-[#EBE9DD]/90">{soal.penjelasan}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Kotak Hasil Akhir Kuis */}
          {answeredCount === totalQuestions && (
            <div className="bg-[#2b1f54] p-8 rounded-3xl border-2 border-[#28C367] text-center space-y-4 shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="text-4xl">🎉</div>
              <h3 className="text-2xl sm:text-3xl font-heading text-[#F9C54D]">
                Kuis Selesai!
              </h3>
              <p className="text-base sm:text-lg text-[#EBE9DD]">
                Skor Kamu: <strong className="text-[#28C367] font-bold text-xl">{correctCount}</strong> dari{" "}
                <strong className="text-xl font-bold">{totalQuestions}</strong> Soal Benar
              </p>
              <p className="text-xs sm:text-sm text-[#EBE9DD]/75 max-w-md mx-auto">
                {correctCount === totalQuestions
                  ? "Luar biasa! Kamu sudah memahami konsep perbedaan kebutuhan dan keinginan dengan sangat baik."
                  : "Bagus sekali sudah mencoba! Kamu bisa membaca ulang kartu materi dan mengulang kuis kapan saja."}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm text-[#F9C54D] border border-[#F9C54D]/40 hover:bg-[#F9C54D]/10 transition"
                >
                  Ulangi Kuis
                </button>
                <Link
                  href="/kelas"
                  className="px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm text-white bg-[#28C367] hover:bg-[#24b05c] transition shadow-md"
                >
                  Kembali ke Daftar Kelas
                </Link>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
