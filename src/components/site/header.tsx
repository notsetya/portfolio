import Link from 'next/link'

import { ThemeToggle } from '@/components/site/theme-toggle'

const NAV = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

/** Sticky header — hairline border bawah, link dengan underline yang melebar dari tengah */
export function Header({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-10">
        <Link className="text-label-sm uppercase" href="/">
          {title}
        </Link>

        <nav className="flex items-center gap-6 md:gap-8">
          {NAV.map((item) => (
            <Link
              className="relative text-label-sm uppercase transition-colors after:absolute after:-bottom-1 after:left-1/2 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 after:content-[''] hover:text-muted-foreground hover:after:left-0 hover:after:w-full"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
