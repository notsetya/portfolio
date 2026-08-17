import { Reveal } from '@/components/site/reveal'
import { ProjectList } from '@/components/site/project-list'
import { getPayloadClient } from '@/lib/get-payload'

export default async function WorkPage() {
  const payload = await getPayloadClient()

  const projects = await payload.find({
    collection: 'projects',
    sort: '-createdAt',
    depth: 1,
    pagination: false,
  })

  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-8 lg:px-10 lg:py-40">
      <Reveal>
        <p className="text-label-sm uppercase text-muted-foreground">Projects</p>
        <h1 className="mt-4 text-[48px] leading-[52px] font-medium tracking-[-0.02em] md:text-headline-lg">
          Selected Works
        </h1>
      </Reveal>

      <ProjectList projects={projects.docs} />
    </section>
  )
}
