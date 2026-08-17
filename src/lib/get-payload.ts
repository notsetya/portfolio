import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { cache } from 'react'

import type { SiteSetting } from '@/payload-types'

/**
 * Single source of truth untuk mengakses Payload Local API.
 * Di-cache per request (React cache).
 */
export const getPayloadClient = cache(async () => getPayload({ config: configPromise }))

/** SiteSettings global — dipakai layout, header & footer */
export const getSiteSettings = cache(async (): Promise<SiteSetting | null> => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 0 }).catch(() => null)
})
