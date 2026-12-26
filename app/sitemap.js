import { getAllPosts } from '../lib/blog'
import { NAV, SITE_URL } from '../lib/site'

export default function sitemap() {
  const pages = ['', ...NAV.map(({ href }) => href), '/uses', '/contact']

  return [
    ...pages.map(path => ({ url: `${SITE_URL}${path}` })),
    ...getAllPosts().map(({ slug, date, updated }) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: updated ?? date,
    })),
  ]
}
