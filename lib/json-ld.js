export const getPersonJsonLd = () => {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Person',
    url: 'https://edmolima.com/',
    affiliation: [
      {
        '@type': 'Organization',
        '@id': 'https://www.wikidata.org/wiki/Q123921042',
        url: 'https://onefootball.com/',
        name: 'Onefootball',
      },
    ],
    description:
      'Edmo Lima is a Brazilian software engineer currently working as a Web Engineer at OneFootball in Berlin, Germany. Prior to joining OneFootball, Edmo held pivotal engineering leadership and senior software engineering roles at Favo, Creditas, and Nubank. Throughout his career, he has been instrumental in designing scalable systems and driving innovative solutions that deliver meaningful impact.',
    name: 'Edmo Lima',
    givenName: 'Edmo',
    familyName: 'Lima',
    gender: 'Male',
    birthPlace: 'Maracanaú, Ceará, Brazil',
    jobTitle: 'Software Engineer / Web Engineer',
    sameAs: [
      'https://www.linkedin.com/in/edmolima',
      'https://twitter.com/edmolima',
      'https://www.reddit.com/user/edmolima',
      'https://www.instagram.com/soedmo_',
      'https://github.com/edmolima',
    ],
    knowsAbout: [
      {
        '@type': 'Organization',
        '@id': 'https://www.wikidata.org/wiki/Q85790765',
        name: 'Onefootball',
      },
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
      {
        '@type': 'Country',
        '@id': 'https://www.wikidata.org/wiki/Q183',
        name: 'Germany',
      },
    ],
  }
}
