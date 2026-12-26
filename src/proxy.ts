import { NextResponse, type NextRequest } from 'next/server';
import { offices } from '@/config/contact';
import { services } from '@/features/services/services';

const slugs: Record<string, ReadonlySet<string>> = {
  services: new Set(services.map((service) => service.slug)),
  locations: new Set(offices.map((office) => office.slug)),
};

/**
 * With Cache Components a page has already sent 200 by the time it calls `notFound()`, so unknown
 * slugs are sent to an unmatched path here to get a real 404.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split('/');
  if (slugs[section]?.has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL('/page-not-found', request.url));
}

export const config = {
  matcher: ['/services/:slug', '/locations/:slug'],
};
