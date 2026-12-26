import Image from 'next/image'
import talks from '../../data/talks'
import avatar from '../../public/static/images/avatar.jpg'
import JsonLd from '../../components/JsonLd'
import { aboutJsonLd } from '../../lib/json-ld'
import { pageMetadata } from '../../lib/site'

export const metadata = pageMetadata({
  title: 'About Edmo Lima, software engineer',
  description:
    'Edmo Lima, a software engineer from Ceará, Brazil, on systems, architecture and how he works.',
  path: '/about',
  og: 'about',
})

const beliefs = [
  {
    title: 'Simple is the hard part.',
    text: 'Adding one more service is easy. I look for the design that needs fewer parts and still holds when the load grows.',
  },
  {
    title: 'Good architecture makes the next change easier.',
    text: 'I don’t try to guess the future. I try to leave code that the next person can change without fear.',
  },
  {
    title: 'Failure is a normal case.',
    text: 'Networks drop, messages arrive twice, people click again. A system should know what to do before that happens.',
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
            I’m a software engineer from Ceará, Brazil, and I’ve been building
            software since 2009. I like the problems that don’t fit in one
            layer: a slow query that becomes a bad screen, or a business rule
            spread over five services.
          </p>
          <p>
            I spent years building high-availability systems in fintech and
            adtech: the kind that has to stay up and stay correct under millions
            of requests. It taught me the thing that is easy to forget: getting
            software to work once is not the hard part. Keeping it correct when
            everything around it fails is.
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
