import { Separator } from '@/components/ui/separator'
import type { SiteSetting } from '@/payload-types'

export function Footer({ settings }: { settings: SiteSetting | null }) {
  return (
    <footer className="border-t">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-10">
        <Separator className="my-8 lg:my-10" />
        <div className="flex flex-col gap-8 pb-16 md:flex-row md:items-center md:justify-between lg:pb-24">
          <p className="text-label-sm uppercase text-muted-foreground">
            {settings?.title ?? 'Portfolio'}
          </p>

          {settings?.socialLinks?.length ? (
            <div className="flex flex-wrap gap-6">
              {settings.socialLinks.map((link) => (
                <a
                  className="text-label-sm uppercase transition-colors hover:text-muted-foreground"
                  href={link.url}
                  key={link.id}
                  rel="noopener noreferrer"
                  target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                >
                  {link.platform}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
