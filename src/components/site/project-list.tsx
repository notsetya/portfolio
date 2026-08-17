'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

import { Badge } from '@/components/ui/badge'
import type { Project } from '@/payload-types'

type Thumb = { url: string; alt: string; width: number; height: number }

/**
 * Editorial list project — reveal per baris.
 * Thumbnail grayscale→warna saat hover + floating preview mengikuti kursor (desktop).
 */
export function ProjectList({
  projects,
  numbered = false,
}: {
  projects: Project[]
  numbered?: boolean
}) {
  const reduce = useReducedMotion()
  const [activeThumb, setActiveThumb] = useState<Thumb | null>(null)

  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)
  const x = useSpring(mx, { stiffness: 250, damping: 25 })
  const y = useSpring(my, { stiffness: 250, damping: 25 })

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        mx.set(e.clientX + 24)
        my.set(e.clientY + 24)
      }}
    >
      <div className="divide-y">
        {projects.map((project, i) => {
          const thumbnail = typeof project.thumbnail === 'object' ? project.thumbnail : null
          const skills =
            project.techStack?.map((skill) => (typeof skill === 'object' ? skill.name : skill)) ??
            []

          return (
            <motion.article
              className="group flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              key={project.id}
              onMouseEnter={() =>
                thumbnail?.url &&
                setActiveThumb({
                  url: thumbnail.url,
                  alt: thumbnail.alt ?? project.title,
                  width: thumbnail.width ?? 640,
                  height: thumbnail.height ?? 480,
                })
              }
              onMouseLeave={() => setActiveThumb(null)}
              transition={{ duration: 0.6, ease: 'easeOut', delay: (i % 3) * 0.08 }}
              viewport={{ once: true, margin: '-80px' }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              {numbered && (
                <span className="text-label-sm uppercase text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}

              {thumbnail?.url && (
                <div className="w-full shrink-0 overflow-hidden rounded-xl border lg:hidden">
                  <Image
                    alt={thumbnail.alt ?? project.title}
                    className="aspect-[4/3] w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    height={thumbnail.height ?? 480}
                    sizes="(min-width: 1024px) 288px, 100vw"
                    src={thumbnail.url}
                    width={thumbnail.width ?? 640}
                  />
                </div>
              )}

              <div className="flex-1">
                <h2 className="text-headline-md">{project.title}</h2>

                {skills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge className="text-label-sm uppercase" key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-6">
                {project.repoUrl && (
                  <a
                    className="text-label-sm uppercase transition-colors hover:text-muted-foreground"
                    href={project.repoUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Code →
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    className="text-label-sm uppercase transition-colors hover:text-muted-foreground"
                    href={project.liveDemoUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Live →
                  </a>
                )}
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Floating preview mengikuti kursor — desktop hanya */}
      {activeThumb && (
        <div className="pointer-events-none fixed inset-0 z-50 hidden lg:block">
          <motion.div
            className="absolute left-0 top-0 overflow-hidden rounded-xl border bg-background"
            style={{ x, y }}
          >
            <Image
              alt={activeThumb.alt}
              className="aspect-[4/3] w-80 object-cover"
              height={activeThumb.height}
              src={activeThumb.url}
              width={activeThumb.width}
            />
          </motion.div>
        </div>
      )}
    </div>
  )
}
