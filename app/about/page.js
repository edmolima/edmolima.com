import Image from 'next/image'
import talks from '../../data/talks'
import avatar from '../../public/static/images/avatar.jpg'
import JsonLd from '../../components/JsonLd'
import { aboutJsonLd } from '../../lib/json-ld'
import { pageMetadata } from '../../lib/site'

export const metadata = pageMetadata({
  title: 'About Edmo Lima, software engineer',
  description:
    'Edmo Lima, a software engineer from Ceará, Brazil, on interfaces, architecture and how he works.',
  path: '/about',
  og: 'about',
})

const beliefs = [
  {
    title: 'The interface is part of the architecture.',
    text: 'A slow screen or a confusing form often starts with a decision made far from it. I like to look at both ends before choosing.',
  },
  {
    title: 'Good architecture makes the next change easier.',
    text: 'I don’t try to guess the future. I try to leave code that the next person can change without fear.',
  },
  {
    title: 'Small steps go further.',
    text: 'Tests, continuous delivery and pairing let a team move fast and still sleep well.',
  },
  {
    title: 'Explaining is part of the work.',
    text: 'It’s why I write and give talks. I like to start from the beginning and skip nothing.',
  },
]

export default function About() {
  return (
    <div className="sections">
      <JsonLd data={aboutJsonLd()} />
      <section className="about">
        <Image
          src={avatar}
          alt="Edmo smiling in a beanie by the river, with Tower Bridge behind"
          sizes="250px"
          preload
          fetchPriority="high"
        />
        <div>
          <h1>About</h1>
          <p>
            I’m a software engineer from Ceará, Brazil. I started with Flash in
            2009, and frontend is still where I feel at home: it’s where a
            technical decision becomes something a person can feel.
          </p>
          <p>
            The problems I enjoy most sit between design and architecture. How a
            design system grows, how a large frontend stays simple, how a screen
            and an API come to agree.
          </p>
          <p className="mute">
            I lived in Berlin for a while, and now I’m back in Fortaleza. Away
            from the keyboard, it’s the gym, movies and good food.
          </p>
        </div>
      </section>

      <section>
        <h2>How I work</h2>
        <ul className="list">
          {beliefs.map(({ title, text }) => (
            <li className="row" key={title}>
              <div>
                {title}
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Along the way</h2>
        <p className="mute">
          I’m building <a href="https://dataqore.ai">DataQore</a>, which
          connects company data to AI. I learned a lot of what’s on this page at
          OneFootball, Favo, Creditas, Nubank and Locaweb. The full history is
          on <a href="https://linkedin.com/in/edmolima">LinkedIn</a>.
        </p>
      </section>

      <section id="talks">
        <h2>Talks</h2>
        <ul className="list">
          {talks.map(talk => (
            <li className="row" key={talk.title}>
              <span>
                {talk.url ? <a href={talk.url}>{talk.title}</a> : talk.title}
                <span className="mute">, {talk.event}</span>
              </span>
              <span className="small">{talk.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
