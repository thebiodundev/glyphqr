import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { ErrorBoundary } from '@/components/ui';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'GlyphQR — Create. Customize. Connect.',
    description:
      'Create beautiful, customizable QR codes in seconds. Completely free, private, browser-based, and open source.',
  },
  '/generate': {
    title: 'QR Customization Studio — GlyphQR',
    description:
      'Generate and customize scannable QR codes for URLs, text, Wi-Fi, email, phone, SMS, and location with logos, frames, and PNG/SVG/JPEG export.',
  },
  '/library': {
    title: 'My QR Library — GlyphQR',
    description:
      'Search, filter, reopen, duplicate, rename, and export your locally saved QR codes stored privately in your browser.',
  },
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  // Per-route SEO title & description
  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? {
      title: 'Page Not Found — GlyphQR',
      description: 'The requested GlyphQR page could not be found.',
    };

    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [pathname]);

  // Accessible scroll management respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (hash) {
      const targetId = hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export function AppLayout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-ink-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-inverse focus:shadow-lg"
      >
        Skip to main content
      </a>

      <RouteEffects />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <ErrorBoundary resetKey={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}
