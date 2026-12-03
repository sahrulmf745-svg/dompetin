import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Daftar Akun - Dompetin",
  description:
    "Buat akun Dompetin gratis untuk mulai belajar mengatur keuangan dengan santai.",
};

export default function DaftarPage() {
  return (
    <div className="flex flex-col w-full px-4 sm:px-6 py-10 sm:py-16 max-w-md mx-auto space-y-6 sm:space-y-8">
      <section className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-[#F9C54D] text-xs sm:text-sm font-bold">
          <span>🌱</span>
          <span>Gratis &amp; Tanpa Ribet</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading text-[#F9C54D] leading-tight">
          Daftar Akun Baru
        </h1>
        <p className="text-sm sm:text-base text-[#EBE9DD]/85 leading-relaxed">
          Satu langkah kecil buat mulai lebih melek uang bersama Dompetin.
        </p>
      </section>

      <Suspense
        fallback={
          <div className="bg-[#291d52] p-6 sm:p-8 rounded-3xl border-2 border-[#4AAF9D]/40 shadow-2xl h-80 animate-pulse" />
        }
      >
        <AuthForm mode="daftar" />
      </Suspense>
    </div>
  );
}
