"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * Format angka ke mata uang Rupiah Indonesia (contoh: Rp 1.500.000).
 * Menggunakan pemisah ribuan titik (.) tanpa desimal.
 */
export function formatRupiah(value: number): string {
  if (isNaN(value) || !isFinite(value)) return "Rp 0";
  const num = Math.round(Math.abs(value));
  const parts = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const sign = value < 0 ? "-" : "";
  return `${sign}Rp ${parts}`;
}

export default function SimulatorClient() {
  const [activeTab, setActiveTab] = useState<"anggaran" | "darurat">("anggaran");

  /* =========================================================================
     STATE ALAT 1: ANGGARAN BULANAN (50/30/20)
     ========================================================================= */
  const [pemasukanInput, setPemasukanInput] = useState<string>("5000000");
  const [kebutuhanPct, setKebutuhanPct] = useState<number>(50);
  const [keinginanPct, setKeinginanPct] = useState<number>(30);
  const [tabunganPct, setTabunganPct] = useState<number>(20);

  // Validasi Pemasukan
  const pemasukanNum = Number(pemasukanInput);
  const isPemasukanEmpty = pemasukanInput.trim() === "";
  const isPemasukanNegative = !isPemasukanEmpty && pemasukanNum < 0;
  const isPemasukanValid = !isPemasukanEmpty && !isNaN(pemasukanNum) && pemasukanNum >= 0;

  // Total Persentase
  const totalPersen = kebutuhanPct + keinginanPct + tabunganPct;
  const isPersenPas = totalPersen === 100;

  // Hitung Rupiah Tiap Pos
  const nominalKebutuhan = isPemasukanValid ? (pemasukanNum * kebutuhanPct) / 100 : 0;
  const nominalKeinginan = isPemasukanValid ? (pemasukanNum * keinginanPct) / 100 : 0;
  const nominalTabungan = isPemasukanValid ? (pemasukanNum * tabunganPct) / 100 : 0;

  // Reset ke 50/30/20
  const handleResetPersen = () => {
    setKebutuhanPct(50);
    setKeinginanPct(30);
    setTabunganPct(20);
  };

  /* =========================================================================
     STATE ALAT 2: DANA DARURAT
     ========================================================================= */
  const [pengeluaranInput, setPengeluaranInput] = useState<string>("3500000");
  const [targetBulanInput, setTargetBulanInput] = useState<string>("6");
  const [tabunganAdaInput, setTabunganAdaInput] = useState<string>("2000000");
  const [setoranBulananInput, setSetoranBulananInput] = useState<string>("500000");

  // Validasi Input Dana Darurat
  const pengeluaranNum = Number(pengeluaranInput);
  const isPengeluaranEmpty = pengeluaranInput.trim() === "";
  const isPengeluaranNegative = !isPengeluaranEmpty && pengeluaranNum < 0;
  const isPengeluaranValid = !isPengeluaranEmpty && !isNaN(pengeluaranNum) && pengeluaranNum >= 0;

  const targetBulanNum = Number(targetBulanInput);
  const isTargetBulanEmpty = targetBulanInput.trim() === "";
  const isTargetBulanNegative = !isTargetBulanEmpty && targetBulanNum <= 0;
  const isTargetBulanValid = !isTargetBulanEmpty && !isNaN(targetBulanNum) && targetBulanNum > 0;

  const tabunganAdaNum = Number(tabunganAdaInput);
  const isTabunganAdaEmpty = tabunganAdaInput.trim() === "";
  const isTabunganAdaNegative = !isTabunganAdaEmpty && tabunganAdaNum < 0;
  const isTabunganAdaValid = !isTabunganAdaEmpty && !isNaN(tabunganAdaNum) && tabunganAdaNum >= 0;

  const setoranBulananNum = Number(setoranBulananInput);
  const isSetoranBulananEmpty = setoranBulananInput.trim() === "";
  const isSetoranBulananNegative = !isSetoranBulananEmpty && setoranBulananNum < 0;
  const isSetoranBulananValid = !isSetoranBulananEmpty && !isNaN(setoranBulananNum) && setoranBulananNum >= 0;

  // Hitung Hasil Dana Darurat
  const isDanaDaruratValid =
    isPengeluaranValid && isTargetBulanValid && isTabunganAdaValid && isSetoranBulananValid;

  const totalTargetDarurat = isDanaDaruratValid ? pengeluaranNum * targetBulanNum : 0;
  const kekuranganDarurat = isDanaDaruratValid ? Math.max(0, totalTargetDarurat - tabunganAdaNum) : 0;

  // Lama menabung dibulatkan ke atas
  const lamaMenabungBulan =
    isDanaDaruratValid && setoranBulananNum > 0 && kekuranganDarurat > 0
      ? Math.ceil(kekuranganDarurat / setoranBulananNum)
      : 0;

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-10 sm:py-16 max-w-4xl mx-auto space-y-10 sm:space-y-12">
      {/* =========================================================================
          HEADER HALAMAN
          ========================================================================= */}
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <span>🧮</span>
          <span>Simulator Finansial Praktis</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-[#F9C54D] leading-tight">
          Simulator Keuangan
        </h1>
        <p className="text-sm sm:text-base text-[#EBE9DD]/85 leading-relaxed">
          Gunakan dua kalkulator sederhana di bawah untuk merancang pembagian anggaran bulanan dan menghitung target dana daruratmu dengan jujur dan transparan.
        </p>
      </section>

      {/* =========================================================================
          TAB NAVIGASI
          ========================================================================= */}
      <div className="flex justify-center">
        <div className="inline-flex p-1.5 rounded-2xl bg-[#241a47] border border-white/10 max-w-md w-full gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("anggaran")}
            className={`flex-1 min-h-[44px] py-2.5 sm:py-3 px-2.5 sm:px-4 rounded-xl font-bold text-xs sm:text-sm transition-all text-center ${
              activeTab === "anggaran"
                ? "bg-[#28C367] text-white shadow-lg shadow-[#28C367]/25"
                : "text-[#EBE9DD]/70 hover:text-[#EBE9DD] hover:bg-white/5"
            }`}
          >
            📊 Anggaran Bulanan
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("darurat")}
            className={`flex-1 min-h-[44px] py-2.5 sm:py-3 px-2.5 sm:px-4 rounded-xl font-bold text-xs sm:text-sm transition-all text-center ${
              activeTab === "darurat"
                ? "bg-[#28C367] text-white shadow-lg shadow-[#28C367]/25"
                : "text-[#EBE9DD]/70 hover:text-[#EBE9DD] hover:bg-white/5"
            }`}
          >
            🛡️ Dana Darurat
          </button>
        </div>
      </div>

      {/* =========================================================================
          TAB 1: SIMULATOR ANGGARAN BULANAN (50/30/20)
          ========================================================================= */}
      {activeTab === "anggaran" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="bg-[#291d52] p-5 sm:p-9 rounded-3xl border border-white/10 shadow-2xl space-y-7 sm:space-y-8">
            {/* Input Pemasukan */}
            <div className="space-y-3">
              <label htmlFor="pemasukan" className="block text-sm sm:text-base font-bold text-[#EBE9DD]">
                Pemasukan Bulanan Bersihmu:
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#4AAF9D]">
                  Rp
                </span>
                <input
                  id="pemasukan"
                  type="number"
                  min="0"
                  value={pemasukanInput}
                  onChange={(e) => setPemasukanInput(e.target.value)}
                  placeholder="Contoh: 5000000"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#1e153d] border text-[#EBE9DD] font-semibold text-base sm:text-lg outline-none transition focus:border-[#F9C54D] ${
                    isPemasukanEmpty || isPemasukanNegative
                      ? "border-red-400"
                      : "border-white/15"
                  }`}
                />
              </div>

              {/* Pesan Ramah Validasi */}
              {isPemasukanEmpty && (
                <p className="text-xs text-red-300 flex items-center gap-1.5 animate-in fade-in">
                  <span>⚠️</span> Kolom pemasukan belum diisi. Masukkan nominal uangmu ya!
                </p>
              )}
              {isPemasukanNegative && (
                <p className="text-xs text-red-300 flex items-center gap-1.5 animate-in fade-in">
                  <span>⚠️</span> Pemasukan tidak boleh bernilai negatif ya!
                </p>
              )}

              {/* Tombol Cepat Pemasukan */}
              <div className="flex items-center gap-2 flex-wrap pt-1">
                <span className="text-xs text-[#EBE9DD]/60 w-full sm:w-auto">Pilihan cepat:</span>
                {[2000000, 3500000, 5000000, 10000000].map((nominal) => (
                  <button
                    key={nominal}
                    type="button"
                    onClick={() => setPemasukanInput(nominal.toString())}
                    className="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-[#F9C54D]/20 hover:text-[#F9C54D] border border-white/10 transition"
                  >
                    {formatRupiah(nominal)}
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 3 Pos Anggaran */}
            <div className="space-y-5 sm:space-y-6 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-heading text-[#F9C54D]">
                    Atur Persentase Tiap Pos
                  </h3>
                  <p className="text-xs text-[#EBE9DD]/75">
                    Geser slider untuk menyesuaikan proporsi kebutuhan, keinginan, dan tabunganmu.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetPersen}
                  className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-bold bg-[#104B5B] text-[#F9C54D] border border-[#4AAF9D]/40 hover:bg-[#4AAF9D]/20 transition"
                >
                  Kembalikan ke 50/30/20
                </button>
              </div>

              {/* Peringatan jika total persen bukan 100 */}
              {!isPersenPas && (
                <div
                  className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed animate-in fade-in ${
                    totalPersen > 100
                      ? "bg-red-500/15 border-red-500/40 text-[#EBE9DD]"
                      : "bg-[#F9C54D]/15 border-[#F9C54D]/40 text-[#EBE9DD]"
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold mb-0.5">
                    <span>⚠️</span>
                    <span>Total Persentase: {totalPersen}% (Belum Pas 100%)</span>
                  </div>
                  <p className="text-[#EBE9DD]/90">
                    {totalPersen > 100
                      ? `Kelebihan ${totalPersen - 100}%. Silakan kurangi salah satu pos agar total alokasi pas 100% ya!`
                      : `Masih tersisa ${100 - totalPersen}% yang belum dialokasikan. Tambahkan ke salah satu pos agar pas 100% ya!`}
                  </p>
                </div>
              )}

              {isPersenPas && (
                <div className="p-3 rounded-xl bg-[#28C367]/15 border border-[#28C367]/40 text-xs text-[#28C367] font-bold flex items-center gap-2">
                  <span>✓</span> Total Persentase: 100% (Sudah pas dan seimbang!)
                </div>
              )}

              {/* Slider 1: Kebutuhan */}
              <div className="space-y-1.5 p-4 rounded-2xl bg-[#1e153d] border border-white/5">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-bold text-[#4AAF9D] flex items-center gap-1.5">
                    <span>🛒</span> Pos Kebutuhan Pokok
                  </span>
                  <span className="font-heading text-lg text-[#4AAF9D] shrink-0">{kebutuhanPct}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={kebutuhanPct}
                  onChange={(e) => setKebutuhanPct(Number(e.target.value))}
                  aria-label="Persentase pos kebutuhan pokok"
                  className="w-full min-h-[44px] accent-[#4AAF9D] cursor-pointer"
                />
                <p className="text-[11px] text-[#EBE9DD]/60">
                  Contoh: makanan pokok, kos/kontrakan, transportasi, pulsa kerja, dan obat.
                </p>
              </div>

              {/* Slider 2: Keinginan */}
              <div className="space-y-1.5 p-4 rounded-2xl bg-[#1e153d] border border-white/5">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-bold text-[#F9C54D] flex items-center gap-1.5">
                    <span>☕</span> Pos Keinginan &amp; Hiburan
                  </span>
                  <span className="font-heading text-lg text-[#F9C54D] shrink-0">{keinginanPct}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={keinginanPct}
                  onChange={(e) => setKeinginanPct(Number(e.target.value))}
                  aria-label="Persentase pos keinginan dan hiburan"
                  className="w-full min-h-[44px] accent-[#F9C54D] cursor-pointer"
                />
                <p className="text-[11px] text-[#EBE9DD]/60">
                  Contoh: ngopi santai, langganan streaming, baju baru, atau jajan akhir pekan.
                </p>
              </div>

              {/* Slider 3: Tabungan */}
              <div className="space-y-1.5 p-4 rounded-2xl bg-[#1e153d] border border-white/5">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-bold text-[#28C367] flex items-center gap-1.5">
                    <span>💰</span> Pos Tabungan &amp; Masa Depan
                  </span>
                  <span className="font-heading text-lg text-[#28C367] shrink-0">{tabunganPct}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={tabunganPct}
                  onChange={(e) => setTabunganPct(Number(e.target.value))}
                  aria-label="Persentase pos tabungan dan masa depan"
                  className="w-full min-h-[44px] accent-[#28C367] cursor-pointer"
                />
                <p className="text-[11px] text-[#EBE9DD]/60">
                  Contoh: dana darurat, tabungan tujuan masa depan, atau dana cadangan.
                </p>
              </div>
            </div>

            {/* HASIL ALOKASI DAN GRAFIK DONAT */}
            <div className="pt-6 border-t border-white/10 space-y-6">
              <h3 className="text-lg sm:text-2xl font-heading text-[#F9C54D]">
                Hasil Alokasi Anggaran Bulanan
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 items-center">
                {/* Tiga Kartu Nominal Pos */}
                <div className="space-y-3 min-w-0">
                  {/* Kartu Kebutuhan */}
                  <div className="p-4 rounded-2xl bg-[#1e153d] border-l-4 border-[#4AAF9D] flex items-center justify-between gap-2 shadow">
                    <div className="min-w-0">
                      <span className="text-xs uppercase font-bold text-[#4AAF9D]">
                        Kebutuhan ({kebutuhanPct}%)
                      </span>
                      <p className="text-base sm:text-xl font-heading text-[#EBE9DD] break-words">
                        {formatRupiah(nominalKebutuhan)}
                      </p>
                    </div>
                    <span className="text-2xl shrink-0">🛒</span>
                  </div>

                  {/* Kartu Keinginan */}
                  <div className="p-4 rounded-2xl bg-[#1e153d] border-l-4 border-[#F9C54D] flex items-center justify-between gap-2 shadow">
                    <div className="min-w-0">
                      <span className="text-xs uppercase font-bold text-[#F9C54D]">
                        Keinginan ({keinginanPct}%)
                      </span>
                      <p className="text-base sm:text-xl font-heading text-[#EBE9DD] break-words">
                        {formatRupiah(nominalKeinginan)}
                      </p>
                    </div>
                    <span className="text-2xl shrink-0">☕</span>
                  </div>

                  {/* Kartu Tabungan */}
                  <div className="p-4 rounded-2xl bg-[#1e153d] border-l-4 border-[#28C367] flex items-center justify-between gap-2 shadow">
                    <div className="min-w-0">
                      <span className="text-xs uppercase font-bold text-[#28C367]">
                        Tabungan ({tabunganPct}%)
                      </span>
                      <p className="text-base sm:text-xl font-heading text-[#EBE9DD] break-words">
                        {formatRupiah(nominalTabungan)}
                      </p>
                    </div>
                    <span className="text-2xl shrink-0">💰</span>
                  </div>
                </div>

                {/* Grafik Donat (SVG Sederhana Tanpa Library Tambahan) */}
                <div className="flex flex-col items-center justify-center p-5 sm:p-6 rounded-3xl bg-[#1e153d] border border-white/5 space-y-4">
                  <div className="relative w-40 h-40 sm:w-44 sm:h-44 lg:w-48 lg:h-48 max-w-full flex items-center justify-center">
                    <svg viewBox="0 0 42 42" className="w-full h-full transform -rotate-90">
                      {/* Lingkaran Latar Belakang */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.9155"
                        fill="transparent"
                        stroke="#104B5B"
                        strokeWidth="6"
                      />

                      {/* Segmen 1: Kebutuhan (Tosca) */}
                      {kebutuhanPct > 0 && (
                        <circle
                          cx="21"
                          cy="21"
                          r="15.9155"
                          fill="transparent"
                          stroke="#4AAF9D"
                          strokeWidth="6"
                          strokeDasharray={`${kebutuhanPct} ${100 - kebutuhanPct}`}
                          strokeDashoffset="0"
                          className="transition-all duration-300"
                        />
                      )}

                      {/* Segmen 2: Keinginan (Kuning) */}
                      {keinginanPct > 0 && (
                        <circle
                          cx="21"
                          cy="21"
                          r="15.9155"
                          fill="transparent"
                          stroke="#F9C54D"
                          strokeWidth="6"
                          strokeDasharray={`${keinginanPct} ${100 - keinginanPct}`}
                          strokeDashoffset={`${-kebutuhanPct}`}
                          className="transition-all duration-300"
                        />
                      )}

                      {/* Segmen 3: Tabungan (Hijau) */}
                      {tabunganPct > 0 && (
                        <circle
                          cx="21"
                          cy="21"
                          r="15.9155"
                          fill="transparent"
                          stroke="#28C367"
                          strokeWidth="6"
                          strokeDasharray={`${tabunganPct} ${100 - tabunganPct}`}
                          strokeDashoffset={`${-(kebutuhanPct + keinginanPct)}`}
                          className="transition-all duration-300"
                        />
                      )}
                    </svg>

                    {/* Teks di Tengah Donat */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                      <span className="text-[10px] sm:text-xs text-[#EBE9DD]/60 font-bold uppercase tracking-wider">
                        Total Pos
                      </span>
                      <span
                        className={`text-base sm:text-lg font-heading ${
                          isPersenPas ? "text-[#28C367]" : "text-[#F9C54D]"
                        }`}
                      >
                        {totalPersen}%
                      </span>
                    </div>
                  </div>

                  {/* Legenda Warna Grafik */}
                  <div className="flex items-center justify-center gap-3 text-xs flex-wrap">
                    <span className="flex items-center gap-1 text-[#4AAF9D]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#4AAF9D]" /> Kebutuhan
                    </span>
                    <span className="flex items-center gap-1 text-[#F9C54D]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F9C54D]" /> Keinginan
                    </span>
                    <span className="flex items-center gap-1 text-[#28C367]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#28C367]" /> Tabungan
                    </span>
                  </div>
                </div>
              </div>

              {/* Satu kalimat penting: pembagian hanya contoh */}
              <div className="p-4 rounded-2xl bg-[#104B5B] border border-[#4AAF9D]/40 text-xs sm:text-sm text-[#EBE9DD] flex items-start gap-2.5">
                <span className="text-lg shrink-0">💡</span>
                <p className="leading-relaxed">
                  Pembagian persentase ini hanyalah contoh panduan awal dan bisa kamu sesuaikan sepenuhnya dengan kondisi keuangan pribadimu.
                </p>
              </div>

              {/* Rumus Transparan */}
              <div className="p-4 rounded-2xl bg-[#1e153d]/70 border border-white/10 space-y-1.5 text-xs text-[#EBE9DD]/70 break-words">
                <strong className="text-[#F9C54D] block uppercase tracking-wider font-bold">
                  Rumus Perhitungan Transparan:
                </strong>
                <p>• Nominal Kebutuhan = Pemasukan Bulanan × {kebutuhanPct}% ÷ 100</p>
                <p>• Nominal Keinginan = Pemasukan Bulanan × {keinginanPct}% ÷ 100</p>
                <p>• Nominal Tabungan = Pemasukan Bulanan × {tabunganPct}% ÷ 100</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: SIMULATOR DANA DARURAT
          ========================================================================= */}
      {activeTab === "darurat" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="bg-[#291d52] p-5 sm:p-9 rounded-3xl border border-white/10 shadow-2xl space-y-7 sm:space-y-8">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading text-[#F9C54D]">
                Kalkulator Target Dana Darurat
              </h2>
              <p className="text-xs sm:text-sm text-[#EBE9DD]/80">
                Hitung berapa banyak jaring pengaman dana yang kamu butuhkan dan perkiraan waktu untuk mencapainya.
              </p>
            </div>

            {/* Grid 4 Input Dana Darurat */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Input 1: Pengeluaran Bulanan */}
              <div className="space-y-2">
                <label htmlFor="pengeluaran" className="block text-xs sm:text-sm font-bold text-[#EBE9DD]">
                  1. Pengeluaran Pokok per Bulan:
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#4AAF9D]">
                    Rp
                  </span>
                  <input
                    id="pengeluaran"
                    type="number"
                    min="0"
                    value={pengeluaranInput}
                    onChange={(e) => setPengeluaranInput(e.target.value)}
                    placeholder="Contoh: 3500000"
                    className={`w-full pl-10 pr-3 py-3 rounded-xl bg-[#1e153d] border text-sm text-[#EBE9DD] font-semibold outline-none transition focus:border-[#F9C54D] ${
                      isPengeluaranEmpty || isPengeluaranNegative ? "border-red-400" : "border-white/15"
                    }`}
                  />
                </div>
                {isPengeluaranEmpty && (
                  <p className="text-[11px] text-red-300">⚠️ Kolom pengeluaran belum diisi ya!</p>
                )}
                {isPengeluaranNegative && (
                  <p className="text-[11px] text-red-300">⚠️ Pengeluaran tidak boleh negatif ya!</p>
                )}
              </div>

              {/* Input 2: Target Lama Dana Darurat (dalam Bulan) */}
              <div className="space-y-2">
                <label htmlFor="targetBulan" className="block text-xs sm:text-sm font-bold text-[#EBE9DD]">
                  2. Target Lama Perlindungan (Bulan):
                </label>
                <div className="relative">
                  <input
                    id="targetBulan"
                    type="number"
                    min="1"
                    max="60"
                    value={targetBulanInput}
                    onChange={(e) => setTargetBulanInput(e.target.value)}
                    placeholder="Contoh: 6"
                    className={`w-full px-3.5 py-3 rounded-xl bg-[#1e153d] border text-sm text-[#EBE9DD] font-semibold outline-none transition focus:border-[#F9C54D] ${
                      isTargetBulanEmpty || isTargetBulanNegative ? "border-red-400" : "border-white/15"
                    }`}
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#EBE9DD]/50">
                    Bulan
                  </span>
                </div>
                {isTargetBulanEmpty && (
                  <p className="text-[11px] text-red-300">⚠️ Tentukan target bulannya ya!</p>
                )}
                {isTargetBulanNegative && (
                  <p className="text-[11px] text-red-300">⚠️ Target bulan minimal 1 bulan ya!</p>
                )}

                {/* Tombol Cepat Target Bulan */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[3, 6, 9, 12].map((bln) => (
                    <button
                      key={bln}
                      type="button"
                      onClick={() => setTargetBulanInput(bln.toString())}
                      className="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-[#F9C54D]/20 hover:text-[#F9C54D] border border-white/10 transition"
                    >
                      {bln} Bln
                    </button>
                  ))}
                </div>
              </div>

              {/* Input 3: Tabungan yang Sudah Ada */}
              <div className="space-y-2">
                <label htmlFor="tabunganAda" className="block text-xs sm:text-sm font-bold text-[#EBE9DD]">
                  3. Tabungan yang Sudah Tersedia:
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#4AAF9D]">
                    Rp
                  </span>
                  <input
                    id="tabunganAda"
                    type="number"
                    min="0"
                    value={tabunganAdaInput}
                    onChange={(e) => setTabunganAdaInput(e.target.value)}
                    placeholder="Contoh: 2000000 (isi 0 jika belum ada)"
                    className={`w-full pl-10 pr-3 py-3 rounded-xl bg-[#1e153d] border text-sm text-[#EBE9DD] font-semibold outline-none transition focus:border-[#F9C54D] ${
                      isTabunganAdaEmpty || isTabunganAdaNegative ? "border-red-400" : "border-white/15"
                    }`}
                  />
                </div>
                {isTabunganAdaEmpty && (
                  <p className="text-[11px] text-red-300">⚠️ Masukkan nominalnya (bisa diisi 0 jika belum ada) ya!</p>
                )}
                {isTabunganAdaNegative && (
                  <p className="text-[11px] text-red-300">⚠️ Tabungan tidak boleh negatif ya!</p>
                )}
              </div>

              {/* Input 4: Setoran per Bulan */}
              <div className="space-y-2">
                <label htmlFor="setoranBulanan" className="block text-xs sm:text-sm font-bold text-[#EBE9DD]">
                  4. Setoran yang Bisa Ditabung per Bulan:
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#4AAF9D]">
                    Rp
                  </span>
                  <input
                    id="setoranBulanan"
                    type="number"
                    min="0"
                    value={setoranBulananInput}
                    onChange={(e) => setSetoranBulananInput(e.target.value)}
                    placeholder="Contoh: 500000"
                    className={`w-full pl-10 pr-3 py-3 rounded-xl bg-[#1e153d] border text-sm text-[#EBE9DD] font-semibold outline-none transition focus:border-[#F9C54D] ${
                      isSetoranBulananEmpty || isSetoranBulananNegative ? "border-red-400" : "border-white/15"
                    }`}
                  />
                </div>
                {isSetoranBulananEmpty && (
                  <p className="text-[11px] text-red-300">⚠️ Masukkan setoran per bulannya ya!</p>
                )}
                {isSetoranBulananNegative && (
                  <p className="text-[11px] text-red-300">⚠️ Setoran tidak boleh bernilai negatif ya!</p>
                )}
              </div>
            </div>

            {/* HASIL PERHITUNGAN DANA DARURAT */}
            <div className="pt-6 border-t border-white/10 space-y-6">
              <h3 className="text-lg sm:text-2xl font-heading text-[#F9C54D]">
                Hasil Perhitungan Dana Darurat
              </h3>

              {/* Ringkasan Angka Target dan Kekurangan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Total Target */}
                <div className="p-4 rounded-2xl bg-[#1e153d] border border-white/10 space-y-1 min-w-0">
                  <span className="text-xs uppercase font-bold text-[#4AAF9D]">
                    Total Target Dana
                  </span>
                  <p className="text-lg sm:text-xl lg:text-2xl font-heading text-[#EBE9DD] break-words">
                    {formatRupiah(totalTargetDarurat)}
                  </p>
                  <p className="text-[11px] text-[#EBE9DD]/60">
                    {formatRupiah(pengeluaranNum)} × {targetBulanNum} Bulan
                  </p>
                </div>

                {/* Tabungan Sudah Ada */}
                <div className="p-4 rounded-2xl bg-[#1e153d] border border-white/10 space-y-1 min-w-0">
                  <span className="text-xs uppercase font-bold text-[#F9C54D]">
                    Tabungan Saat Ini
                  </span>
                  <p className="text-lg sm:text-xl lg:text-2xl font-heading text-[#EBE9DD] break-words">
                    {formatRupiah(tabunganAdaNum)}
                  </p>
                  <p className="text-[11px] text-[#EBE9DD]/60">Modal awal yang sudah aman</p>
                </div>

                {/* Kekurangan Dana */}
                <div className="p-4 rounded-2xl bg-[#1e153d] border border-white/10 space-y-1 min-w-0">
                  <span className="text-xs uppercase font-bold text-red-400">
                    Kekurangan Dana
                  </span>
                  <p className="text-lg sm:text-xl lg:text-2xl font-heading text-red-300 break-words">
                    {formatRupiah(kekuranganDarurat)}
                  </p>
                  <p className="text-[11px] text-[#EBE9DD]/60">Sisa dana yang perlu dicapai</p>
                </div>
              </div>

              {/* Progress Bar Terkumpul */}
              {totalTargetDarurat > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-[#EBE9DD]/80">
                    <span>Progres Terkumpul:</span>
                    <span className="text-[#28C367]">
                      {Math.min(100, Math.round((tabunganAdaNum / totalTargetDarurat) * 100))}%
                    </span>
                  </div>
                  <div className="w-full bg-[#1e153d] h-3 rounded-full overflow-hidden border border-white/10">
                    <div
                      className="bg-[#28C367] h-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.round((tabunganAdaNum / totalTargetDarurat) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* KOTAK STATUS KHUSUS & LAMA MENABUNG */}
              {/* Kasus 1: Kekurangan sudah NOL */}
              {kekuranganDarurat === 0 && isDanaDaruratValid && (
                <div className="p-6 rounded-3xl bg-[#28C367]/15 border-2 border-[#28C367] text-center space-y-2 animate-in zoom-in-95">
                  <span className="text-4xl block">🎉</span>
                  <h4 className="text-xl sm:text-2xl font-heading text-[#F9C54D]">
                    Targetmu Sudah Tercapai!
                  </h4>
                  <p className="text-sm sm:text-base text-[#EBE9DD] max-w-lg mx-auto">
                    Hebat sekali! Tabungan yang kamu miliki saat ini ({formatRupiah(tabunganAdaNum)}) sudah mencukupi target dana daruratmu sebesar {formatRupiah(totalTargetDarurat)}.
                  </p>
                </div>
              )}

              {/* Kasus 2: Kekurangan masih ada, tapi setoran bulanan 0 */}
              {kekuranganDarurat > 0 && setoranBulananNum === 0 && isDanaDaruratValid && (
                <div className="p-5 rounded-2xl bg-[#104B5B] border border-[#F9C54D]/40 text-xs sm:text-sm text-[#EBE9DD] flex items-start gap-3 animate-in fade-in">
                  <span className="text-2xl shrink-0">💡</span>
                  <div>
                    <strong className="text-[#F9C54D] block mb-1">
                      Setoran per bulan masih Rp 0
                    </strong>
                    <p className="leading-relaxed text-[#EBE9DD]/90">
                      Masukkan nominal yang bisa kamu sisihkan setiap bulan pada kolom ke-4 di atas, agar kami bisa menghitung perkiraan berapa lama waktu yang dibutuhkan.
                    </p>
                  </div>
                </div>
              )}

              {/* Kasus 3: Kekurangan masih ada dan setoran > 0 (Tampilkan estimasi waktu) */}
              {kekuranganDarurat > 0 && setoranBulananNum > 0 && isDanaDaruratValid && (
                <div className="p-5 sm:p-7 rounded-3xl bg-[#104B5B] border-2 border-[#28C367] space-y-3 shadow-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl shrink-0">⏱️</span>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#4AAF9D]">
                        Estimasi Lama Menabung
                      </span>
                      <h4 className="text-xl sm:text-3xl lg:text-4xl font-heading text-[#28C367]">
                        {lamaMenabungBulan} Bulan
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#EBE9DD]/90 leading-relaxed">
                    Dengan menyisihkan <strong className="text-[#F9C54D]">{formatRupiah(setoranBulananNum)}</strong> per bulan, kekurangan dana sebesar{" "}
                    <strong className="text-red-300">{formatRupiah(kekuranganDarurat)}</strong> diperkirakan akan terkumpul dalam waktu{" "}
                    <strong className="text-[#28C367]">{lamaMenabungBulan} bulan</strong>
                    {lamaMenabungBulan >= 12 && (
                      <span>
                        {" "}
                        (sekitar {Math.floor(lamaMenabungBulan / 12)} tahun{" "}
                        {lamaMenabungBulan % 12 > 0 ? `${lamaMenabungBulan % 12} bulan` : ""})
                      </span>
                    )}.
                  </p>
                </div>
              )}

              {/* Rumus Transparan Dana Darurat */}
              <div className="p-4 rounded-2xl bg-[#1e153d]/70 border border-white/10 space-y-1.5 text-xs text-[#EBE9DD]/70 break-words">
                <strong className="text-[#F9C54D] block uppercase tracking-wider font-bold">
                  Rumus Perhitungan Transparan:
                </strong>
                <p>
                  1. Total Target = Pengeluaran Bulanan ({formatRupiah(pengeluaranNum)}) × Target Lama ({targetBulanNum} Bulan) = {formatRupiah(totalTargetDarurat)}
                </p>
                <p>
                  2. Kekurangan Dana = Total Target ({formatRupiah(totalTargetDarurat)}) - Tabungan yang Ada ({formatRupiah(tabunganAdaNum)}) = {formatRupiah(kekuranganDarurat)}
                </p>
                <p>
                  3. Lama Menabung = Kekurangan ({formatRupiah(kekuranganDarurat)}) ÷ Setoran Bulanan ({formatRupiah(setoranBulananNum)}) = {lamaMenabungBulan} Bulan (dibulatkan ke atas)
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigasi tambahan */}
      <section className="text-center pt-2">
        <Link
          href="/kelas"
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#F9C54D] hover:underline"
        >
          Pelajari modul keuangan dasar selengkapnya di Kelas Mikro →
        </Link>
      </section>
    </div>
  );
}
