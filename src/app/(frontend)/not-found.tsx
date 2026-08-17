import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-5 py-20 md:px-8 lg:px-10 lg:py-40">
      <p className="text-label-sm uppercase text-muted-foreground">404</p>
      <h1 className="text-[48px] leading-[52px] font-medium tracking-[-0.02em] md:text-headline-lg">
        Page not found
      </h1>
      <Button asChild className="h-auto px-6 py-3 text-label-sm uppercase" variant="outline">
        <Link href="/">Back to Home</Link>
      </Button>
    </section>
  )
}
