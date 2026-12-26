/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/talks', destination: '/about#talks', permanent: true },
    ]
  },
}

export default nextConfig
