import type {NextConfig} from 'next';
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  images: {unoptimized: true},
  turbopack: {root: process.cwd()},
  experimental: {cpus: 2},
};
export default config;
