import type { Metadata } from "next";
import TantanganClient from "@/components/TantanganClient";

export const metadata: Metadata = {
  title: "Tantangan Harian - Dompetin",
  description:
    "Tantangan finansial mikro 2 menit setiap hari. Bangun kebiasaan baik, kumpulkan poin, dan jaga streak harianmu!",
};

export default function TantanganPage() {
  return <TantanganClient />;
}
