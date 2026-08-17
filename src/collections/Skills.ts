import type { CollectionConfig } from 'payload'

import { revalidateAfterChange } from '@/hooks/revalidate'

// Koleksi Skills: nama skill + kategori + ikon (Media upload ATAU teks SVG)
export const Skills: CollectionConfig = {
  slug: 'skills',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category'],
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
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      options: ['Frontend', 'Backend', 'Design', 'Tools'],
      required: true,
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Icon sebagai file upload (opsional)',
      },
    },
    {
      name: 'iconSvg',
      type: 'text',
      admin: {
        description: 'Alternatif icon: teks SVG, nama icon, atau URL (opsional)',
      },
    },
  ],
}
