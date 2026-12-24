import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/photo-1600596542815-ffad4c1539a9',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/photo-1600210492486-724fe5c67fb0',
      },
    ],
  },
  // Preserve links to the previous service routes.
  async redirects() {
    return [
      // The services overview page was removed; each service keeps its own page.
      { source: '/services', destination: '/', permanent: false },
      {
        source: '/services/complete-shifting',
        destination: '/services/property-management',
        permanent: true,
      },
      {
        source: '/services/move-in-essentials',
        destination: '/services/property-management',
        permanent: true,
      },
      { source: '/move-in-package', destination: '/services/property-management', permanent: true },
      {
        source: '/services/relocation',
        destination: '/services/property-management',
        permanent: true,
      },
      {
        source: '/services/overseas-property-management',
        destination: '/services/property-management',
        permanent: true,
      },
      {
        source: '/services/maintenance',
        destination: '/services/property-management',
        permanent: true,
      },
      {
        source: '/services/maintenance-repairs',
        destination: '/services/property-management',
        permanent: true,
      },
      {
        source: '/services/design-renovation',
        destination: '/services/renovation',
        permanent: true,
      },
      { source: '/services/real-estate', destination: '/real-estate', permanent: true },
    ];
  },
  async headers() {
    const cache = (value: string) => [{ key: 'Cache-Control', value }];
    return [
      // Film folders are versioned: changed frames must go in a new folder.
      {
        source: '/film/:version(v2|v3)/:path*',
        headers: cache('public, max-age=31536000, immutable'),
      },
      // Image file names are not versioned, so revalidate after a day.
      {
        source: '/images/:path*',
        headers: cache('public, max-age=86400, stale-while-revalidate=2592000'),
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
