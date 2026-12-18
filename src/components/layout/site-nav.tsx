'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { consultationLink, primaryNavigation } from '@/config/navigation';

export type NavService = { href: string; label: string; summary: string; id: string };

const FOCUSABLE = 'a[href], button:not([disabled])';
/** Grace period before a hover-opened menu closes, so small pointer slips do not dismiss it. */
const HOVER_CLOSE_DELAY = 220;

function isActive(pathname: string, href: string): boolean {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav({ services }: { services: readonly NavService[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerServicesOpen, setDrawerServicesOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const openedByHover = useRef(false);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const openOnHover = () => {
    cancelClose();
    setMegaOpen((open) => {
      if (!open) openedByHover.current = true;
      return true;
    });
  };
  const closeOnLeave = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), HOVER_CLOSE_DELAY);
  };
  // A click right after a hover-open confirms the menu instead of toggling it shut.
  const toggleOnClick = () => {
    cancelClose();
    if (openedByHover.current) {
      openedByHover.current = false;
      setMegaOpen(true);
      return;
    }
    setMegaOpen((open) => !open);
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const closeAll = useCallback(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, []);

  // Close menus after navigation. Adjusting state during render avoids an extra effect pass.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMegaOpen(false);
    setDrawerOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!megaOpen) {
      openedByHover.current = false;
      return;
    }
    const onPointer = (event: PointerEvent) => {
      if (!megaRef.current?.contains(event.target as Node)) setMegaOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMegaOpen(false);
        megaRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [megaOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const drawer = drawerRef.current;
    const trigger = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawer?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !drawer) return;
      const items = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [drawerOpen]);

  const servicesActive = isActive(pathname, '/services');

  return (
    <header className="nav" data-scrolled={scrolled || megaOpen || undefined}>
      <div className="nav-bar">
        <Link href="/" className="nav-logo" aria-label="Rebuild Design and Realty — home">
          <Image
            src="/brand/rebuild-logo.svg"
            alt="Rebuild Design and Realty"
            width={666}
            height={227}
            unoptimized
            priority
            sizes="160px"
          />
          {/* White wordmark with the orange dots, shown while the header sits over a photo. */}
          <Image
            className="nav-logo-light"
            src="/brand/rebuild-logo-light.svg"
            alt=""
            width={666}
            height={227}
            unoptimized
            priority
            sizes="160px"
          />
        </Link>

        <nav className="nav-desktop" aria-label="Main navigation">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
            Home
          </Link>
          <div
            className="nav-mega"
            ref={megaRef}
            onPointerEnter={(event) => event.pointerType === 'mouse' && openOnHover()}
            onPointerLeave={(event) => event.pointerType === 'mouse' && closeOnLeave()}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls="mega-services"
              data-active={servicesActive || undefined}
              onClick={toggleOnClick}
            >
              Services <span aria-hidden="true">▾</span>
            </button>
            <div id="mega-services" className="mega-panel" hidden={!megaOpen}>
              <div className="mega-intro">
                <span className="eyebrow">Services</span>
                <p>One partner across the whole property journey.</p>
                <Link href="/services" className="text-link">
                  View all services →
                </Link>
              </div>
              <ul>
                {services.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      aria-current={pathname === service.href ? 'page' : undefined}
                    >
                      <span className="mega-index">{service.id}</span>
                      <span>
                        <strong>{service.label}</strong>
                        <small>{service.summary}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button button--accent nav-cta" href={consultationLink.href}>
          {consultationLink.label}
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="nav-toggle"
          aria-expanded={drawerOpen}
          aria-controls="mobile-menu"
          onClick={() => setDrawerOpen(true)}
        >
          <span className="sr-only">Open menu</span>
          <span aria-hidden="true" className="nav-toggle-lines" />
        </button>
      </div>

      {drawerOpen && (
        <div
          id="mobile-menu"
          className="drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          ref={drawerRef}
        >
          <div className="drawer-top">
            <span className="eyebrow">Menu</span>
            <button type="button" className="drawer-close" onClick={closeAll}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="drawer-nav">
            <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
              Home
            </Link>
            <button
              type="button"
              aria-expanded={drawerServicesOpen}
              aria-controls="drawer-services"
              onClick={() => setDrawerServicesOpen((open) => !open)}
            >
              Services <span aria-hidden="true">{drawerServicesOpen ? '−' : '+'}</span>
            </button>
            <ul id="drawer-services" hidden={!drawerServicesOpen}>
              <li>
                <Link href="/services">All services</Link>
              </li>
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href}>{service.label}</Link>
                </li>
              ))}
            </ul>
            {primaryNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link className="button button--accent" href={consultationLink.href}>
            {consultationLink.label}
          </Link>
        </div>
      )}
    </header>
  );
}
