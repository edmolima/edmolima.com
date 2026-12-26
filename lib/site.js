import projects from '../data/projects'

export const SITE_URL = 'https://www.edmolima.com'
export const BLOG_URL = 'https://blog.edmolima.com'

export const SITE_DESCRIPTION =
  'Edmo Lima is a software engineer from Brazil who builds systems that stay simple as they grow, from product to infrastructure, data and AI.'

export const SOCIAL_LINKS = [
  BLOG_URL,
  'https://github.com/edmolima',
  'https://www.linkedin.com/in/edmolima',
  'https://twitter.com/soedmo',
  'https://www.instagram.com/soedmo_',
  'https://speakerdeck.com/devedmo',
]

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/articles', label: 'Articles' },
  ...(projects.length > 0 ? [{ href: '/projects', label: 'Projects' }] : []),
]

// Text of the social image of each page, served at /og/<name>.png
export const OG_TITLES = {
  home: 'Software engineer in Fortaleza, Brazil',
  about: 'About',
  articles: 'Articles',
  projects: 'Projects',
  uses: 'Uses',
  contact: 'Contact',
}

// Next.js replaces (does not merge) nested metadata, so each page builds its own.
export function pageMetadata({ title, description, path, og, article }) {
  const image = {
    url: `/og/${og}.png`,
    width: 1200,
    height: 630,
    alt: `${title}`,
  }

  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: {
        'application/rss+xml': [
          { url: `${BLOG_URL}/rss`, title: 'Inference by Edmo Lima' },
        ],
      },
    },
    openGraph: {
      siteName: 'Edmo Lima',
      title,
      description,
      url: path,
      images: [image],
      ...(article
        ? {
            type: 'article',
            publishedTime: article.date,
            modifiedTime: article.updated ?? article.date,
            authors: [`${SITE_URL}/about`],
            locale: article.lang === 'pt-BR' ? 'pt_BR' : 'en_US',
          }
        : { type: 'website', locale: 'en_US' }),
    },
    twitter: { card: 'summary_large_image', creator: '@soedmo' },
  }
}
