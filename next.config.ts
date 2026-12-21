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
