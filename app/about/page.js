import Image from 'next/image'
import jobs from '../../data/about'
import talks from '../../data/talks'
import avatar from '../../public/static/images/avatar.jpg'
import { pageMetadata } from '../../lib/site'

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Edmo Lima is a Brazilian software engineer in Berlin, Germany, working at OneFootball.',
  path: '/about',
  image: '/static/images/about-bw.jpg',
})

function years({ startDate, endDate }) {
  const start = startDate.slice(0, 4)
  const end = endDate ? endDate.slice(0, 4) : 'present'
  return start === end ? start : `${start} to ${end}`
}

export default function About() {
  return (
    <div className="sections">
      <section className="about">
        <Image
          src={avatar}
          alt="Edmo smiling in a beanie by the river, with Tower Bridge behind"
          sizes="250px"
          preload
        />
        <div>
          <h1>About</h1>
          <p>
            I began my journey as a software engineer in 2009, starting with
            Flash and evolving into modern web development.
          </p>
          <p className="mute">
            Originally from Brazil, I now call Berlin home, where I live with my
            wife. Outside of work you’ll find me at the gym, watching movies, or
            enjoying great food.
          </p>
        </div>
      </section>

      <section>
        <h2>Career</h2>
        <ul className="list">
          {jobs.map(job => (
            <li className="row" key={job.company}>
              <span>
                {job.company}
                <span className="mute">, {job.jobTitle}</span>
              </span>
              <span className="small">{years(job)}</span>
            </li>
          ))}
        </ul>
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
