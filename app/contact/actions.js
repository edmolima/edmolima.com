'use server'

import { Resend } from 'resend'
import { isHuman } from '../../lib/turnstile'

const FAILED = 'Something went wrong and your message was not sent. Try again later.'

const clean = (value, max) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

export async function sendMessage(_previous, formData) {
  const name = clean(formData.get('name'), 100).replace(/\s+/g, ' ')
  const email = clean(formData.get('email'), 200)
  const message = clean(formData.get('message'), 5000)
  const values = { name, email, message }

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      ok: false,
      text: 'Fill in your name, a valid email and a message.',
      values,
    }
  }

  if (!(await isHuman(formData.get('cf-turnstile-response')))) {
    return {
      ok: false,
      text: 'We could not confirm you are human, so your message was not sent. Please try again.',
      values,
    }
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    // Resend reports API failures in `error` instead of throwing.
    const { error } = await resend.emails.send({
      from: 'edmolima.com <website@edmolima.com>',
      to: process.env.RESEND_DESTINATION_EMAIL,
      replyTo: email,
      subject: `${name} - via edmolima.com`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
    if (error) throw new Error(error.message)

    return { ok: true, text: 'Message sent. Thanks for taking the time to write it.' }
  } catch (error) {
    console.error('Contact email failed:', error.message)
    return { ok: false, text: FAILED, values }
  }
}
