import projects from '../data/projects'

export const SITE_URL = 'https://www.edmolima.com'

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/articles', label: 'Articles' },
  ...(projects.length > 0 ? [{ href: '/projects', label: 'Projects' }] : []),
]

// Next.js replaces (does not merge) nested metadata, so each page builds its own.
export function pageMetadata({ title, description, path, image }) {
  const fullTitle = title ? `${title} // Edmo Lima` : 'Edmo Lima'

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'Edmo Lima',
      title: fullTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: 'summary_large_image' },
  }
}
