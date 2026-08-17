import 'dotenv/config'
import { getPayload } from 'payload'

import config from './payload.config'

/** Bungkus teks jadi struktur minimal Lexical richText */
const richText = (text: string) => ({
  root: {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        children: [{ type: 'text', text, version: 1 }],
        version: 1,
      },
    ],
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    version: 1,
  },
})

type Payload = Awaited<ReturnType<typeof getPayload>>

type SkillCategory = 'Frontend' | 'Backend' | 'Design' | 'Tools'

const upsertSkill = async (payload: Payload, name: string, category: SkillCategory): Promise<number> => {
  const existing = await payload.find({
    collection: 'skills',
    where: { name: { equals: name } },
    limit: 1,
  })

  if (existing.docs[0]) {
    await payload.update({
      collection: 'skills',
      id: existing.docs[0].id,
      data: { category },
    })
    return existing.docs[0].id
  }

  const doc = await payload.create({
    collection: 'skills',
    data: { name, category },
  })
  return doc.id
}

const upsertProject = async (payload: Payload, project: {
  title: string
  slug: string
  description: string
  techStack: number[]
  repoUrl: string
  liveDemoUrl: string
  isFeatured: boolean
}): Promise<void> => {
  const existing = await payload.find({
    collection: 'projects',
    where: { slug: { equals: project.slug } },
    limit: 1,
  })

  const data = {
    ...project,
    description: richText(project.description),
  }

  if (existing.docs[0]) {
    await payload.update({ collection: 'projects', id: existing.docs[0].id, data })
  } else {
    await payload.create({ collection: 'projects', data })
  }
}

const upsertExperience = async (
  payload: Payload,
  experience: {
    role: string
    company: string
    startDate: string
    endDate?: string
    isCurrentJob: boolean
    description: string
  },
): Promise<void> => {
  const existing = await payload.find({
    collection: 'experiences',
    where: {
      and: [
        { role: { equals: experience.role } },
        { company: { equals: experience.company } },
      ],
    },
    limit: 1,
  })

  if (existing.docs[0]) {
    await payload.update({ collection: 'experiences', id: existing.docs[0].id, data: experience })
  } else {
    await payload.create({ collection: 'experiences', data: experience })
  }
}

/**
 * Seed data awal agar halaman frontend tidak kosong.
 * Idempoten — aman dijalankan ulang (upsert per name/slug/role+company).
 * Jalankan: pnpm seed
 */
const run = async () => {
  const payload = await getPayload({ config })

  // --- SiteSettings (global) ---
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      title: 'Maya Torres',
      description:
        'Personal portfolio of Maya Torres — frontend engineer crafting performant, accessible web experiences.',
      socialLinks: [
        { platform: 'GitHub', url: 'https://github.com/example' },
        { platform: 'LinkedIn', url: 'https://linkedin.com/in/example' },
        { platform: 'Email', url: 'mailto:hello@example.com' },
      ],
    },
  })

  // --- Hero (global) ---
  await payload.updateGlobal({
    slug: 'hero',
    data: {
      greeting: 'Hello — I am',
      role: 'Frontend Engineer',
      shortDescription:
        'I craft performant, accessible web experiences and design systems — obsessed with the details that turn interfaces into quiet, confident products.',
      isAvailableForWork: true,
    },
  })

  // --- Skills ---
  const skillNames: Record<string, SkillCategory> = {
    React: 'Frontend',
    TypeScript: 'Frontend',
    'Next.js': 'Frontend',
    'Tailwind CSS': 'Frontend',
    'Node.js': 'Backend',
    PostgreSQL: 'Backend',
    Figma: 'Design',
    'Design Systems': 'Design',
    Accessibility: 'Design',
    Git: 'Tools',
    Docker: 'Tools',
    'CI/CD': 'Tools',
  }
  const skillIds: Record<string, number> = {}
  for (const [name, category] of Object.entries(skillNames)) {
    skillIds[name] = await upsertSkill(payload, name, category)
  }

  // --- Projects (1 featured) ---
  const projects = [
    {
      title: 'Atlas Design System',
      slug: 'atlas-design-system',
      description:
        'A token-driven design system serving 12 product teams with 200+ accessible components.',
      techStack: ['React', 'TypeScript', 'Design Systems'],
      repoUrl: 'https://github.com/example/atlas',
      liveDemoUrl: 'https://atlas.example.com',
      isFeatured: true,
    },
    {
      title: 'Lumen Dashboard',
      slug: 'lumen-dashboard',
      description:
        'Real-time analytics dashboard processing 2M events/day with sub-second query responses.',
      techStack: ['React', 'Node.js', 'PostgreSQL'],
      repoUrl: 'https://github.com/example/lumen',
      liveDemoUrl: 'https://lumen.example.com',
      isFeatured: false,
    },
    {
      title: 'Editorial Blog Engine',
      slug: 'editorial-blog-engine',
      description: 'Headless CMS frontend with rich-text editing and sub-second page loads.',
      techStack: ['Next.js', 'Tailwind CSS', 'TypeScript'],
      repoUrl: 'https://github.com/example/editorial',
      liveDemoUrl: 'https://editorial.example.com',
      isFeatured: false,
    },
  ]

  for (const project of projects) {
    await upsertProject(payload, {
      ...project,
      techStack: project.techStack.map((name) => skillIds[name]),
    })
  }

  // --- Experiences ---
  const experiences = [
    {
      role: 'Senior Frontend Engineer',
      company: 'Vercel',
      startDate: '2022-06-01',
      isCurrentJob: true,
      description:
        'Leading design system adoption across the platform; shipping performance-focused UI infrastructure.',
    },
    {
      role: 'Frontend Engineer',
      company: 'Stripe',
      startDate: '2020-03-01',
      endDate: '2022-05-01',
      isCurrentJob: false,
      description:
        'Built checkout flows used by millions of merchants; improved payment page load times by 40%.',
    },
    {
      role: 'UI Engineer',
      company: 'Shopify',
      startDate: '2018-07-01',
      endDate: '2020-02-01',
      isCurrentJob: false,
      description: 'Developed accessible storefront themes and reusable component libraries.',
    },
  ]

  for (const experience of experiences) {
    await upsertExperience(payload, experience)
  }

  console.log('✅ Seed complete. Run `pnpm dev` and open http://localhost:3000')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
