import Link from 'next/link'
import {
  formatDate,
  getAllPosts,
  getPost,
  markdownToHtml,
} from '../../lib/blog'
import { SITE_URL, pageMetadata } from '../../lib/site'

// Unknown slugs return a real 404 instead of rendering on demand.
export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug)
  const metadata = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/${post.slug}`,
    image: post.image,
  })

  return {
    ...metadata,
    alternates: { canonical: post.canonical_url ?? `/${post.slug}` },
    openGraph: {
      ...metadata.openGraph,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default async function Article({ params }) {
  const post = getPost((await params).slug)
  const html = await markdownToHtml(post.content)
  const published =
    post.lang === 'pt-BR'
      ? 'Publicado originalmente em'
      : 'Originally published in'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: post.lang,
    image: `${SITE_URL}${post.image}`,
    url: `${SITE_URL}/${post.slug}`,
    author: { '@type': 'Person', name: 'Edmo Lima', url: SITE_URL },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="post" lang={post.lang}>
        <h1>{post.title}</h1>
        <p className="small">
          <time dateTime={post.date}>
            {formatDate(post.date, { lang: post.lang, day: 'numeric' })}
          </time>
          {post.canonical_url && (
            <>
              {' '}
              · {published} <a href={post.canonical_url}>Creditas Tech</a>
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
