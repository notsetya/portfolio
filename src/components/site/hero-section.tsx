'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Hero } from '@/payload-types'

import { HeroBackground } from './hero-background'

/** Hero halaman Home — staggered entrance (fade + rise) via Framer Motion */
export function HeroSection({ hero }: { hero?: Hero | null }) {
  const reduce = useReducedMotion()

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
  }

  const item: Variants = reduce
    ? {}
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
      }

  const isAvailableForWork = hero?.isAvailableForWork ?? true
  const greeting = hero?.greeting ?? 'Hello — I am'
  const role = hero?.role ?? 'Developer'
  const shortDescription = hero?.shortDescription ?? ''
  const profileImage = typeof hero?.profileImage === 'object' ? hero.profileImage : null

  return (
    <motion.section
      animate="show"
      className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-12 overflow-hidden px-5 py-20 md:flex-row md:items-end md:px-8 lg:px-10 lg:py-40"
      initial="hidden"
      variants={container}
    >
      <HeroBackground />

      <div className="relative z-10 max-w-2xl">
        <motion.div variants={item}>
          <Badge className="gap-2 px-2.5 py-1 text-label-sm uppercase" variant="outline">
            <span
              className={`size-1.5 rounded-full ${isAvailableForWork ? 'bg-foreground' : 'bg-muted-foreground'}`}
            />
            {isAvailableForWork ? 'Available for work' : 'Not available'}
          </Badge>
        </motion.div>

        <motion.p
          className="mt-10 text-label-sm uppercase text-muted-foreground"
          variants={item}
        >
          {greeting}
        </motion.p>

        <motion.h1
          className="mt-4 text-[48px] leading-[52px] font-medium tracking-[-0.02em] md:text-headline-lg"
          variants={item}
        >
          {role}
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl text-body-lg text-muted-foreground"
          variants={item}
        >
          {shortDescription}
        </motion.p>

        <motion.div className="mt-10" variants={item}>
          <Button asChild className="h-auto px-6 py-3 text-label-sm uppercase" variant="outline">
            <Link href="/work">View Projects</Link>
          </Button>
        </motion.div>
      </div>

      {profileImage?.url ? (
        <motion.div
          className="relative z-10 w-full max-w-sm self-center overflow-hidden rounded-xl border md:self-end"
          variants={item}
        >
          <Image
            alt={profileImage.alt ?? role}
            className="aspect-square w-full object-cover grayscale transition-all duration-500 group-hover:scale-105"
            height={profileImage.height ?? 512}
            priority
            src={profileImage.url}
            width={profileImage.width ?? 512}
          />
        </motion.div>
      ) : null}
    </motion.section>
  )
}
