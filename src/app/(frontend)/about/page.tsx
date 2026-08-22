import { Reveal } from '@/components/site/reveal'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { getPayloadClient } from '@/lib/get-payload'

import type { Skill, Experience } from '@/payload-types'

const CATEGORIES = ['Frontend', 'Backend', 'Design', 'Tools'] as const

/** Format tanggal Payload (YYYY-MM-DD) jadi "Jun 2022" */
function formatDate(value?: string | null): string {
  if (!value) return ''
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(
    new Date(value),
  )
}

export default async function AboutPage() {
  let skillDocs: Skill[] = []
  let experienceDocs: Experience[] = []

  try {
    const payload = await getPayloadClient()

    const skills = await payload.find({
      collection: 'skills',
      sort: 'name',
      depth: 0,
      pagination: false,
    })
    skillDocs = skills.docs

    const experiences = await payload.find({
      collection: 'experiences',
      sort: '-startDate',
      depth: 0,
      pagination: false,
    })
    experienceDocs = experiences.docs
  } catch (err) {
    console.warn('[Payload] Could not fetch about page data:', err instanceof Error ? err.message : err)
  }

  const grouped = CATEGORIES.map((category) => ({
    category,
    items: skillDocs.filter((skill) => skill.category === category),
  })).filter((group) => group.items.length > 0)

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-8 lg:px-10 lg:py-40">
      {/* ===== SKILLS ===== */}
      <Reveal>
        <p className="text-label-sm uppercase text-muted-foreground">Skills</p>
        <h1 className="mt-4 text-[48px] leading-[52px] font-medium tracking-[-0.02em] md:text-headline-lg">
          About
        </h1>

        <div className="mt-16 divide-y">
          {grouped.map((group) => (
            <div
              className="flex flex-col gap-4 py-8 md:flex-row md:gap-12"
              key={group.category}
            >
              <h2 className="w-40 shrink-0 text-body-lg">{group.category}</h2>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Badge className="text-label-sm uppercase" key={skill.id} variant="outline">
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* ===== EXPERIENCE ===== */}
      <Separator className="my-20 lg:my-40" />

      <Reveal>
        <p className="text-label-sm uppercase text-muted-foreground">Experience</p>

        <div className="mt-8 divide-y">
          {experienceDocs.map((exp) => (
            <article
              className="flex flex-col gap-4 py-8 md:flex-row md:justify-between md:gap-12"
              key={exp.id}
            >
              <div className="max-w-2xl">
                <h2 className="text-headline-md">
                  {exp.role} · {exp.company}
                </h2>
                {exp.isCurrentJob && (
                  <span className="mt-3 inline-flex items-center gap-2 text-label-sm uppercase">
                    <span className="size-1.5 rounded-full bg-foreground" />
                    Current
                  </span>
                )}
                {exp.description && (
                  <p className="mt-4 text-body-md text-muted-foreground">{exp.description}</p>
                )}
              </div>
              <p className="shrink-0 text-label-sm uppercase text-muted-foreground">
                {formatDate(exp.startDate)} —{' '}
                {exp.isCurrentJob ? 'Present' : formatDate(exp.endDate)}
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
