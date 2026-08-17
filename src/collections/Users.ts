import type { CollectionConfig } from 'payload'

import { revalidateAfterChange } from '@/hooks/revalidate'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  hooks: {
    afterChange: [revalidateAfterChange],
  },
  fields: [
    // Email added by default
    // Add more fields as needed
  ],
}
