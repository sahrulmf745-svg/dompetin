"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { translateAuthError } from "@/lib/supabase/auth-errors";

export interface RegisterResult {
  ok: boolean;
  errorMessage?: string;
}

export async function registerUser(
  email: string,
  password: string
): Promise<RegisterResult> {
  const trimmedEmail = email.trim();

  try {
    const headerList = await headers();
    const host = headerList.get("host");
    const proto = headerList.get("x-forwarded-proto") ?? "http";
    const origin = headerList.get("origin") ?? (host ? `${proto}://${host}` : null);

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email: trimmedEmail,
      password,
      options: origin
        ? { emailRedirectTo: `${origin}/auth/confirm` }
        : undefined,
    });

    if (error) {
      console.error({
        message: error.message,
        status: error.status,
      });
      return {
        ok: false,
        errorMessage: translateAuthError(error.message),
      };
    }

    // Jika proteksi enumerasi email aktif dan email sudah terdaftar,
    // Supabase mengembalikan user dengan array identities kosong.
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      return {
        ok: false,
        errorMessage: "Email ini sudah terdaftar. Yuk langsung masuk saja.",
      };
    }

    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    const status =
      typeof err === "object" &&
      err !== null &&
      "status" in err &&
      typeof (err as { status?: unknown }).status === "number"
        ? (err as { status: number }).status
        : undefined;

    console.error({
      message,
      status,
    });

    return {
      ok: false,
      errorMessage:
        message.toLowerCase().includes("url and key are required")
          ? "Layanan pendaftaran belum dikonfigurasi di server."
          : "Pendaftaran gagal diproses di server. Coba lagi sebentar, ya.",
    };
  }
}
