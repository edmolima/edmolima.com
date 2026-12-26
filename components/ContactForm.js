'use client'

import { useActionState } from 'react'
import { sendMessage } from '../app/contact/actions'

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, null)
  const values = state?.values ?? {}

  return (
    <form className="form" action={action}>
      <label>
        Name
        <input
          name="name"
          autoComplete="name"
          maxLength={100}
          defaultValue={values.name}
          required
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          defaultValue={values.email}
          required
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={5}
          maxLength={5000}
          defaultValue={values.message}
          required
        />
      </label>
      <button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
      </button>
      <p role="status">{state?.text}</p>
    </form>
  )
}
