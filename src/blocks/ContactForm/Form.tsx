'use client'
import React, { useState } from 'react'

import { Button } from '@/components/ui/button'

const SERVICES = ['Morning Preschool', 'Afternoon Preschool', 'KinderCare Afterschool care', 'Summer Camps', 'Family Farm Programs', 'Other']
const HEARD = ['Word of Mouth', 'Google', 'Social Media', 'Local News']
const field = 'flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'

export function ContactForm({ successMessage, submitLabel }: { successMessage?: string | null; submitLabel?: string | null }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    if (form.get('website')) return // honeypot
    setState('sending')
    try {
      const res = await fetch('/api/contact-submissions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          phone: form.get('phone') || undefined,
          services: form.getAll('services'),
          heardFrom: form.get('heardFrom') || undefined,
          message: form.get('message') || undefined,
        }),
      })
      setState(res.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return <p role="status" className="container max-w-xl py-8 text-center text-lg font-medium">{successMessage || 'Thank you!'}</p>
  }

  return (
    <form onSubmit={onSubmit} className="container max-w-xl space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="cf-name" className="text-sm font-medium">Name *</label>
        <input id="cf-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="cf-email" className="text-sm font-medium">Email *</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="cf-phone" className="text-sm font-medium">Phone</label>
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">What services are you interested in?</legend>
        {SERVICES.map((s) => (
          <label key={s} className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="services" value={s} className="size-4 rounded border" /> {s}
          </label>
        ))}
      </fieldset>
      <div className="space-y-1.5">
        <label htmlFor="cf-heard" className="text-sm font-medium">How did you hear about us?</label>
        <select id="cf-heard" name="heardFrom" defaultValue="" className={field}>
          <option value="">Select…</option>
          {HEARD.map((h) => <option key={h}>{h}</option>)}
        </select>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="cf-message" className="text-sm font-medium">Message</label>
        <textarea id="cf-message" name="message" rows={5} className={`${field} h-auto py-2`} />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : submitLabel || 'Submit'}</Button>
      {state === 'error' && <p role="alert" className="text-sm text-destructive">Something went wrong. Please try again or call us.</p>}
    </form>
  )
}
