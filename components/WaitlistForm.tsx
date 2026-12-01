"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Validasi email sederhana
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setErrorMessage("Email tidak boleh kosong, ya.");
      return;
    }

    if (!emailRegex.test(trimmed)) {
      setErrorMessage("Format email kamu sepertinya belum pas.");
      return;
    }

    // Tampilkan pesan sukses (tanpa perlu simpan ke database untuk saat ini)
    setSubmittedEmail(trimmed);
    setEmail("");
  };

  if (submittedEmail) {
    return (
      <div className="bg-[#28C367]/15 border border-[#28C367]/50 rounded-2xl p-5 text-center space-y-2 animate-in fade-in duration-200">
        <div className="text-2xl">🎉</div>
        <p className="font-heading text-lg text-[#28C367]">Kamu Sudah Terdaftar!</p>
        <p className="text-xs text-[#EBE9DD]/85 leading-relaxed">
          Terima kasih! Email <strong className="text-[#F9C54D]">{submittedEmail}</strong> sudah masuk ke daftar tunggu Paket Premium. Kami akan memberi tahumu saat fiturnya siap diluncurkan.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedEmail(null)}
          className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-[#F9C54D] hover:underline"
        >
          Daftarkan email lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="space-y-1">
        <label htmlFor="waitlist-email" className="block text-xs font-semibold text-[#EBE9DD]/80 text-left">
          Daftar Antrean Paket Premium:
        </label>
        <input
          id="waitlist-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errorMessage) setErrorMessage("");
          }}
          placeholder="nama@emailmu.com"
          className="w-full px-4 py-3 rounded-xl bg-[#1e153d] border border-white/20 text-[#EBE9DD] placeholder-[#EBE9DD]/40 text-sm focus:outline-none focus:border-[#F9C54D] transition-colors"
        />
      </div>

      {errorMessage && (
        <p className="text-xs text-red-400 font-semibold text-left">{errorMessage}</p>
      )}

      <button
        type="submit"
        className="w-full min-h-[48px] py-3.5 px-5 rounded-full font-bold text-sm text-[#332563] bg-[#F9C54D] hover:bg-[#ebd546] active:scale-95 transition-all shadow-md"
      >
        Gabung Daftar Tunggu (Waitlist)
      </button>
    </form>
  );
}
