import type { Metadata } from "next";
import SimulatorClient from "@/components/SimulatorClient";

export const metadata: Metadata = {
  title: "Simulator Keuangan: Anggaran & Dana Darurat - Dompetin",
  description:
    "Simulasikan pembagian anggaran bulanan dan hitung target lama pengumpulan dana daruratmu dengan kalkulator praktis tanpa ribet.",
};

export default function SimulatorPage() {
  return <SimulatorClient />;
}
