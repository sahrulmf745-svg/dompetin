"use client";

import { useState } from "react";
import Link from "next/link";
import {
  daftarTantangan,
  getDailyChallenge,
  getLocalDateString,
  formatTanggalIndonesia,
} from "@/data/tantangan";
import {
  getTantanganStatus,
  completeDailyTantangan,
  useIsMounted,
  DEFAULT_STATUS_TANTANGAN,
  StatusTantanganHariIni,
} from "@/lib/storage";

export default function TantanganClient() {
  const isMounted = useIsMounted();

  // Waktu perangkat lokal pengguna
  const now = isMounted ? new Date() : new Date(0);
  const todayDateStr = isMounted ? getLocalDateString(now) : "";
  const formattedDate = isMounted ? formatTanggalIndonesia(now) : "";
  const tantangan = isMounted ? getDailyChallenge(now) : daftarTantangan[0];

  // State override setelah pengguna mengeklik Tandai Selesai
  const [statusOverride, setStatusOverride] = useState<StatusTantanganHariIni | null>(null);
  const status = statusOverride ?? (isMounted ? getTantanganStatus(todayDateStr) : DEFAULT_STATUS_TANTANGAN);

  // State kuis (jika tantangan hari ini bertipe kuis)
  const [quizAnswers, setQuizAnswers] = useState<{ [soalIdx: number]: number }>({});

  // State checklist misi (jika tantangan hari ini bertipe misi)
  const [checklist, setChecklist] = useState<{ [stepIdx: number]: boolean }>({});

  // Feedback perayaan setelah menyelesaikan tantangan
  const [showCelebration, setShowCelebration] = useState(false);

  // Handler memilih opsi kuis
  const handleSelectQuizOption = (soalIdx: number, opsiIdx: number) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [soalIdx]: opsiIdx,
    }));
  };

  // Handler checklist langkah misi
  const handleToggleChecklist = (idx: number) => {
    setChecklist((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  // Handler tombol "Tandai Selesai"
  const handleMarkComplete = () => {
    if (status.isCompletedToday) return;

    const updated = completeDailyTantangan(todayDateStr, tantangan.poin);
    setStatusOverride(updated);
    setShowCelebration(true);
  };

  const isQuiz = tantangan.tipe === "kuis";
  const totalQuestions = tantangan.soalKuis ? tantangan.soalKuis.length : 0;
  const answeredCount = Object.keys(quizAnswers).length;
  const isQuizReadyToComplete = isQuiz ? answeredCount === totalQuestions : true;

  const quizCorrectCount = isQuiz && tantangan.soalKuis
    ? tantangan.soalKuis.reduce((acc, soal, idx) => {
        return quizAnswers[idx] === soal.jawabanBenar ? acc + 1 : acc;
      }, 0)
    : 0;

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-10 sm:py-16 max-w-4xl mx-auto space-y-10 sm:space-y-12">
      {/* =========================================================================
          HEADER HALAMAN
          ========================================================================= */}
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <span>🔥</span>
          <span>Tantangan Finansial Harian</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-[#F9C54D] leading-tight">
          Tantangan Harian
        </h1>
        <p className="text-sm sm:text-base text-[#EBE9DD]/85 leading-relaxed">
          Bangun kebiasaan finansial sehat hanya dengan 2 menit sehari. Selesaikan satu tantangan setiap hari untuk menjaga streak dan kumpulkan poinmu!
        </p>
      </section>

      {/* =========================================================================
          PAPAN STATISTIK (STREAK, POIN, TANGGAL)
          ========================================================================= */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Kartu Streak */}
        <div className="bg-[#291d52] p-5 sm:p-6 rounded-3xl border-2 border-[#4AAF9D]/30 shadow-lg flex items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl sm:text-3xl shrink-0 border border-[#4AAF9D]/40 shadow-inner">
            🔥
          </div>
          <div className="space-y-1 min-w-0">
            <span className="text-xs uppercase font-bold tracking-wider text-[#4AAF9D]">
              Streak Beruntun
            </span>
            {!isMounted ? (
              <div className="h-7 w-20 bg-white/10 rounded animate-pulse my-1" />
            ) : (
              <p className="text-xl sm:text-2xl lg:text-3xl font-heading text-[#F9C54D]">
                {status.streak}{" "}
                <span className="text-sm font-sans font-bold text-[#EBE9DD]/70">
                  Hari
                </span>
              </p>
            )}
            <p className="text-xs text-[#EBE9DD]/65 truncate">
              {!isMounted
                ? "Memuat..."
                : status.isCompletedToday
                ? "Aktif hari ini! ✨"
                : status.streak > 0
                ? "Selesaikan hari ini!"
                : "Mulai streak hari ini!"}
            </p>
          </div>
        </div>

        {/* Kartu Total Poin */}
        <div className="bg-[#291d52] p-5 sm:p-6 rounded-3xl border-2 border-[#4AAF9D]/30 shadow-lg flex items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl sm:text-3xl shrink-0 border border-[#4AAF9D]/40 shadow-inner">
            ⭐
          </div>
          <div className="space-y-1 min-w-0">
            <span className="text-xs uppercase font-bold tracking-wider text-[#4AAF9D]">
              Total Poin
            </span>
            {!isMounted ? (
              <div className="h-7 w-20 bg-white/10 rounded animate-pulse my-1" />
            ) : (
              <p className="text-xl sm:text-2xl lg:text-3xl font-heading text-[#28C367]">
                {status.totalPoints}{" "}
                <span className="text-sm font-sans font-bold text-[#EBE9DD]/70">
                  Poin
                </span>
              </p>
            )}
            <p className="text-xs text-[#EBE9DD]/65">+{tantangan.poin} poin per tantangan</p>
          </div>
        </div>

        {/* Kartu Tanggal Hari Ini */}
        <div className="bg-[#291d52] p-5 sm:p-6 rounded-3xl border-2 border-[#4AAF9D]/30 shadow-lg flex items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#104B5B] flex items-center justify-center text-2xl sm:text-3xl shrink-0 border border-[#4AAF9D]/40 shadow-inner">
            📅
          </div>
          <div className="space-y-1 min-w-0">
            <span className="text-xs uppercase font-bold tracking-wider text-[#4AAF9D]">
              Tanggal Perangkat
            </span>
            {!isMounted ? (
              <div className="h-7 w-28 bg-white/10 rounded animate-pulse my-1" />
            ) : (
              <p className="text-base sm:text-lg font-heading text-[#EBE9DD] truncate">
                {formattedDate || "Hari Ini"}
              </p>
            )}
            <p className="text-xs text-[#EBE9DD]/65">
              {!isMounted
                ? "Memuat..."
                : `Tantangan #${tantangan.nomorHari} dari 7`}
            </p>
          </div>
        </div>
      </section>

      {/* Info jika streak baru saja ter-reset karena hari terlewat */}
      {isMounted && status.streakMissed && !status.isCompletedToday && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#104B5B] border border-[#F9C54D]/40 text-xs sm:text-sm text-[#EBE9DD] flex items-start gap-3 animate-in fade-in">
          <span className="text-xl shrink-0">💡</span>
          <div>
            <strong className="text-[#F9C54D] block mb-0.5">
              Ada hari yang sempat terlewat!
            </strong>
            <span>
              Streak kembali ke 0. Tapi tidak apa-apa, kamu bisa mulai kembali kebiasaan baikmu hari ini dan nyalakan streak barumu sekarang!
            </span>
          </div>
        </div>
      )}

      {/* =========================================================================
          BANNER PERAYAAN PENYELESAIAN (SETELAH KLIK SELESAI)
          ========================================================================= */}
      {showCelebration && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#28C367]/15 border-2 border-[#28C367] text-center space-y-3 shadow-2xl animate-in zoom-in-95 duration-200">
          <div className="text-4xl sm:text-5xl animate-bounce">🎉</div>
          <h2 className="text-xl sm:text-3xl font-heading text-[#F9C54D]">
            Tantangan Hari Ini Selesai!
          </h2>
          <p className="text-sm sm:text-base text-[#EBE9DD] max-w-lg mx-auto">
            Hebat! Kamu mendapatkan <strong className="text-[#28C367]">+{tantangan.poin} Poin</strong> dan streak-mu kini berjalan{" "}
            <strong className="text-[#F9C54D]">{status.streak} Hari Berturut-turut</strong>.
          </p>
          <p className="text-xs text-[#EBE9DD]/70">
            Tantangan berikutnya akan berganti otomatis besok mengikuti tanggal perangkatmu. Sampai jumpa besok!
          </p>
        </div>
      )}

      {/* =========================================================================
          KARTU TANTANGAN HARI INI
          ========================================================================= */}
      <section className="bg-[#291d52] p-5 sm:p-8 lg:p-10 rounded-3xl border-2 border-[#28C367] shadow-2xl space-y-6 sm:space-y-8">
        {/* Placeholder saat membaca localStorage */}
        {!isMounted ? (
          <div className="space-y-6 animate-pulse">
            <div className="h-6 w-48 bg-white/10 rounded-full" />
            <div className="h-10 w-3/4 bg-white/10 rounded-xl" />
            <div className="h-20 w-full bg-white/10 rounded-2xl" />
            <div className="h-12 w-44 bg-white/10 rounded-full" />
          </div>
        ) : (
          <>
            {/* Header Tantangan */}
            <div className="space-y-4 border-b border-white/10 pb-5 sm:pb-6">
              <div className="flex items-center justify-between gap-2.5 sm:gap-3 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#104B5B] text-[#F9C54D] border border-[#4AAF9D]/40">
                    Hari {tantangan.namaHari}
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#4AAF9D]">
                    {tantangan.tipe === "misi" ? "🎯 Misi Praktis" : "📝 Kuis 3 Soal"}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F9C54D]/20 text-[#F9C54D] border border-[#F9C54D]/40">
                    +{tantangan.poin} Poin
                  </span>
                  {status.isCompletedToday && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#28C367] text-white flex items-center gap-1 shadow-sm">
                      <span>✓</span> Selesai Hari Ini
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4 pt-1">
                <span className="text-3xl sm:text-5xl shrink-0 p-2 sm:p-2.5 rounded-2xl bg-[#104B5B] border border-[#4AAF9D]/40">
                  {tantangan.ikon}
                </span>
                <div className="space-y-1.5 min-w-0 flex-1">
                  <h2 className="text-xl sm:text-3xl lg:text-4xl font-heading text-[#F9C54D] leading-tight">
                    {tantangan.judul}
                  </h2>
                  <p className="text-sm sm:text-base text-[#EBE9DD]/85 leading-relaxed">
                    {tantangan.deskripsi}
                  </p>
                </div>
              </div>
            </div>

            {/* Konten Spesifik: Misi atau Kuis */}
            {tantangan.tipe === "misi" && tantangan.langkahMisi && (
              <div className="space-y-4 sm:space-y-5">
                <div className="space-y-1">
                  <h3 className="font-heading text-base sm:text-xl text-[#EBE9DD]">
                    Langkah Misi Hari Ini:
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EBE9DD]/75">
                    Lakukan langkah sederhana di bawah ini, lalu klik tombol Tandai Selesai.
                  </p>
                </div>

                <div className="space-y-3">
                  {tantangan.langkahMisi.map((langkah, idx) => {
                    const isChecked = Boolean(checklist[idx]);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleToggleChecklist(idx)}
                        className={`w-full min-h-[48px] text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start gap-3.5 ${
                          isChecked
                            ? "bg-[#28C367]/15 border-[#28C367] text-[#EBE9DD]"
                            : "bg-[#1e153d] border-white/10 hover:border-white/20 text-[#EBE9DD]"
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors mt-0.5 ${
                            isChecked
                              ? "bg-[#28C367] text-white"
                              : "bg-white/10 text-[#EBE9DD]/60"
                          }`}
                        >
                          {isChecked ? "✓" : idx + 1}
                        </span>
                        <span className={`flex-1 min-w-0 break-words text-sm sm:text-base leading-relaxed ${isChecked ? "line-through text-[#EBE9DD]/70" : ""}`}>
                          {langkah}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {tantangan.tipe === "kuis" && tantangan.soalKuis && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-1">
                  <h3 className="font-heading text-base sm:text-xl text-[#EBE9DD]">
                    Pertanyaan Kuis ({answeredCount}/{totalQuestions} Terjawab):
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EBE9DD]/75">
                    Pilih satu jawaban yang paling tepat. Penjelasan akan langsung tampil!
                  </p>
                </div>

                <div className="space-y-5 sm:space-y-6">
                  {tantangan.soalKuis.map((soal, soalIdx) => {
                    const selectedAnswer = quizAnswers[soalIdx];
                    const isAnswered = selectedAnswer !== undefined;
                    const isCorrect = selectedAnswer === soal.jawabanBenar;

                    return (
                      <div
                        key={soalIdx}
                        className="bg-[#1e153d] p-4 sm:p-7 rounded-2xl border border-white/10 space-y-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="w-7 h-7 rounded-lg bg-[#104B5B] text-[#F9C54D] font-heading flex items-center justify-center shrink-0 text-sm">
                            {soalIdx + 1}
                          </span>
                          <h4 className="font-heading text-base sm:text-lg text-[#EBE9DD] leading-snug pt-0.5 min-w-0 flex-1">
                            {soal.pertanyaan}
                          </h4>
                        </div>

                        <div className="space-y-2.5 pt-1">
                          {soal.pilihan.map((opsi, opsiIdx) => {
                            const isOptionSelected = selectedAnswer === opsiIdx;
                            const isOptionCorrect = opsiIdx === soal.jawabanBenar;

                            let buttonStyle = "bg-[#291d52] border-white/10 hover:border-[#F9C54D]/50 text-[#EBE9DD]";

                            if (isAnswered) {
                              if (isOptionCorrect) {
                                buttonStyle = "bg-[#28C367]/20 border-[#28C367] text-[#EBE9DD] font-semibold";
                              } else if (isOptionSelected && !isCorrect) {
                                buttonStyle = "bg-red-500/20 border-red-500 text-[#EBE9DD]";
                              } else {
                                buttonStyle = "bg-[#291d52]/40 border-white/5 text-[#EBE9DD]/40";
                              }
                            }

                            return (
                              <button
                                key={opsiIdx}
                                type="button"
                                onClick={() => handleSelectQuizOption(soalIdx, opsiIdx)}
                                className={`w-full min-h-[48px] text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-2.5 ${buttonStyle}`}
                              >
                                <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                                  {String.fromCharCode(65 + opsiIdx)}
                                </span>
                                <span className="flex-1 min-w-0 break-words leading-snug">{opsi}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Penjelasan */}
                        {isAnswered && (
                          <div
                            className={`p-3.5 sm:p-4 rounded-xl border text-xs leading-relaxed animate-in fade-in ${
                              isCorrect
                                ? "bg-[#28C367]/15 border-[#28C367]/40 text-[#EBE9DD]"
                                : "bg-[#F9C54D]/15 border-[#F9C54D]/40 text-[#EBE9DD]"
                            }`}
                          >
                            <span className="font-bold block mb-1">
                              {isCorrect ? "✅ Benar!" : "💡 Penjelasan Jawaban:"}
                            </span>
                            <p className="text-[#EBE9DD]/90">{soal.penjelasan}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Ringkasan Skor Kuis */}
                {answeredCount === totalQuestions && (
                  <div className="p-4 rounded-2xl bg-[#104B5B] border border-[#4AAF9D]/40 text-center text-xs sm:text-sm">
                    <span>Hasil Kuis: </span>
                    <strong className="text-[#28C367]">{quizCorrectCount}</strong> dari{" "}
                    <strong>{totalQuestions}</strong> Soal Benar
                  </div>
                )}
              </div>
            )}

            {/* =========================================================================
                TOMBOL TANDAI SELESAI
                ========================================================================= */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#EBE9DD]/70 text-center sm:text-left">
                {status.isCompletedToday ? (
                  <span>✅ Kamu sudah menyelesaikan tantangan hari ini. Kembali lagi besok ya!</span>
                ) : isQuiz && !isQuizReadyToComplete ? (
                  <span>Jawab semua 3 pertanyaan di atas untuk menandai selesai.</span>
                ) : (
                  <span>Klik tombol di sebelah kanan untuk menyimpan progres ke browser.</span>
                )}
              </div>

              {status.isCompletedToday ? (
                <button
                  type="button"
                  disabled
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-full font-bold text-sm text-white bg-[#28C367]/60 cursor-not-allowed shadow-md"
                >
                  <span>✓</span> Selesai Hari Ini (+{tantangan.poin} Poin)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleMarkComplete}
                  disabled={!isQuizReadyToComplete}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-[#28C367]/25 hover:shadow-[#28C367]/40 active:scale-95 transition-all"
                >
                  <span>Tandai Selesai</span>
                  <span className="px-2 py-0.5 rounded-full bg-black/20 text-xs text-[#F9C54D]">
                    +{tantangan.poin} Poin
                  </span>
                </button>
              )}
            </div>
          </>
        )}
      </section>

      {/* =========================================================================
          DAFTAR 7 TANTANGAN MINGGUAN (JADWAL BERPUTAR)
          ========================================================================= */}
      <section className="space-y-4 pt-4">
        <div className="space-y-1">
          <h3 className="font-heading text-lg sm:text-2xl text-[#F9C54D]">
            Jadwal 7 Tantangan Mingguan
          </h3>
          <p className="text-xs sm:text-sm text-[#EBE9DD]/80">
            Tantangan berganti otomatis setiap hari mengikuti tanggal perangkatmu:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {daftarTantangan.map((t) => {
            const isToday = isMounted && t.nomorHari === tantangan.nomorHari;
            return (
              <div
                key={t.id}
                className={`p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                  isToday
                    ? "bg-[#104B5B] border-[#28C367] shadow-md"
                    : "bg-[#291d52]/60 border-white/5 opacity-80"
                }`}
              >
                <span className="text-2xl shrink-0">{t.ikon}</span>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#F9C54D]">
                      {t.namaHari}
                    </span>
                    {isToday && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#28C367] text-white">
                        Hari Ini
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#EBE9DD] leading-snug line-clamp-1">
                    {t.judul}
                  </h4>
                  <p className="text-[11px] text-[#EBE9DD]/65 line-clamp-2">
                    {t.ringkasan}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tombol kembali atau ke kelas */}
      <section className="text-center pt-4">
        <Link
          href="/kelas"
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#F9C54D] hover:underline"
        >
          Lihat Modul Belajar di Kelas Mikro →
        </Link>
      </section>
    </div>
  );
}
