import Link from 'next/link'

export const metadata = { title: 'Not found // Edmo Lima' }

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="lead">The link may be old, or the address may have a typo.</p>
      <Link className="plain" href="/">
        ← Back home
      </Link>
    </>
  )
}
