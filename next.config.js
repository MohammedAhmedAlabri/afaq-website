/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '8upload.com',
      },
            {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
}

module.exports = nextConfig