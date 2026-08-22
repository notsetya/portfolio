import Link from 'next/link'

import { HeroSection } from '@/components/site/hero-section'
import { ProjectList } from '@/components/site/project-list'
import { Button } from '@/components/ui/button'
import { getPayloadClient } from '@/lib/get-payload'

import type { Project } from '@/payload-types'

export default async function HomePage() {
  let hero = null
  let featuredDocs: Project[] = []

  try {
    const payload = await getPayloadClient()
    hero = await payload.findGlobal({ slug: 'hero', depth: 1 })
    const featured = await payload.find({
      collection: 'projects',
      where: { isFeatured: { equals: true } },
      limit: 3,
      sort: '-createdAt',
      depth: 1,
    })
    featuredDocs = featured.docs
  } catch (err) {
    console.warn('[Payload] Could not fetch home page data:', err instanceof Error ? err.message : err)
  }

  return (
    <>
      <HeroSection hero={hero} />

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-20 md:px-8 lg:px-10 lg:pb-40">
        <p className="text-label-sm uppercase text-muted-foreground">Featured Work</p>

        <ProjectList numbered projects={featuredDocs} />

        <div className="mt-12">
          <Button asChild className="h-auto px-6 py-3 text-label-sm uppercase" variant="outline">
            <Link href="/work">View All Projects</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
