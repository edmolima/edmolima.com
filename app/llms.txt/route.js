import { getAllPosts } from '../../lib/blog'
import { NAV, SITE_DESCRIPTION, SITE_URL } from '../../lib/site'

export const dynamic = 'force-static'

export function GET() {
  const pages = NAV.map(({ href, label }) => `- [${label}](${SITE_URL}${href})`)
  const articles = getAllPosts().map(
    post =>
      `- [${post.title}](${SITE_URL}/${post.slug}): ${post.description} (${post.date}, ${post.lang})`
  )

  return new Response(
    `# Edmo Lima\n\n> ${SITE_DESCRIPTION}\n\n## Pages\n\n${pages.join('\n')}\n\n## Articles\n\n${articles.join('\n')}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  )
}
