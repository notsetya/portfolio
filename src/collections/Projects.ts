import type { CollectionConfig } from 'payload'

import { revalidateAfterChange } from '@/hooks/revalidate'

// Koleksi Projects: karya yang ditampilkan di halaman Work & Home
export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'isFeatured', 'liveDemoUrl'],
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'Identifier unik untuk URL: /work/{slug}',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      // Relasi ke koleksi Skills, boleh banyak (many-to-many)
      name: 'techStack',
      type: 'relationship',
      relationTo: 'skills',
      hasMany: true,
    },
    {
      name: 'repoUrl',
      type: 'text',
    },
    {
      name: 'liveDemoUrl',
      type: 'text',
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Tampilkan di section "Featured" pada halaman Home',
      },
    },
  ],
}
