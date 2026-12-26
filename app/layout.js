import { Analytics } from '@vercel/analytics/next'
import localFont from 'next/font/local'
import { Newsreader } from 'next/font/google'
import Link from 'next/link'
import CommandMenu from '../components/CommandMenu'
import Mark from '../components/Mark'
import NavLinks from '../components/NavLinks'
import ThemeToggle from '../components/ThemeToggle'
import { getAllPosts } from '../lib/blog'
import { BLOG_URL, NAV, SITE_URL } from '../lib/site'
import './globals.css'

const biotif = localFont({
  src: [
    { path: '../public/static/font/Biotif-Regular.woff2', weight: '400' },
    { path: '../public/static/font/Biotif-SemiBold.woff2', weight: '600' },
  ],
  variable: '--font-biotif',
})

const fira = localFont({
  src: '../public/static/font/FiraCode-Regular.woff2',
  variable: '--font-fira',
  preload: false,
})

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-newsreader',
})

export const metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: 'Edmo Lima' }],
  icons: { icon: '/favicon.svg' },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fcfcfb' },
    { media: '(prefers-color-scheme: dark)', color: '#171717' },
  ],
}

// Runs before first paint so a saved theme never flashes the wrong colors.
const themeScript = `try{const t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`

export default function RootLayout({ children }) {
  const posts = getAllPosts()
  const menuItems = [
    { href: '/', label: 'Home', kind: 'Page' },
    ...NAV.map(item => ({ ...item, kind: 'Page' })),
    { href: BLOG_URL, label: 'Blog', kind: 'Site' },
    { href: '/contact', label: 'Contact', kind: 'Page' },
    { href: '/uses', label: 'Uses', kind: 'Page' },
    ...posts.map(post => ({
      href: `/${post.slug}`,
      label: post.title,
      lang: post.lang,
      kind: 'Article',
    })),
  ]

  return (
    <html
      lang="en"
      className={`${biotif.variable} ${fira.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <div className="page">
          <header className="header">
            <Link className="plain name" href="/">
              <Mark />
              Edmo Lima
            </Link>
            <nav aria-label="Main">
              <NavLinks articlePaths={posts.map(post => `/${post.slug}`)} />
              <ThemeToggle />
              <CommandMenu items={menuItems} />
            </nav>
          </header>

          <main id="content">{children}</main>

          <footer className="footer">
            <span>Edmo Lima</span>
            <nav aria-label="Footer">
              <Link className="plain" href="/uses">
                Uses
              </Link>
              <a className="plain" rel="me" href="https://github.com/edmolima">
                GitHub
              </a>
              <a className="plain" rel="me" href="https://linkedin.com/in/edmolima">
                LinkedIn
              </a>
              <a className="plain" rel="me" href="https://twitter.com/soedmo">
                Twitter
              </a>
              <a className="plain" rel="me" href="https://instagram.com/soedmo_">
                Instagram
              </a>
            </nav>
          </footer>
        </div>
        {process.env.VERCEL_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
