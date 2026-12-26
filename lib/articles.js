import { XMLParser } from 'fast-xml-parser'
import { getAllPosts } from './blog'
import { BLOG_URL } from './site'

const parser = new XMLParser({
  // A feed with a single item must still be read as a list.
  isArray: name => name === 'item',
  parseTagValue: false,
})

async function fetchBlogPosts() {
  const response = await fetch(`${BLOG_URL}/rss`, {
    // Pages that list articles are rebuilt with fresh posts every hour.
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new Error(`Blog feed answered ${response.status}`)

  const channel = parser.parse(await response.text()).rss?.channel
  if (!channel) throw new Error('Blog feed is not valid RSS')

  return (channel.item ?? [])
    .filter(({ link }) => link?.startsWith(`${BLOG_URL}/`))
    .map(({ title, link, description, pubDate }) => ({
      title,
      description,
      href: link,
      date: new Date(pubDate).toISOString().slice(0, 10),
      lang: 'en',
      external: true,
    }))
}

async function getBlogPosts() {
  try {
    return await fetchBlogPosts()
  } catch (error) {
    // After the build, failing makes Next.js keep the last good page.
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error

    // A blog outage must not block a deploy: the next refresh adds the posts.
    console.warn('Building without the blog posts:', error.message)
    return []
  }
}

// Posts from the blog plus the articles kept in this repository, newest first.
export async function getArticles() {
  const local = getAllPosts().map(post => ({ ...post, href: `/${post.slug}` }))

  return [...(await getBlogPosts()), ...local].sort((a, b) =>
    b.date.localeCompare(a.date)
  )
}
