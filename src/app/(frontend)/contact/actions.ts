'use server'

import { getPayloadClient } from '@/lib/get-payload'

/**
 * Server Action untuk Contact Form.
 * Menyimpan pesan ke koleksi Messages lewat Payload Local API.
 */
export async function submitMessage(
  prevState: { ok: boolean; error?: string },
  formData: FormData,
) {
  const payload = await getPayloadClient()

  const data = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    message: String(formData.get('message') ?? ''),
  }

  try {
    await payload.create({ collection: 'messages', data })
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed to send' }
  }
}
