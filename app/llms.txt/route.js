import { getArticles } from '../../lib/articles'
import { NAV, SITE_DESCRIPTION, SITE_URL } from '../../lib/site'

export const dynamic = 'force-static'

export async function GET() {
  const pages = NAV.map(({ href, label }) => `- [${label}](${SITE_URL}${href})`)
  const articles = (await getArticles()).map(
    post =>
      `- [${post.title}](${new URL(post.href, SITE_URL)}): ${post.description} (${post.date}, ${post.lang})`
  )

  return new Response(
    `# Edmo Lima\n\n> ${SITE_DESCRIPTION}\n\n## Pages\n\n${pages.join('\n')}\n\n## Articles\n\n${articles.join('\n')}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  )
}
