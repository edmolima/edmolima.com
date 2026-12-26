'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const normalize = text =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export default function CommandMenu({ items }) {
  const dialog = useRef(null)
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)

  const open = () => {
    setQuery('')
    setCopied(false)
    dialog.current.showModal()
  }
  const close = () => dialog.current.close()

  useEffect(() => {
    const onKeyDown = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (dialog.current.open) close()
        else open()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const matches = label => normalize(label).includes(normalize(query.trim()))
  const results = items.filter(item => matches(item.label))
  const showCopy = matches('Copy link')

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  // Arrow keys move real focus between the input and the results.
  const onKeyDown = event => {
    const stops = [...dialog.current.querySelectorAll('input, .item')]
    const index = stops.indexOf(document.activeElement)

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      stops[(index + step + stops.length) % stops.length].focus()
    } else if (event.key === 'Enter' && index === 0) {
      event.preventDefault()
      stops[1]?.click()
    }
  }

  return (
    <>
      <button
        className="plain"
        type="button"
        onClick={open}
        aria-label="⌘K, open quick menu"
        aria-keyshortcuts="Meta+K Control+K"
      >
        ⌘K
      </button>
      <dialog
        ref={dialog}
        className="menu"
        aria-label="Quick menu"
        onKeyDown={onKeyDown}
        onClick={event => event.target === dialog.current && close()}
      >
        <div>
          <input
            type="text"
            autoFocus
            autoComplete="off"
            aria-label="Search pages and articles"
            placeholder="Search pages and articles"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
          <ul>
            {results.map(({ href, label, kind, lang }) => (
              <li key={href}>
                <Link className="item" href={href} onClick={close}>
                  <span lang={lang}>{label}</span>
                  <span className="small">{kind}</span>
                </Link>
              </li>
            ))}
            {showCopy && (
              <li>
                <button className="item" type="button" onClick={copyLink}>
                  <span aria-live="polite">
                    {copied ? 'Link copied' : 'Copy link'}
                  </span>
                  <span className="small">Action</span>
                </button>
              </li>
            )}
          </ul>
          {results.length === 0 && !showCopy && (
            <p className="mute">Nothing found.</p>
          )}
        </div>
      </dialog>
    </>
  )
}
