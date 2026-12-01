"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nama: "",
    instansi: "",
    jenisKerjaSama: "Kampus / Universitas",
    email: "",
    pesan: "",
  });

  const [submittedData, setSubmittedData] = useState<{
    nama: string;
    instansi: string;
    email: string;
  } | null>(null);

  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Validasi form
    if (!formData.nama.trim()) {
      setErrorMessage("Nama lengkap wajib diisi ya.");
      return;
    }
    if (!formData.instansi.trim()) {
      setErrorMessage("Nama instansi atau organisasi wajib diisi.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setErrorMessage("Format email kamu belum valid.");
      return;
    }
    if (!formData.pesan.trim()) {
      setErrorMessage("Pesan atau rencana kerja sama wajib diisi.");
      return;
    }

    // Tampilkan pesan sukses
    setSubmittedData({
      nama: formData.nama.trim(),
      instansi: formData.instansi.trim(),
      email: formData.email.trim(),
    });

    // Reset form
    setFormData({
      nama: "",
      instansi: "",
      jenisKerjaSama: "Kampus / Universitas",
      email: "",
      pesan: "",
    });
  };

  if (submittedData) {
    return (
      <div className="bg-[#28C367]/15 border border-[#28C367]/50 rounded-3xl p-8 sm:p-10 text-center space-y-4 animate-in fade-in duration-200">
        <div className="w-16 h-16 rounded-2xl bg-[#104B5B] mx-auto flex items-center justify-center text-3xl border border-[#28C367]">
          📬
        </div>
        <h3 className="font-heading text-2xl sm:text-3xl text-[#F9C54D]">
          Pesan Kerja Sama Terkirim!
        </h3>
        <p className="text-sm sm:text-base text-[#EBE9DD]/90 max-w-lg mx-auto leading-relaxed">
          Terima kasih <strong className="text-[#28C367]">{submittedData.nama}</strong> dari{" "}
          <strong className="text-[#EBE9DD]">{submittedData.instansi}</strong>. Kami telah menerima pesanmu dan akan segera membalasnya ke alamat email{" "}
          <strong className="text-[#F9C54D]">{submittedData.email}</strong>.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedData(null)}
          className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm text-[#332563] bg-[#F9C54D] hover:bg-[#ebd546] transition-all"
        >
          Kirim Formulir Lainnya
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs sm:text-sm font-semibold">
          ⚠️ {errorMessage}
        </div>
      )}

      {/* Baris 1: Nama & Instansi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="nama" className="block text-xs font-bold text-[#EBE9DD]/90 uppercase tracking-wider">
            Nama Lengkap *
          </label>
          <input
            id="nama"
            name="nama"
            type="text"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Contoh: Budi Santoso"
            className="w-full px-4 py-3 rounded-xl bg-[#1e153d] border border-white/20 text-[#EBE9DD] placeholder-[#EBE9DD]/40 text-sm focus:outline-none focus:border-[#4AAF9D] transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="instansi" className="block text-xs font-bold text-[#EBE9DD]/90 uppercase tracking-wider">
            Instansi / Perusahaan / Kampus *
          </label>
          <input
            id="instansi"
            name="instansi"
            type="text"
            value={formData.instansi}
            onChange={handleChange}
            placeholder="Contoh: Universitas Indonesia / PT Maju Jaya"
            className="w-full px-4 py-3 rounded-xl bg-[#1e153d] border border-white/20 text-[#EBE9DD] placeholder-[#EBE9DD]/40 text-sm focus:outline-none focus:border-[#4AAF9D] transition-colors"
          />
        </div>
      </div>

      {/* Baris 2: Jenis Kerja Sama & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="jenisKerjaSama" className="block text-xs font-bold text-[#EBE9DD]/90 uppercase tracking-wider">
            Bentuk Kemitraan *
          </label>
          <select
            id="jenisKerjaSama"
            name="jenisKerjaSama"
            value={formData.jenisKerjaSama}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#1e153d] border border-white/20 text-[#EBE9DD] text-sm focus:outline-none focus:border-[#4AAF9D] transition-colors"
          >
            <option value="Kampus / Universitas" className="bg-[#1e153d] text-white">
              Program Kampus / Literasi Mahasiswa
            </option>
            <option value="Perusahaan" className="bg-[#1e153d] text-white">
              Pelatihan Karyawan / Fresh Graduate Perusahaan
            </option>
            <option value="Webinar & Kelas Pakar" className="bg-[#1e153d] text-white">
              Webinar / Kelas Khusus Bersama Pakar
            </option>
            <option value="Lembaga Berizin OJK" className="bg-[#1e153d] text-white">
              Lembaga Keuangan Berizin OJK
            </option>
            <option value="Lainnya" className="bg-[#1e153d] text-white">
              Bentuk Kolaborasi Lainnya
            </option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-xs font-bold text-[#EBE9DD]/90 uppercase tracking-wider">
            Email Kontak *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="nama@instansimu.ac.id"
            className="w-full px-4 py-3 rounded-xl bg-[#1e153d] border border-white/20 text-[#EBE9DD] placeholder-[#EBE9DD]/40 text-sm focus:outline-none focus:border-[#4AAF9D] transition-colors"
          />
        </div>
      </div>

      {/* Baris 3: Pesan */}
      <div className="space-y-1.5">
        <label htmlFor="pesan" className="block text-xs font-bold text-[#EBE9DD]/90 uppercase tracking-wider">
          Pesan atau Ide Kolaborasi *
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows={4}
          value={formData.pesan}
          onChange={handleChange}
          placeholder="Ceritakan gambaran singkat kegiatan atau bentuk kerja sama yang ingin kamu buat bersama Dompetin..."
          className="w-full px-4 py-3 rounded-xl bg-[#1e153d] border border-white/20 text-[#EBE9DD] placeholder-[#EBE9DD]/40 text-sm focus:outline-none focus:border-[#4AAF9D] transition-colors resize-none"
        />
      </div>

      {/* Tombol Submit */}
      <div className="pt-2">
        <button
          type="submit"
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-[#28C367] hover:bg-[#24b05c] active:scale-95 transition-all shadow-lg shadow-[#28C367]/30"
        >
          Kirim Formulir Kerja Sama
        </button>
      </div>
    </form>
  );
}
