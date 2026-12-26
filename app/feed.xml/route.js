import { Feed } from 'feed'
import { getAllPosts, markdownToHtml } from '../../lib/blog'
import { SITE_DESCRIPTION, SITE_URL } from '../../lib/site'

export const dynamic = 'force-static'

export async function GET() {
  const author = { name: 'Edmo Lima', link: `${SITE_URL}/about` }
  const posts = getAllPosts()
  const feed = new Feed({
    title: 'Edmo Lima',
    description: SITE_DESCRIPTION,
    id: SITE_URL,
    link: SITE_URL,
    language: 'en',
    copyright: 'Edmo Lima',
    updated: new Date(posts[0].date),
    feedLinks: { rss: `${SITE_URL}/feed.xml` },
    author,
  })

  for (const post of posts) {
    const url = `${SITE_URL}/${post.slug}`
    const html = await markdownToHtml(post.content)

    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.description,
      content: html.replaceAll('src="/', `src="${SITE_URL}/`),
      date: new Date(post.date),
      author: [author],
    })
  }

  return new Response(feed.rss2(), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
