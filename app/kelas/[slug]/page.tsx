import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { daftarModul } from "@/data/modul";
import ModulViewer from "@/components/ModulViewer";

export async function generateStaticParams() {
  // Hanya modul yang sudah tersedia yang di-prerender untuk dibuka
  return daftarModul
    .filter((m) => m.status === "tersedia")
    .map((modul) => ({
      slug: modul.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const modul = daftarModul.find((m) => m.slug === slug);

  if (!modul) {
    return {
      title: "Modul Tidak Ditemukan - Dompetin",
    };
  }

  return {
    title: `${modul.judul} - Kelas Dompetin`,
    description: modul.ringkasan,
  };
}

export default async function ModulDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const modul = daftarModul.find((m) => m.slug === slug);

  // Jika modul tidak ditemukan atau belum tersedia, alihkan ke not-found
  if (!modul || modul.status !== "tersedia") {
    notFound();
  }

  return (
    <div className="w-full px-4 sm:px-6 py-10 sm:py-16">
      <ModulViewer modul={modul} />
    </div>
  );
}
