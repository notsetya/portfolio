import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: {
    // Lockout brute force login (default Payload — ditulis eksplisit untuk dokumentasi)
    maxLoginAttempts: 5,
    lockTime: 1000 * 60 * 10,
  },
  fields: [
    // Email added by default
    // Add more fields as needed
  ],
}
