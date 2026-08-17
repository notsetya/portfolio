import type { GlobalConfig } from 'payload'

import { revalidateAfterChange } from '@/hooks/revalidate'

// Global SiteSettings: identitas situs & social links, satu instance
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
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
      admin: {
        description: 'Judul situs — dipakai untuk metadata & wordmark header',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Deskripsi singkat untuk SEO meta description',
      },
    },
    {
      name: 'socialLinks',
      type: 'array',
      admin: {
        description: 'Tampil di footer',
      },
      fields: [
        {
          name: 'platform',
          type: 'text',
          required: true,
          admin: {
            description: 'Contoh: GitHub, LinkedIn, Twitter/X',
          },
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
