import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { getAllPosts } from '../../../lib/blog'
import { OG_TITLES } from '../../../lib/site'

// Rendered once at build time.
export const dynamic = 'force-static'
export const dynamicParams = false

const titles = () => ({
  ...OG_TITLES,
  ...Object.fromEntries(getAllPosts().map(post => [post.slug, post.title])),
})

export function generateStaticParams() {
  return Object.keys(titles()).map(name => ({ name: `${name}.png` }))
}

export async function GET(_request, { params }) {
  const title = titles()[(await params).name.replace(/\.png$/, '')]
  const font = await readFile(
    join(process.cwd(), 'assets/Biotif-SemiBold.woff')
  )

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 88,
        background: '#171717',
        color: '#ededeb',
        fontFamily: 'Biotif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 34 }}>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="#6c8cff">
          <circle cx="12" cy="4.5" r="3.5" />
          <circle cx="4" cy="18.4" r="3.5" />
          <circle cx="20" cy="18.4" r="3.5" />
        </svg>
        <div style={{ marginLeft: 20 }}>Edmo Lima</div>
      </div>
      <div style={{ fontSize: 72, lineHeight: 1.12, maxWidth: 1000 }}>
        {title}
      </div>
      <div style={{ fontSize: 30, color: '#a3a3a1' }}>edmolima.com</div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Biotif', data: font, weight: 600 }],
    }
  )
}
