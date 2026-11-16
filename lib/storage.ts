import { useSyncExternalStore } from "react";
import { getDayDifference, getLocalDateString } from "@/data/tantangan";

// Kunci penyimpanan localStorage
export const STORAGE_KEYS = {
  MODUL_PROGRESS: "dompetin_modul_progress",
  TANTANGAN_DATA: "dompetin_tantangan_data",
} as const;

/**
 * Hook untuk memastikan kode yang membaca browser/localStorage
 * hanya berjalan setelah komponen terpasang (mounted) di client.
 * Menghindari error hydration dan peringatan setState di useEffect.
 */
const emptySubscribe = () => () => {};

export function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/* =========================================================================
   1. PENYIMPANAN PROGRES MODUL
   ========================================================================= */

export interface ModulProgress {
  selesai: boolean;
  skorTerbaik: number;
  totalSoal: number;
  terakhirDiperbarui?: string;
}

export type SemuaModulProgress = Record<string, ModulProgress>;

/**
 * Membaca seluruh data progres modul dari localStorage.
 * Aman dipanggil di browser (mengembalikan objek kosong jika gagal atau di server).
 */
export function getSemuaModulProgress(): SemuaModulProgress {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.MODUL_PROGRESS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch (error) {
    console.error("Gagal membaca progres modul dari localStorage:", error);
    return {};
  }
}

/**
 * Membaca progres satu modul tertentu berdasarkan slug.
 */
export function getSingleModulProgress(slug: string): ModulProgress | null {
  const semua = getSemuaModulProgress();
  return semua[slug] || null;
}

/**
 * Menyimpan atau memperbarui progres modul di localStorage.
 * Status otomatis menjadi selesai = true, dan skor terbaik dipertahankan nilai tertingginya.
 */
export function saveModulProgress(
  slug: string,
  skor: number,
  totalSoal: number
): ModulProgress {
  if (typeof window === "undefined") {
    return { selesai: true, skorTerbaik: skor, totalSoal };
  }

  try {
    const semua = getSemuaModulProgress();
    const existing = semua[slug];

    // Ambil skor tertinggi jika sebelumnya sudah pernah mengerjakan
    const skorTerbaik = existing
      ? Math.max(existing.skorTerbaik ?? 0, skor)
      : skor;

    const dataBaru: ModulProgress = {
      selesai: true,
      skorTerbaik,
      totalSoal,
      terakhirDiperbarui: new Date().toISOString(),
    };

    semua[slug] = dataBaru;
    window.localStorage.setItem(
      STORAGE_KEYS.MODUL_PROGRESS,
      JSON.stringify(semua)
    );

    return dataBaru;
  } catch (error) {
    console.error("Gagal menyimpan progres modul ke localStorage:", error);
    return { selesai: true, skorTerbaik: skor, totalSoal };
  }
}

/**
 * Menandai modul sebagai selesai tanpa kuis (misalnya modul materi murni).
 */
export function markModulSelesai(slug: string): ModulProgress {
  if (typeof window === "undefined") {
    return { selesai: true, skorTerbaik: 0, totalSoal: 0 };
  }

  try {
    const semua = getSemuaModulProgress();
    const existing = semua[slug];

    const dataBaru: ModulProgress = {
      selesai: true,
      skorTerbaik: existing?.skorTerbaik ?? 0,
      totalSoal: existing?.totalSoal ?? 0,
      terakhirDiperbarui: new Date().toISOString(),
    };

    semua[slug] = dataBaru;
    window.localStorage.setItem(
      STORAGE_KEYS.MODUL_PROGRESS,
      JSON.stringify(semua)
    );

    return dataBaru;
  } catch (error) {
    console.error("Gagal menandai modul selesai ke localStorage:", error);
    return { selesai: true, skorTerbaik: 0, totalSoal: 0 };
  }
}

/* =========================================================================
   2. PENYIMPANAN TANTANGAN HARIAN, STREAK, DAN POIN
   ========================================================================= */

export interface TantanganStorageData {
  streak: number;
  totalPoints: number;
  lastCompletedDate: string | null; // format YYYY-MM-DD
  completedDates: string[]; // daftar YYYY-MM-DD yang pernah selesai
}

export interface StatusTantanganHariIni {
  streak: number;
  totalPoints: number;
  lastCompletedDate: string | null;
  isCompletedToday: boolean;
  streakMissed: boolean; // Menandakan apakah streak baru saja di-reset karena ada hari terlewat
}

export const DEFAULT_STATUS_TANTANGAN: StatusTantanganHariIni = {
  streak: 0,
  totalPoints: 0,
  lastCompletedDate: null,
  isCompletedToday: false,
  streakMissed: false,
};

const DEFAULT_TANTANGAN_DATA: TantanganStorageData = {
  streak: 0,
  totalPoints: 0,
  lastCompletedDate: null,
  completedDates: [],
};

/**
 * Membaca data tantangan dari localStorage dan memeriksa status streak hari ini.
 * Jika ada hari yang terlewat (selisih hari > 1), streak otomatis di-reset ke 0.
 */
export function getTantanganStatus(
  todayDateStr: string = getLocalDateString(new Date())
): StatusTantanganHariIni {
  if (typeof window === "undefined") {
    return DEFAULT_STATUS_TANTANGAN;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.TANTANGAN_DATA);
    let data: TantanganStorageData = DEFAULT_TANTANGAN_DATA;

    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed === "object" && parsed !== null) {
        data = {
          streak: typeof parsed.streak === "number" ? parsed.streak : 0,
          totalPoints:
            typeof parsed.totalPoints === "number" ? parsed.totalPoints : 0,
          lastCompletedDate:
            typeof parsed.lastCompletedDate === "string"
              ? parsed.lastCompletedDate
              : null,
          completedDates: Array.isArray(parsed.completedDates)
            ? parsed.completedDates
            : [],
        };
      }
    }

    // Jika belum pernah menyelesaikan tantangan sama sekali
    if (!data.lastCompletedDate) {
      return {
        streak: 0,
        totalPoints: data.totalPoints,
        lastCompletedDate: null,
        isCompletedToday: false,
        streakMissed: false,
      };
    }

    const diff = getDayDifference(data.lastCompletedDate, todayDateStr);

    // Kasus 1: Sudah diselesaikan hari ini (diff === 0)
    if (diff === 0) {
      return {
        streak: data.streak,
        totalPoints: data.totalPoints,
        lastCompletedDate: data.lastCompletedDate,
        isCompletedToday: true,
        streakMissed: false,
      };
    }

    // Kasus 2: Terakhir selesai kemarin (diff === 1)
    // Streak masih utuh dan aktif, tetapi tantangan hari ini belum selesai
    if (diff === 1) {
      return {
        streak: data.streak,
        totalPoints: data.totalPoints,
        lastCompletedDate: data.lastCompletedDate,
        isCompletedToday: false,
        streakMissed: false,
      };
    }

    // Kasus 3: Terlewat minimal 1 hari (diff > 1)
    // "Streak kembali ke 0 kalau ada hari yang terlewat."
    if (diff > 1) {
      // Simpan streak = 0 kembali ke localStorage agar tersinkronisasi
      const resetData: TantanganStorageData = {
        ...data,
        streak: 0,
      };
      window.localStorage.setItem(
        STORAGE_KEYS.TANTANGAN_DATA,
        JSON.stringify(resetData)
      );

      return {
        streak: 0,
        totalPoints: data.totalPoints,
        lastCompletedDate: data.lastCompletedDate,
        isCompletedToday: false,
        streakMissed: true,
      };
    }

    // Tanggal perangkat aneh (mundur ke masa lalu)
    return {
      streak: data.streak,
      totalPoints: data.totalPoints,
      lastCompletedDate: data.lastCompletedDate,
      isCompletedToday: false,
      streakMissed: false,
    };
  } catch (error) {
    console.error("Gagal membaca data tantangan dari localStorage:", error);
    return DEFAULT_STATUS_TANTANGAN;
  }
}

/**
 * Menyimpan penyelesaian tantangan hari ini ke localStorage:
 * - Menambah poin ke totalPoints
 * - Menambah streak (+1 jika kemarin selesai, atau menjadi 1 jika baru/setelah terlewat)
 * - Mencatat lastCompletedDate = todayDateStr
 */
export function completeDailyTantangan(
  todayDateStr: string = getLocalDateString(new Date()),
  poin: number = 10
): StatusTantanganHariIni {
  if (typeof window === "undefined") {
    return {
      streak: 1,
      totalPoints: poin,
      lastCompletedDate: todayDateStr,
      isCompletedToday: true,
      streakMissed: false,
    };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.TANTANGAN_DATA);
    let data: TantanganStorageData = DEFAULT_TANTANGAN_DATA;

    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed === "object" && parsed !== null) {
        data = {
          streak: typeof parsed.streak === "number" ? parsed.streak : 0,
          totalPoints:
            typeof parsed.totalPoints === "number" ? parsed.totalPoints : 0,
          lastCompletedDate:
            typeof parsed.lastCompletedDate === "string"
              ? parsed.lastCompletedDate
              : null,
          completedDates: Array.isArray(parsed.completedDates)
            ? parsed.completedDates
            : [],
        };
      }
    }

    // Jika sudah selesai hari ini, jangan gandakan poin atau streak
    if (data.lastCompletedDate === todayDateStr) {
      return {
        streak: data.streak,
        totalPoints: data.totalPoints,
        lastCompletedDate: todayDateStr,
        isCompletedToday: true,
        streakMissed: false,
      };
    }

    let newStreak = 1;
    if (data.lastCompletedDate) {
      const diff = getDayDifference(data.lastCompletedDate, todayDateStr);
      if (diff === 1) {
        // Beruntun dari kemarin!
        newStreak = data.streak + 1;
      } else {
        // Terlewat atau pertama kali setelah reset
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }

    const newTotalPoints = data.totalPoints + poin;
    const newCompletedDates = data.completedDates.includes(todayDateStr)
      ? data.completedDates
      : [...data.completedDates, todayDateStr];

    const updatedData: TantanganStorageData = {
      streak: newStreak,
      totalPoints: newTotalPoints,
      lastCompletedDate: todayDateStr,
      completedDates: newCompletedDates,
    };

    window.localStorage.setItem(
      STORAGE_KEYS.TANTANGAN_DATA,
      JSON.stringify(updatedData)
    );

    return {
      streak: newStreak,
      totalPoints: newTotalPoints,
      lastCompletedDate: todayDateStr,
      isCompletedToday: true,
      streakMissed: false,
    };
  } catch (error) {
    console.error("Gagal menyimpan penyelesaian tantangan ke localStorage:", error);
    return {
      streak: 1,
      totalPoints: poin,
      lastCompletedDate: todayDateStr,
      isCompletedToday: true,
      streakMissed: false,
    };
  }
}
