import type { GlobalConfig } from 'payload'

import { revalidateAfterChange } from '@/hooks/revalidate'

// Global HeroSection: konten hero halaman Home, hanya satu instance
export const Hero: GlobalConfig = {
  slug: 'hero',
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
      name: 'greeting',
      type: 'text',
      required: true,
      admin: {
        description: 'Contoh: Hello, saya',
      },
    },
    {
      name: 'role',
      type: 'text',
      required: true,
      admin: {
        description: 'Contoh: Frontend Engineer',
      },
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      required: true,
    },
    {
      name: 'isAvailableForWork',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'profileImage',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
