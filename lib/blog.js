import fs from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'
import rehypeShiki from '@shikijs/rehype'
import rehypeStringify from 'rehype-stringify'

const postsDirectory = join(process.cwd(), 'articles')

export function getPost(slug) {
  const file = fs.readFileSync(join(postsDirectory, `${slug}.md`), 'utf8')
  const { data, content } = matter(file)

  return { lang: 'en', ...data, slug, content }
}

export function getAllPosts() {
  return fs
    .readdirSync(postsDirectory)
    .filter(name => name.endsWith('.md'))
    .map(name => getPost(name.replace(/\.md$/, '')))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function formatDate(date, { lang = 'en', month = 'long', day } = {}) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : lang, {
    year: 'numeric',
    month,
    day,
    timeZone: 'UTC',
  }).format(new Date(date))
}

// Articles are trusted files from this repository, so raw HTML is allowed.
export async function markdownToHtml(markdown) {
  const html = await unified()
    .use(remarkParse)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeShiki, {
      themes: { light: 'github-light-default', dark: 'github-dark-default' },
      // Darker comments, to keep 4.5:1 contrast on the light code background.
      colorReplacements: { '#6e7781': '#5f6770' },
      defaultColor: false,
      defaultLanguage: 'jsx',
    })
    .use(rehypeStringify)
    .process(markdown)

  return html.toString()
}
