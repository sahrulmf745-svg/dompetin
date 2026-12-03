import type { Metadata } from "next";
import { Suspense } from "react";
import { Lilita_One, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import NavbarServer from "@/components/NavbarServer";
import Footer from "@/components/Footer";

const lilitaOne = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dompetin - Melek Uang, Mulai dari Sini",
  description:
    "Platform edukasi keuangan digital untuk mahasiswa, fresh graduate, pekerja pemula, dan UMKM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${lilitaOne.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#332563] text-[#EBE9DD] overflow-x-clip">
        <Suspense fallback={<Navbar isAuthPending />}>
          <NavbarServer />
        </Suspense>
        <main className="flex-1 flex flex-col w-full overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
