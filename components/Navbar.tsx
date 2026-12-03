"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface NavbarProps {
  initialEmail?: string | null;
  isAuthPending?: boolean;
}

function shortenEmail(email: string, maxLength = 20): string {
  if (email.length <= maxLength) return email;
  const atIndex = email.indexOf("@");
  if (atIndex === -1) {
    return `${email.slice(0, maxLength - 3)}...`;
  }
  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  if (local.length > 8) {
    return `${local.slice(0, 8)}...@${domain}`;
  }
  return `${local}@${domain}`;
}

export default function Navbar({
  initialEmail = null,
  isAuthPending = false,
}: NavbarProps) {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(initialEmail);
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    if (isAuthPending) return;

    let isMounted = true;
    let subscription: { unsubscribe: () => void } | undefined;

    try {
      const supabase = createClient();
      const {
        data: { subscription: authSubscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!isMounted) return;
        setUserEmail(session?.user?.email ?? null);
      });
      subscription = authSubscription;
    } catch {
      // Abaikan bila variabel lingkungan Supabase belum terpasang saat pratinjau.
    }

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
    };
  }, [isAuthPending]);

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setUserEmail(null);
      setIsMobileMenuOpen(false);
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  };

  const navLinks = [
    { label: "Kelas", href: "/kelas" },
    { label: "Tantangan", href: "/tantangan" },
    { label: "Simulator", href: "/simulator" },
    { label: "Cek Penipuan", href: "/cek-penipuan" },
    { label: "Harga", href: "/harga" },
  ];

  const shortEmail = userEmail ? shortenEmail(userEmail) : null;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#332563]/95 backdrop-blur border-b border-[#EBE9DD]/10 transition-all">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-1.5 sm:gap-2 min-h-[44px] shrink-0 group transition-transform active:scale-95"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {/* Ikon Dompet dengan Tunas Daun */}
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#104B5B] flex items-center justify-center shadow-md border border-[#4AAF9D]/30 group-hover:border-[#28C367]/60 transition-colors">
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-[#28C367]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Dompet */}
              <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a8 8 0 0 1-8 5H6a2 2 0 0 1-2-2V7" />
              {/* Tunas */}
              <path d="M16 3c0 3 2 4 4 4" stroke="#8ACF62" />
              <path d="M18 1c0 3-2 4-4 4" stroke="#8ACF62" />
            </svg>
          </div>
          <span className="text-lg sm:text-3xl font-heading tracking-wide text-[#F9C54D]">
            Dompetin
          </span>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="min-h-[44px] inline-flex items-center text-[#EBE9DD]/90 hover:text-[#F9C54D] text-sm lg:text-base font-semibold whitespace-nowrap transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Tombol Auth Desktop */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {isAuthPending ? (
            <div className="flex items-center gap-2">
              <span className="w-16 h-10 rounded-full bg-white/10 animate-pulse" />
              <span className="w-20 h-10 rounded-full bg-white/10 animate-pulse" />
            </div>
          ) : userEmail ? (
            <>
              <span
                title={userEmail}
                className="inline-flex items-center max-w-[160px] lg:max-w-[200px] px-3.5 py-2 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-xs lg:text-sm font-semibold text-[#F9C54D]"
              >
                <span className="truncate">{shortEmail}</span>
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-full font-bold text-sm text-[#EBE9DD] bg-white/10 hover:bg-red-500/25 hover:text-red-200 border border-white/15 hover:border-red-400/40 active:scale-95 disabled:opacity-60 transition-all whitespace-nowrap"
              >
                {isSigningOut ? "Keluar..." : "Keluar"}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/masuk"
                className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-full font-bold text-sm text-[#EBE9DD] border border-[#EBE9DD]/30 hover:border-[#F9C54D] hover:text-[#F9C54D] active:scale-95 transition-all whitespace-nowrap"
              >
                Masuk
              </Link>
              <Link
                href="/daftar"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full font-bold text-sm text-white bg-[#28C367] hover:bg-[#24b05c] shadow-lg shadow-[#28C367]/25 hover:shadow-[#28C367]/40 active:scale-95 transition-all duration-150 whitespace-nowrap"
              >
                Daftar
              </Link>
            </>
          )}
        </div>

        {/* Tombol Auth Ringkas & Hamburger (HP / Tablet Kecil) */}
        <div className="flex md:hidden items-center gap-1.5 min-w-0">
          {isAuthPending ? (
            <span className="w-24 h-9 rounded-full bg-white/10 animate-pulse" />
          ) : userEmail ? (
            <>
              <span
                title={userEmail}
                className="inline-flex items-center max-w-[96px] px-2.5 py-1.5 rounded-full bg-[#104B5B] border border-[#4AAF9D]/40 text-xs font-semibold text-[#F9C54D]"
              >
                <span className="truncate">{shortEmail}</span>
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="min-h-[40px] inline-flex items-center justify-center px-2.5 py-1.5 rounded-full font-bold text-xs text-[#EBE9DD] bg-white/10 hover:bg-red-500/25 border border-white/15 active:scale-95 disabled:opacity-60 transition-all whitespace-nowrap"
              >
                {isSigningOut ? "..." : "Keluar"}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/masuk"
                onClick={() => setIsMobileMenuOpen(false)}
                className="min-h-[40px] inline-flex items-center justify-center px-2.5 py-1.5 rounded-full font-bold text-xs text-[#EBE9DD] border border-[#EBE9DD]/30 hover:border-[#F9C54D] hover:text-[#F9C54D] active:scale-95 transition-all whitespace-nowrap"
              >
                Masuk
              </Link>
              <Link
                href="/daftar"
                onClick={() => setIsMobileMenuOpen(false)}
                className="min-h-[40px] inline-flex items-center justify-center px-3 py-1.5 rounded-full font-bold text-xs text-white bg-[#28C367] hover:bg-[#24b05c] shadow-md shadow-[#28C367]/25 active:scale-95 transition-all whitespace-nowrap"
              >
                Daftar
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-[#EBE9DD] hover:bg-white/10 active:scale-90 transition shrink-0"
          >
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Menu Dropdown untuk Mobile / HP */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[#EBE9DD]/10 bg-[#2b1f54] px-4 py-4 space-y-2 shadow-2xl animate-in slide-in-from-top duration-200"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center px-3 py-2.5 rounded-xl text-base font-semibold text-[#EBE9DD] hover:text-[#F9C54D] hover:bg-white/5 transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 space-y-2.5">
            {userEmail ? (
              <>
                <div className="px-3 py-2.5 rounded-xl bg-[#104B5B]/70 border border-[#4AAF9D]/30">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-[#EBE9DD]/60">
                    Masuk sebagai
                  </p>
                  <p className="text-sm font-semibold text-[#F9C54D] break-all">
                    {userEmail}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-3 rounded-xl font-bold text-base text-red-200 bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 transition active:scale-95 disabled:opacity-60"
                >
                  {isSigningOut ? "Sedang Keluar..." : "Keluar"}
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/masuk"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-sm text-[#EBE9DD] border border-[#EBE9DD]/30 hover:border-[#F9C54D] hover:text-[#F9C54D] transition active:scale-95"
                >
                  Masuk
                </Link>
                <Link
                  href="/daftar"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-sm text-white bg-[#28C367] hover:bg-[#24b05c] shadow-md transition active:scale-95"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
