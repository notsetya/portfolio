import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/site/footer'
import { Header } from '@/components/site/header'
import { ThemeProvider } from '@/components/site/theme-provider'
import { getSiteSettings } from '@/lib/get-payload'

import '../globals.css'

// ISR: halaman di-revalidate 5 menit sekali, dan instan saat CMS berubah
// (revalidateAfterChange hook di semua collections/globals)
export const revalidate = 300

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const title = settings?.title ?? 'Portfolio'

  return {
    title: { default: title, template: `%s — ${title}` },
    description: settings?.description ?? undefined,
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const settings = await getSiteSettings()

  return (
    <html
      className={`${jakarta.variable} ${playfair.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
          enableSystem
        >
          <Header title={settings?.title ?? 'Portfolio'} />
          <main className="flex-1">{children}</main>
          <Footer settings={settings} />
        </ThemeProvider>
      </body>
    </html>
  )
}
