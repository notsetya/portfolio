import { Reveal } from '@/components/site/reveal'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

import ContactForm from './ContactForm'

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-8 lg:px-10 lg:py-40">
      <Reveal>
        <p className="text-label-sm uppercase text-muted-foreground">Contact</p>
        <h1 className="mt-4 text-[48px] leading-[52px] font-medium tracking-[-0.02em] md:text-headline-lg">
          Let&apos;s Talk
        </h1>
      </Reveal>

      <Separator className="my-10" />

      <Reveal delay={0.1}>
        <Card className="max-w-xl ring-1 ring-foreground/10">
          <CardHeader className="border-b">
            <CardTitle className="text-headline-md">Send a message</CardTitle>
            <CardDescription className="text-body-md">
              Tell me about your project — I usually reply within a day.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <ContactForm />
          </CardContent>
        </Card>
      </Reveal>
    </section>
  )
}
