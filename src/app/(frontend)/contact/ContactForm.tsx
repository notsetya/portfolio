'use client'

import { CircleCheck, CircleX } from 'lucide-react'
import { useActionState } from 'react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

import { submitMessage } from './actions'

const rounded = 'rounded-[12px]'

/** Form kontak — field sesuai koleksi Messages (name, email, message) */
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitMessage, { ok: false })

  if (state.ok) {
    return (
      <Alert className={rounded}>
        <CircleCheck />
        <AlertTitle>Message sent</AlertTitle>
        <AlertDescription>Thanks! I&apos;ll get back to you soon.</AlertDescription>
      </Alert>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label className="text-label-sm uppercase" htmlFor="name">
          Name
        </Label>
        <Input
          className={`${rounded} h-12 px-4`}
          id="name"
          name="name"
          placeholder="Your name"
          required
          type="text"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-label-sm uppercase" htmlFor="email">
          Email
        </Label>
        <Input
          className={`${rounded} h-12 px-4`}
          id="email"
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-label-sm uppercase" htmlFor="message">
          Message
        </Label>
        <Textarea
          className={`${rounded} min-h-32 px-4 py-3`}
          id="message"
          name="message"
          placeholder="Tell me about your project…"
          required
          rows={5}
        />
      </div>

      {state.error && (
        <Alert className={rounded} variant="destructive">
          <CircleX />
          <AlertTitle>Something went wrong</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      <div>
        <Button
          className="h-auto px-6 py-3 text-label-sm uppercase"
          disabled={pending}
          type="submit"
          variant="outline"
        >
          {pending ? 'Sending…' : 'Send Message'}
        </Button>
      </div>
    </form>
  )
}
