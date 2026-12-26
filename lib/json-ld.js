import { SITE_DESCRIPTION, SITE_URL, SOCIAL_LINKS } from './site'

// Every page points to the same @id, so search engines read one person.
const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Edmo Lima',
  givenName: 'Edmo',
  familyName: 'Lima',
  url: SITE_URL,
  image: `${SITE_URL}/static/images/avatar.jpg`,
  jobTitle: 'Software Engineer',
  description: SITE_DESCRIPTION,
  worksFor: {
    '@type': 'Organization',
    name: 'DataQore',
    url: 'https://dataqore.ai',
  },
  homeLocation: { '@type': 'Place', name: 'Fortaleza, Ceará, Brazil' },
  nationality: { '@type': 'Country', name: 'Brazil' },
  knowsLanguage: ['pt-BR', 'en'],
  knowsAbout: [
    'Software engineering',
    'Software architecture',
    'Distributed systems',
    'Data platforms',
    'AI agents',
    'Design systems',
    'TypeScript',
    'Node.js',
    'Go',
    'Python',
    'React',
  ],
  sameAs: SOCIAL_LINKS,
}

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Edmo Lima',
  alternateName: 'edmolima.com',
  url: SITE_URL,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
}

const graph = (...nodes) => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
})

export const homeJsonLd = () => graph(website, person)

export const aboutJsonLd = () =>
  graph(person, {
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/about`,
    url: `${SITE_URL}/about`,
    name: 'About Edmo Lima',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  })

export const articleJsonLd = post => {
  const url = `${SITE_URL}/${post.slug}`

  return graph(
    person,
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      mainEntityOfPage: url,
      url,
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}/og/${post.slug}.png`,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: post.lang,
      isPartOf: { '@id': WEBSITE_ID },
      author: { '@id': PERSON_ID },
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        ['Home', SITE_URL],
        ['Articles', `${SITE_URL}/articles`],
        [post.title, url],
      ].map(([name, item], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item,
      })),
    }
  )
}
