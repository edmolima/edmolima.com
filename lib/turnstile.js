// Outside production, fall back to Cloudflare's public test keys (always pass):
// https://developers.cloudflare.com/turnstile/troubleshooting/testing/
const isProduction = process.env.NODE_ENV === 'production'

export const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
  (isProduction ? undefined : '1x00000000000000000000AA')

// Fails closed: without a secret, a token or a clear answer, it is not human.
export async function isHuman(token) {
  const secret =
    process.env.TURNSTILE_SECRET_KEY ||
    (isProduction ? undefined : '1x0000000000000000000000000000000AA')

  if (!secret) {
    console.error('Contact form blocked: TURNSTILE_SECRET_KEY is not set')
    return false
  }
  if (typeof token !== 'string' || !token) return false

  try {
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: new URLSearchParams({ secret, response: token }),
        signal: AbortSignal.timeout(8000),
      }
    )
    const result = await response.json()
    if (!result.success) {
      console.error('Turnstile rejected a message:', result['error-codes'])
    }
    return result.success === true
  } catch (error) {
    console.error('Turnstile verification failed:', error.message)
    return false
  }
}
