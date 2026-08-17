import { revalidatePath } from 'next/cache'

/**
 * Invalidate semua halaman frontend saat konten CMS berubah (admin/API/seed).
 * Dipasang sebagai afterChange hook di semua collections & globals.
 * try/catch: hook juga jalan di luar konteks Next (mis. script seed) di mana
 * revalidatePath melempar Invariant.
 */
export const revalidateAfterChange = async (): Promise<void> => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // di luar request scope — abaikan
  }
}
