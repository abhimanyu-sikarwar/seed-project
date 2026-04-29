import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    // Monorepo workspace root (two levels up from apps/wireframe/)
    // so Turbopack can find hoisted node_modules at the repo root.
    root: path.join(__dirname, '..', '..'),
  },
};

export default nextConfig;
