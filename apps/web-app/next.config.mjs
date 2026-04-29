import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ONE_YEAR_SECONDS = 31_536_000;
const FAR_FUTURE_EXPIRES = new Date(
  Date.now() + ONE_YEAR_SECONDS * 1000,
).toUTCString();

const longCacheHeaders = [
  { key: 'Cache-Control', value: `public, max-age=${ONE_YEAR_SECONDS}, immutable` },
  { key: 'Expires', value: FAR_FUTURE_EXPIRES },
  { key: 'Vary', value: 'Accept-Encoding' },
];

const mediumCacheHeaders = [
  { key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' },
  { key: 'Expires', value: new Date(Date.now() + 2_592_000 * 1000).toUTCString() },
  { key: 'Vary', value: 'Accept-Encoding' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  turbopack: {
    root: path.join(__dirname, '..', '..'),
  },
  experimental: {
    optimizePackageImports: ['@seed-project/ui'],
  },
  async headers() {
    return [
      {
        source: '/:path*\\.(woff2|woff|ttf|otf)',
        headers: longCacheHeaders,
      },
      {
        source: '/:path*\\.(svg|png|jpg|jpeg|webp|avif|ico|gif)',
        headers: mediumCacheHeaders,
      },
      {
        source: '/:path*',
        headers: [
          { key: 'Vary', value: 'Accept-Encoding' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ];
  },
};

export default nextConfig;
