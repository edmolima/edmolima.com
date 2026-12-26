import Link from 'next/link'
import { getArticles } from '../../lib/articles'
import { formatDate } from '../../lib/blog'
import { pageMetadata } from '../../lib/site'

const description = 'Notes on software engineering.'

export const metadata = pageMetadata({
  title: 'Articles by Edmo Lima on software engineering',
  description,
  path: '/articles',
  og: 'articles',
})

export default async function Articles() {
  const articles = await getArticles()

  return (
    <>
      <h1>Articles</h1>
      <p className="lead">{description}</p>
      <ul className="list">
        {articles.map(post => (
          <li key={post.href}>
            <Link className="row entry" href={post.href}>
              <span className="title" lang={post.lang}>
                {post.title}
              </span>
              <span className="mute" lang={post.lang}>
                {post.description}
              </span>
              <span className="small">
                <time dateTime={post.date}>
                  {formatDate(post.date, { day: 'numeric' })}
                </time>
                {post.external && ' · blog.edmolima.com ↗'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
