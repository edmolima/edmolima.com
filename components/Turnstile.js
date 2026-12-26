'use client'

import { useEffect, useRef } from 'react'
import Script from 'next/script'
import { TURNSTILE_SITE_KEY } from '../lib/turnstile'

// Adds a hidden `cf-turnstile-response` field to the surrounding form.
// It has no height until Cloudflare needs the visitor to interact.
// Tokens work only once, so a new `attempt` asks for a fresh one.
export default function Turnstile({ attempt }) {
  const container = useRef(null)
  const widget = useRef(null)

  const render = () => {
    if (widget.current || !container.current || !TURNSTILE_SITE_KEY) return
    widget.current = window.turnstile.render(container.current, {
      sitekey: TURNSTILE_SITE_KEY,
      appearance: 'interaction-only',
      theme: document.documentElement.dataset.theme ?? 'auto',
    })
  }

  useEffect(() => {
    if (attempt && widget.current) window.turnstile.reset(widget.current)
  }, [attempt])

  useEffect(
    () => () => {
      if (widget.current) window.turnstile?.remove(widget.current)
      widget.current = null
    },
    []
  )

  return (
    <>
      <div ref={container} />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={render}
      />
    </>
  )
}
