export const getPersonJsonLd = () => {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Person',
    url: 'https://edmolima.com/',
    worksFor: {
      '@type': 'Organization',
      url: 'https://dataqore.ai/',
      name: 'DataQore',
    },
    description:
      'Edmo Lima is a software engineer from Brazil who cares about the whole path of a product, from what people touch to the systems that answer.',
    name: 'Edmo Lima',
    givenName: 'Edmo',
    familyName: 'Lima',
    gender: 'Male',
    birthPlace: 'Maracanaú, Ceará, Brazil',
    jobTitle: 'Software Engineer',
    sameAs: [
      'https://www.linkedin.com/in/edmolima',
      'https://twitter.com/soedmo',
      'https://www.reddit.com/user/edmolima',
      'https://www.instagram.com/soedmo_',
      'https://github.com/edmolima',
    ],
    knowsAbout: [
      {
        '@type': 'Thing',
        '@id': 'https://www.wikidata.org/wiki/Q80993',
        name: 'Software Engineering',
      },
      {
        '@type': 'Thing',
        '@id': 'https://www.wikidata.org/wiki/Q1254596',
        name: 'Software as a Service',
      },
    ],
    knowsLanguage: [
      {
        '@type': 'Language',
        '@id': 'https://www.wikidata.org/wiki/Q750553',
        name: 'Brazilian Portuguese',
      },
      {
        '@type': 'Language',
        '@id': 'https://www.wikidata.org/wiki/Q1860',
        name: 'English',
      },
    ],
    nationality: [
      {
        '@type': 'Country',
        '@id': 'https://www.wikidata.org/wiki/Q155',
        name: 'Brazil',
      },
    ],
  }
}
