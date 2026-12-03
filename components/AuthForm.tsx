"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { translateAuthError } from "@/lib/supabase/auth-errors";
import { registerUser } from "@/app/daftar/actions";

type AuthMode = "masuk" | "daftar";

interface AuthFormProps {
  mode: AuthMode;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "daftar";
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

  const confirmErrorBanner =
    !isRegister && searchParams.get("error") === "konfirmasi_gagal"
      ? "Tautan konfirmasi tidak valid atau sudah kedaluwarsa. Coba daftar ulang atau masuk lagi, ya."
      : "";

  const activeError = errorMessage || confirmErrorBanner;

  const validate = (trimmedEmail: string, rawPassword: string): string | null => {
    if (!trimmedEmail) {
      return "Email wajib diisi dulu, ya.";
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      return "Format email kamu sepertinya belum pas. Cek lagi, ya.";
    }
    if (!rawPassword) {
      return "Password wajib diisi, ya.";
    }
    if (isRegister && rawPassword.length < 6) {
      return "Password minimal 6 karakter biar akunmu lebih aman.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    setErrorMessage("");
    const trimmedEmail = email.trim();
    const validationError = validate(trimmedEmail, password);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsLoading(true);
    try {
      if (isRegister) {
        const result = await registerUser(trimmedEmail, password);

        if (!result.ok) {
          setErrorMessage(
            result.errorMessage ??
              "Pendaftaran gagal diproses. Coba lagi sebentar, ya."
          );
          return;
        }

        setRegisteredEmail(trimmedEmail);
        setEmail("");
        setPassword("");
      } else {
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });

        if (error) {
          setErrorMessage(translateAuthError(error.message));
          return;
        }

        router.push("/");
        router.refresh();
      }
    } catch {
      setErrorMessage(
        isRegister
          ? "Tidak dapat menghubungi server pendaftaran. Coba periksa koneksimu lalu ulangi."
          : "Gagal terhubung ke layanan autentikasi. Cek konfigurasi atau koneksimu lalu coba lagi."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (registeredEmail) {
    return (
      <div className="bg-[#28C367]/15 border border-[#28C367]/50 rounded-3xl p-6 sm:p-8 text-center space-y-5 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-[#104B5B] mx-auto flex items-center justify-center text-3xl border border-[#28C367]">
          ✉️
        </div>
        <div className="space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl text-[#F9C54D]">
            Cek Email Kamu, Ya!
          </h2>
          <p className="text-sm sm:text-base text-[#EBE9DD]/90 leading-relaxed">
            Kami sudah mengirim tautan konfirmasi ke{" "}
            <strong className="text-[#28C367] break-all">{registeredEmail}</strong>.
          </p>
          <p className="text-xs sm:text-sm text-[#EBE9DD]/75 leading-relaxed">
            Buka email tersebut dan klik tautan konfirmasinya untuk mengaktifkan akunmu. Kalau belum terlihat di kotak masuk, coba cek folder spam atau promosi.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <Link
            href="/masuk"
            className="w-full min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] active:scale-95 transition-all shadow-lg shadow-[#28C367]/25"
          >
            Lanjut ke Halaman Masuk
          </Link>
          <button
            type="button"
            onClick={() => setRegisteredEmail(null)}
            className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-bold text-[#F9C54D] hover:underline"
          >
            Daftar dengan email lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#291d52] p-6 sm:p-8 rounded-3xl border-2 border-[#4AAF9D]/40 shadow-2xl space-y-6">
      <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
        {activeError && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs sm:text-sm font-semibold leading-relaxed"
          >
            ⚠️ {activeError}
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="auth-email"
            className="block text-xs font-bold text-[#EBE9DD]/90 uppercase tracking-wider"
          >
            Email
          </label>
          <input
            id="auth-email"
            name="email"
            type="email"
            autoComplete="email"
            disabled={isLoading}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorMessage) setErrorMessage("");
            }}
            placeholder="nama@emailmu.com"
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#1e153d] border border-white/20 text-[#EBE9DD] placeholder-[#EBE9DD]/40 text-sm focus:outline-none focus:border-[#4AAF9D] disabled:opacity-60 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="auth-password"
            className="block text-xs font-bold text-[#EBE9DD]/90 uppercase tracking-wider"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="auth-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isRegister ? "new-password" : "current-password"}
              disabled={isLoading}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errorMessage) setErrorMessage("");
              }}
              placeholder={isRegister ? "Minimal 6 karakter" : "Masukkan password kamu"}
              className="w-full min-h-[48px] pl-4 pr-12 py-3 rounded-xl bg-[#1e153d] border border-white/20 text-[#EBE9DD] placeholder-[#EBE9DD]/40 text-sm focus:outline-none focus:border-[#4AAF9D] disabled:opacity-60 transition-colors"
            />
            <button
              type="button"
              disabled={isLoading}
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-[#EBE9DD]/70 hover:text-[#F9C54D] hover:bg-white/5 transition-colors"
            >
              {showPassword ? (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.58 10.58a2 2 0 002.83 2.83"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.88 4.24A10.94 10.94 0 0112 4c5.05 0 9.27 3.11 10.5 7.5a11.83 11.83 0 01-2.16 3.66M6.61 6.61A11.85 11.85 0 001.5 11.5C2.73 15.89 6.95 19 12 19c1.58 0 3.09-.3 4.46-.85"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"
                  />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          {isRegister && (
            <p className="text-xs text-[#EBE9DD]/60">
              Gunakan minimal 6 karakter yang mudah kamu ingat tapi sulit ditebak.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 transition-all shadow-lg shadow-[#28C367]/30"
        >
          {isLoading && (
            <svg
              className="w-4 h-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          )}
          <span>
            {isLoading
              ? isRegister
                ? "Sedang Mendaftar..."
                : "Sedang Masuk..."
              : isRegister
                ? "Daftar Sekarang"
                : "Masuk ke Akun"}
          </span>
        </button>
      </form>

      <div className="border-t border-white/10 pt-5 text-center text-xs sm:text-sm text-[#EBE9DD]/80">
        {isRegister ? (
          <p>
            Sudah punya akun Dompetin?{" "}
            <Link
              href="/masuk"
              className="font-bold text-[#F9C54D] hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        ) : (
          <p>
            Belum punya akun?{" "}
            <Link
              href="/daftar"
              className="font-bold text-[#F9C54D] hover:underline"
            >
              Daftar gratis sekarang
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
