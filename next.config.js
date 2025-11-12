/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'front-test.r-link.io',
        pathname: '/**'
      }
    ]
  }
};

module.exports = nextConfig;


