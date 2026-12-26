import Link from 'next/link'

export const metadata = { title: 'Not found // Edmo Lima' }

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="lead">This page doesn’t exist, or it has moved.</p>
      <Link className="plain" href="/">
        ← Back home
      </Link>
    </>
  )
}
