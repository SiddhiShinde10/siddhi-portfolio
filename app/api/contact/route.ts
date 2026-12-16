import { profile } from '@/lib/content'

export const runtime = 'nodejs'

const LIMITS = {
  name: { min: 2, max: 100 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 5000 },
  email: { max: 254 },
}

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/

const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 }
const attempts = new Map<string, number[]>()

type FieldErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

function isRateLimited(key: string) {
  const now = Date.now()
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs)
  if (recent.length >= RATE_LIMIT.max) {
    attempts.set(key, recent)
    return true
  }
  recent.push(now)
  attempts.set(key, recent)
  return false
}

function readString(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function validate(input: Record<string, unknown>) {
  const name = readString(input.name)
  const email = readString(input.email)
  const subject = readString(input.subject)
  const message = readString(input.message)
  const errors: FieldErrors = {}

  if (name.length < LIMITS.name.min || name.length > LIMITS.name.max || CONTROL_CHARS.test(name)) {
    errors.name = `Enter your name (${LIMITS.name.min}-${LIMITS.name.max} characters).`
  }
  if (email.length > LIMITS.email.max || !EMAIL_PATTERN.test(email) || CONTROL_CHARS.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (
    subject.length < LIMITS.subject.min ||
    subject.length > LIMITS.subject.max ||
    CONTROL_CHARS.test(subject)
  ) {
    errors.subject = `Enter a subject (${LIMITS.subject.min}-${LIMITS.subject.max} characters).`
  }
  if (message.length < LIMITS.message.min || message.length > LIMITS.message.max) {
    errors.message = `Write a message (${LIMITS.message.min}-${LIMITS.message.max} characters).`
  }

  return { values: { name, email, subject, message }, errors }
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin) {
    let sameOrigin = false
    try {
      sameOrigin = new URL(origin).host === new URL(request.url).host
    } catch {
      sameOrigin = false
    }
    if (!sameOrigin) return json({ error: 'Request origin not allowed.' }, 403)
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(ip)) {
    return json({ error: 'Too many messages sent. Please try again in a few minutes.' }, 429)
  }

  let payload: Record<string, unknown>
  try {
    const parsed: unknown = await request.json()
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('shape')
    payload = parsed as Record<string, unknown>
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }

  // Honeypot: real visitors never fill this hidden field.
  if (readString(payload.website)) {
    return json({ ok: true }, 200)
  }

  const { values, errors } = validate(payload)
  if (Object.keys(errors).length > 0) {
    return json({ error: 'Please correct the highlighted fields.', fieldErrors: errors }, 422)
  }

  if (!profile.email) {
    return json({ error: 'Message delivery is not configured.' }, 503)
  }

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: profile.siteUrl,
          Referer: `${profile.siteUrl}/`,
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
          _subject: `Portfolio contact: ${values.subject}`,
          _replyto: values.email,
          _template: 'table',
          _captcha: 'false',
        }),
        signal: AbortSignal.timeout(15_000),
      },
    )

    const result: { success?: string | boolean; message?: string } = await response
      .json()
      .catch(() => ({}))
    const needsActivation = /activat/i.test(result.message ?? '')
    const delivered = response.ok && !needsActivation && (result.success === true || result.success === 'true')

    if (!delivered) {
      console.error('[contact] Delivery failed:', response.status, result.message)
      return json(
        {
          error: needsActivation
            ? 'The contact form is waiting for one-time email activation. Please email me directly for now.'
            : 'Your message could not be delivered. Please try again or email me directly.',
        },
        needsActivation ? 503 : 502,
      )
    }

    return json({ ok: true }, 200)
  } catch (error) {
    console.error('[contact] Delivery error:', error)
    return json(
      { error: 'Your message could not be delivered. Please try again or email me directly.' },
      502,
    )
  }
}
