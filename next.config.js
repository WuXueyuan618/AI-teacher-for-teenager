/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  async rewrites() {
    return [
      {
        source: '/student/:path*',
        destination: 'http://localhost:8010/student/:path*',
      },
      {
        source: '/ollama/:path*',
        destination: 'http://localhost:8010/ollama/:path*',
      },
      {
        source: '/offer',
        destination: 'http://localhost:8010/offer',
      },
      {
        source: '/status',
        destination: 'http://localhost:8010/status',
      },
    ];
  },
};

module.exports = nextConfig;
