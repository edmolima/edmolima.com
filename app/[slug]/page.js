import Link from 'next/link'
import {
  formatDate,
  getAllPosts,
  getPost,
  markdownToHtml,
} from '../../lib/blog'
import JsonLd from '../../components/JsonLd'
import { articleJsonLd } from '../../lib/json-ld'
import { pageMetadata } from '../../lib/site'

// Unknown slugs return a real 404 instead of rendering on demand.
export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug)

  return pageMetadata({
    title: `${post.title} // Edmo Lima`,
    description: post.description,
    path: `/${post.slug}`,
    og: post.slug,
    article: post,
  })
}

export default async function Article({ params }) {
  const post = getPost((await params).slug)
  const html = await markdownToHtml(post.content)
  const published =
    post.lang === 'pt-BR'
      ? 'Publicado originalmente em'
      : 'Originally published in'

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <article className="post" lang={post.lang}>
        <h1>{post.title}</h1>
        <p className="small">
          <Link href="/about" rel="author">
            Edmo Lima
          </Link>{' '}
          ·{' '}
          <time dateTime={post.date}>
            {formatDate(post.date, { lang: post.lang, day: 'numeric' })}
          </time>
          {post.original_url && (
            <>
              {' '}
              · {published} <a href={post.original_url}>Creditas Tech</a>
            </>
          )}
        </p>
        {post.notice && <p className="notice">{post.notice}</p>}
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      <Link className="plain" href="/articles">
        ← All articles
      </Link>
    </>
  )
}
