import Link from 'next/link'
import beliefs from '../data/beliefs'
import projects from '../data/projects'
import { getArticles } from '../lib/articles'
import { formatDate } from '../lib/blog'
import { homeJsonLd } from '../lib/json-ld'
import { SITE_DESCRIPTION, pageMetadata } from '../lib/site'
import JsonLd from '../components/JsonLd'
import ProjectTitle from '../components/ProjectTitle'

export const metadata = pageMetadata({
  title: 'Edmo Lima, software engineer in Fortaleza, Brazil',
  description: SITE_DESCRIPTION,
  path: '/',
  og: 'home',
})

export default async function Home() {
  const articles = await getArticles()

  return (
    <div className="sections">
      <JsonLd data={homeJsonLd()} />

      <section className="intro">
        <h1>Edmo Lima is a software engineer in Fortaleza, Brazil</h1>
        <p>
          I build software for the age of AI:{' '}
          <em>intelligent systems you can rely on</em>.
        </p>
        <p className="mute">
          Most of my work has been where mistakes are expensive: banking,
          credit, insurance, and products used by millions of people. These days
          I’m building <a href="https://dataqore.ai">DataQore</a>, which gives
          AI the context of a company’s data.
        </p>
      </section>

      <section>
        <h2>What I believe</h2>
        <ul className="list">
          {beliefs.map(({ title, text }) => (
            <li className="row belief" key={title}>
              <div>
                <span className="title">{title}</span>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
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
          {articles.slice(0, 5).map(post => (
            <li key={post.href}>
              <Link className="row" href={post.href}>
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
        {articles.length > 5 && (
          <Link className="plain" href="/articles">
            All articles →
          </Link>
        )}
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
