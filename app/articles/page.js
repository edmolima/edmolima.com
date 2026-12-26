import Link from 'next/link'
import { formatDate, getAllPosts } from '../../lib/blog'
import { pageMetadata } from '../../lib/site'

const description =
  'Notes on web development and architecture, in English and Portuguese.'

export const metadata = pageMetadata({
  title: 'Articles by Edmo Lima on web development and architecture',
  description,
  path: '/articles',
  og: 'articles',
})

export default function Articles() {
  return (
    <>
      <h1>Articles</h1>
      <p className="lead">{description}</p>
      <ul className="list">
        {getAllPosts().map(post => (
          <li key={post.slug}>
            <Link className="row entry" href={`/${post.slug}`}>
              <span className="title" lang={post.lang}>
                {post.title}
              </span>
              <span className="mute" lang={post.lang}>
                {post.description}
              </span>
              <span className="small">
                <time dateTime={post.date}>
                  {formatDate(post.date, { day: 'numeric' })}
                </time>{' '}
                · {post.lang === 'pt-BR' ? 'Portuguese' : 'English'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
