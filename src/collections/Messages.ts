import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'

import { rateLimitContact } from '@/hooks/rate-limit-contact'
import { revalidateAfterChange } from '@/hooks/revalidate'

/** Kirim notifikasi email ke owner saat pesan kontak baru masuk */
const notifyOnNewMessage: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc

  const to = process.env.CONTACT_TO_EMAIL
  if (!to) {
    req.payload.logger.warn('Skipping email notification: CONTACT_TO_EMAIL is not set in environment variables.')
    return doc
  }

  try {
    await req.payload.sendEmail({
      to,
      subject: `New message from ${doc.name}`,
      text: `From: ${doc.name} <${doc.email}>\n\n${doc.message}\n\n— portfolio contact form`,
    })
    req.payload.logger.info(`Contact notification email sent to ${to}`)
  } catch (err) {
    req.payload.logger.error(`Failed to send contact notification: ${err}`)
  }

  return doc
}

// Koleksi Messages: menampung data dari Contact Form
// create dibuka untuk publik (form), read/update/delete hanya untuk admin
export const Messages: CollectionConfig = {
  slug: 'messages',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'createdAt'],
    group: 'Portfolio',
  },
  access: {
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeChange: [rateLimitContact],
    afterChange: [revalidateAfterChange, notifyOnNewMessage],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
  ],
}
