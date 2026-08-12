/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '8upload.com',
      },      {
        protocol: 'https',
        hostname: 'i.8upload.com',
      },
            {
        protocol: "https",
        hostname: "img.youtube.com",
      },            {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
}

module.exports = nextConfig