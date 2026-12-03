/**
 * Menerjemahkan pesan error teknis Supabase Auth ke bahasa Indonesia yang ramah.
 */
export function translateAuthError(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("invalid login credentials")) {
    return "Email atau password masih salah. Coba cek lagi, ya.";
  }
  if (lower.includes("email not confirmed")) {
    return "Email kamu belum dikonfirmasi. Cek kotak masuk atau folder spam email kamu dulu, ya.";
  }
  if (
    lower.includes("user already registered") ||
    lower.includes("already been registered")
  ) {
    return "Email ini sudah terdaftar. Yuk langsung masuk saja.";
  }
  if (lower.includes("password should be at least")) {
    return "Password minimal 6 karakter biar akunmu lebih aman.";
  }
  if (
    lower.includes("unable to validate email address") ||
    lower.includes("invalid format") ||
    lower.includes("email address") && lower.includes("invalid")
  ) {
    return "Format email kamu belum valid. Coba periksa penulisannya lagi.";
  }
  if (
    lower.includes("rate limit") ||
    lower.includes("only request this after") ||
    lower.includes("too many requests")
  ) {
    return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi, ya.";
  }
  if (lower.includes("signup is disabled")) {
    return "Pendaftaran akun sedang ditutup sementara. Coba lagi nanti, ya.";
  }
  if (lower.includes("network") || lower.includes("failed to fetch")) {
    return "Gagal terhubung ke server. Cek koneksi internetmu lalu coba lagi.";
  }

  return "Ada kendala saat memproses permintaanmu. Coba lagi sebentar, ya.";
}
