"use client";

import Link from "next/link";
import { Modul } from "@/data/modul";
import { getSemuaModulProgress, useIsMounted } from "@/lib/storage";

export default function KelasModulList({
  daftarModul,
}: {
  daftarModul: Modul[];
}) {
  const isMounted = useIsMounted();
  const progressMap = isMounted ? getSemuaModulProgress() : {};

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
      {daftarModul.map((modul) => {
        const isAvailable = modul.status === "tersedia";

        if (isAvailable) {
          const modulProgress = progressMap[modul.slug];
          const isCompleted = isMounted && Boolean(modulProgress?.selesai);

          return (
            <Link
              key={modul.slug}
              href={`/kelas/${modul.slug}`}
              className={`group bg-[#291d52] p-5 sm:p-8 rounded-3xl border-2 flex flex-col justify-between shadow-xl space-y-5 sm:space-y-6 transition-all duration-200 hover:-translate-y-1 min-h-[44px] ${
                isCompleted
                  ? "border-[#28C367] hover:border-[#F9C54D]"
                  : "border-[#4AAF9D]/40 hover:border-[#F9C54D]"
              }`}
            >
              <div className="space-y-3.5 sm:space-y-4">
                {/* Baris Status & Nomor Modul */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#104B5B] text-[#F9C54D] border border-[#4AAF9D]/40">
                    Modul #{modul.nomor}
                  </span>

                  {/* Placeholder selagi data localStorage dibaca di client */}
                  {!isMounted ? (
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-20 rounded-full bg-white/10 animate-pulse" />
                    </div>
                  ) : isCompleted ? (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#28C367] text-white inline-flex items-center gap-1 shadow-sm">
                        <span>✓</span> Selesai
                      </span>
                      {modulProgress && modulProgress.totalSoal > 0 && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#F9C54D]/20 text-[#F9C54D] border border-[#F9C54D]/40">
                          Skor: {modulProgress.skorTerbaik}/{modulProgress.totalSoal}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#28C367]/20 text-[#28C367] border border-[#28C367]/40">
                      Tersedia
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-heading text-[#EBE9DD] group-hover:text-[#F9C54D] transition-colors leading-snug">
                  {modul.judul}
                </h2>

                <p className="text-sm leading-relaxed text-[#EBE9DD]/80">
                  {modul.ringkasan}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-[#EBE9DD]/60">
                  <span>Tingkat {modul.tingkat}</span>
                  <span>•</span>
                  <span>⏱️ {modul.waktuBaca}</span>
                </div>
                <span className="text-xs font-bold text-[#28C367] group-hover:text-[#F9C54D] inline-flex items-center gap-1 transition-colors">
                  {!isMounted
                    ? "Buka Modul →"
                    : isCompleted
                    ? "Pelajari Lagi →"
                    : "Mulai Belajar →"}
                </span>
              </div>
            </Link>
          );
        }

        // Kartu Segera Hadir (belum tersedia)
        return (
          <div
            key={modul.slug}
            className="bg-[#241a47] p-5 sm:p-8 rounded-3xl border border-white/5 opacity-75 flex flex-col justify-between space-y-5 sm:space-y-6 cursor-not-allowed select-none"
          >
            <div className="space-y-3.5 sm:space-y-4">
              {/* Label Atas */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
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

            <div className="border-t border-white/5 pt-4 flex flex-wrap items-center justify-between gap-2">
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
  );
}
