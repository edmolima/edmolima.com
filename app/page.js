import Link from 'next/link'
import projects from '../data/projects'
import { formatDate, getAllPosts } from '../lib/blog'
import { getPersonJsonLd } from '../lib/json-ld'
import { pageMetadata } from '../lib/site'
import ProjectTitle from '../components/ProjectTitle'

export const metadata = pageMetadata({
  description: 'Obsessed with building products that people love.',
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
        <h1>Software engineer in Berlin</h1>
        <p>
          Crafting <em>intuitive and beautiful interfaces</em>. I’m a web
          engineer at <a href="https://onefootball.com">OneFootball</a>,
          building interactive experiences for football enthusiasts.
        </p>
        <p className="mute">
          Before that I held engineering roles at Favo, C6 Bank, Creditas and
          Nubank. I started in 2009 with Flash, and I’m originally from Brazil.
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
          Send me a message through the <Link href="/contact">contact page</Link>
          , or find me on <a href="https://github.com/edmolima">GitHub</a> and{' '}
          <a href="https://linkedin.com/in/edmolima">LinkedIn</a>.
        </p>
      </section>
    </div>
  )
}
