/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '8upload.com',
      },
    ],
  },
}

module.exports = nextConfig