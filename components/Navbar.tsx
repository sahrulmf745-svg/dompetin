"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Kelas", href: "/kelas" },
    { label: "Tantangan", href: "/tantangan" },
    { label: "Simulator", href: "/simulator" },
    { label: "Cek Penipuan", href: "/cek-penipuan" },
    { label: "Harga", href: "/harga" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#332563]/95 backdrop-blur border-b border-[#EBE9DD]/10 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group transition-transform active:scale-95"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {/* Ikon Dompet dengan Tunas Daun */}
          <div className="w-10 h-10 rounded-xl bg-[#104B5B] flex items-center justify-center shadow-md border border-[#4AAF9D]/30 group-hover:border-[#28C367]/60 transition-colors">
            <svg
              className="w-6 h-6 text-[#28C367]"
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
          <span className="text-2xl sm:text-3xl font-heading tracking-wide text-[#F9C54D]">
            Dompetin
          </span>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#EBE9DD]/90 hover:text-[#F9C54D] text-base font-semibold transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Tombol CTA Desktop */}
        <div className="hidden md:flex items-center">
          <Link
            href="/kelas"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] shadow-lg shadow-[#28C367]/25 hover:shadow-[#28C367]/40 active:scale-95 transition-all duration-150"
          >
            Mulai Belajar
          </Link>
        </div>

        {/* Tombol Hamburger (HP / Mobile) */}
        <div className="flex md:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Buka menu navigasi"
            className="p-2 rounded-xl text-[#EBE9DD] hover:bg-white/10 active:scale-90 transition"
          >
            {isMobileMenuOpen ? (
              // Ikon Silang (Close)
              <svg
                className="w-7 h-7"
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
              // Ikon Garis Tiga (Hamburger)
              <svg
                className="w-7 h-7"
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
        <div className="md:hidden border-t border-[#EBE9DD]/10 bg-[#2b1f54] px-5 py-6 space-y-4 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-lg font-semibold text-[#EBE9DD] hover:text-[#F9C54D] hover:bg-white/5 transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10">
            <Link
              href="/kelas"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl font-bold text-base text-white bg-[#28C367] hover:bg-[#24b05c] shadow-md transition active:scale-95"
            >
              Mulai Belajar
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
