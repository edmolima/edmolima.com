/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/talks', destination: '/about#talks', permanent: true },
      {
        source: '/feed.xml',
        destination: 'https://blog.edmolima.com/rss',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
