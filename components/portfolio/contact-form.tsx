'use client'

import { CheckCircle2, Loader2, Send, TriangleAlert } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { profile } from '@/lib/content'

type FieldName = 'name' | 'email' | 'subject' | 'message'
type FieldErrors = Partial<Record<FieldName, string>>
type Status = 'idle' | 'loading' | 'success' | 'error'

const EMPTY_VALUES: Record<FieldName, string> = { name: '', email: '', subject: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your name.'
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Enter a subject.'
  if (values.message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

const fieldClass =
  'w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none disabled:opacity-60 aria-[invalid=true]:border-destructive'

export function ContactForm() {
  const formId = useId()
  const [values, setValues] = useState(EMPTY_VALUES)
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [feedback, setFeedback] = useState('')

  const loading = status === 'loading'

  function update(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return

    const clientErrors = validate(values)
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors)
      setStatus('idle')
      return
    }

    setStatus('loading')
    setFeedback('')
    setErrors({})

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website }),
      })
      const result: { ok?: boolean; error?: string; fieldErrors?: FieldErrors } = await response
        .json()
        .catch(() => ({}))

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) setErrors(result.fieldErrors)
        setFeedback(result.error ?? 'Your message could not be sent. Please try again.')
        setStatus('error')
        return
      }

      setValues(EMPTY_VALUES)
      setFeedback('Thank you. Your message has been sent and I will reply by email soon.')
      setStatus('success')
    } catch {
      setFeedback('Network error. Check your connection and try again.')
      setStatus('error')
    }
  }

  const fields: { name: FieldName; label: string; type: string; autoComplete?: string }[] = [
    { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'subject', label: 'Subject', type: 'text' },
  ]

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {fields.map(({ name, label, type, autoComplete }) => {
        const id = `${formId}-${name}`
        return (
          <div key={name} className="flex flex-col gap-2">
            <label htmlFor={id} className="text-sm font-medium">
              {label}
            </label>
            <input
              id={id}
              name={name}
              type={type}
              autoComplete={autoComplete}
              value={values[name]}
              onChange={(event) => update(name, event.target.value)}
              disabled={loading}
              maxLength={name === 'email' ? 254 : 150}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${id}-error` : undefined}
              className={fieldClass}
            />
            {errors[name] && (
              <p id={`${id}-error`} className="text-sm text-destructive">
                {errors[name]}
              </p>
            )}
          </div>
        )
      })}

      <div className="flex flex-col gap-2">
        <label htmlFor={`${formId}-message`} className="text-sm font-medium">
          Message
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          disabled={loading}
          maxLength={5000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
          className={`${fieldClass} resize-y`}
        />
        {errors.message && (
          <p id={`${formId}-message-error`} className="text-sm text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-brand inline-flex h-12 items-center justify-center gap-2 rounded-lg px-7 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:translate-y-0 disabled:opacity-70 disabled:shadow-none"
      >
        {loading ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            <Send className="size-5" aria-hidden="true" />
            Send Message
          </>
        )}
      </button>

      <div aria-live="polite" role="status" className="min-h-0">
        {status === 'success' && (
          <p className="flex items-start gap-2 rounded-lg border border-accent/40 bg-accent/10 p-3 text-sm text-accent">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {feedback}
          </p>
        )}
        {status === 'error' && (
          <p className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              {feedback}{' '}
              {profile.email && (
                <a className="underline underline-offset-2" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              )}
            </span>
          </p>
        )}
      </div>
    </form>
  )
}
