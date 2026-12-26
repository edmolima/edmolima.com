'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV } from '../lib/site'

export default function NavLinks({ articlePaths }) {
  const pathname = usePathname()
  // Articles live at the root, so they are matched by path, not by prefix.
  const active = articlePaths.includes(pathname) ? '/articles' : pathname

  return NAV.map(({ href, label }) => (
    <Link
      key={href}
      className="plain"
      href={href}
      aria-current={active === href ? 'page' : undefined}
    >
      {label}
    </Link>
  ))
}
