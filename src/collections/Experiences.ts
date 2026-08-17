import type { CollectionConfig } from 'payload'

import { revalidateAfterChange } from '@/hooks/revalidate'

// Koleksi Experiences: riwayat kerja sebagai timeline di halaman About
export const Experiences: CollectionConfig = {
  slug: 'experiences',
  admin: {
    useAsTitle: 'role',
    defaultColumns: ['role', 'company', 'startDate', 'isCurrentJob'],
    group: 'Portfolio',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateAfterChange],
  },
  fields: [
    {
      name: 'role',
      type: 'text',
      required: true,
    },
    {
      name: 'company',
      type: 'text',
      required: true,
    },
    {
      name: 'startDate',
      type: 'date',
      required: true,
      admin: {
        date: { pickerAppearance: 'monthOnly' },
      },
    },
    {
      name: 'endDate',
      type: 'date',
      admin: {
        date: { pickerAppearance: 'monthOnly' },
      },
    },
    {
      name: 'isCurrentJob',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Jika aktif, tampilkan "Present" sebagai pengganti endDate',
      },
    },
    {
      name: 'description',
      type: 'textarea',
    },
  ],
}
