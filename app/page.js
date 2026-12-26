import Link from 'next/link'
import projects from '../data/projects'
import { formatDate, getAllPosts } from '../lib/blog'
import { getPersonJsonLd } from '../lib/json-ld'
import { pageMetadata } from '../lib/site'
import ProjectTitle from '../components/ProjectTitle'

export const metadata = pageMetadata({
  description: 'Edmo Lima is a software engineer from Brazil who cares about the whole path of a product, from what people touch to the systems that answer.',
  path: '/',
  image: '/static/images/home-bw.jpg',
})

export default function Home() {
  return (
    <div className="sections">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonJsonLd()) }}
      />

      <section className="intro">
        <h1>Software engineer in Fortaleza, Brazil</h1>
        <p>
          I care about <em>the whole path of a product</em>, from what people
          touch to the systems that answer.
        </p>
        <p className="mute">
          I started on the frontend and kept following the problems past the
          browser. These days they are about data and AI, at{' '}
          <a href="https://dataqore.ai">DataQore</a>.
        </p>
      </section>

      {projects.length > 0 && (
        <section>
          <h2>Projects</h2>
          <div className="grid">
            {projects.slice(0, 3).map(project => (
              <div key={project.title}>
                <ProjectTitle {...project} />
                <p>{project.description}</p>
              </div>
            ))}
          </div>
          <Link className="plain" href="/projects">
            All projects →
          </Link>
        </section>
      )}

      <section>
        <h2>Articles</h2>
        <ul className="list">
          {getAllPosts().map(post => (
            <li key={post.slug}>
              <Link className="row" href={`/${post.slug}`}>
                <span className="title" lang={post.lang}>
                  {post.title}
                </span>
                <time className="small" dateTime={post.date}>
                  {formatDate(post.date, { month: 'short' })}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Connect</h2>
        <p className="mute">
          If you’re thinking about any of this too, I’d like to hear from you.{' '}
          <Link href="/contact">Write to me</Link>, or find me on{' '}
          <a href="https://linkedin.com/in/edmolima">LinkedIn</a> and{' '}
          <a href="https://github.com/edmolima">GitHub</a>.
        </p>
      </section>
    </div>
  )
}
