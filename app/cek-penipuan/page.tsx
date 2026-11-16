import type { Metadata } from "next";
import CekPenipuanClient from "@/components/CekPenipuanClient";

export const metadata: Metadata = {
  title: "Cek Risiko Penipuan & Pinjol Ilegal - Dompetin",
  description:
    "Alat bantu edukasi mandiri untuk menilai tingkat risiko tawaran pinjaman online atau investasi mencurigakan.",
};

export default function CekPenipuanPage() {
  return <CekPenipuanClient />;
}
