import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from '@/components/brand/GitHubIcon';
import { Logo } from '@/components/brand/Logo';
import { Container } from '@/components/ui';
import { brand } from '@/design-system';

const productLinks = [
  { label: 'Features', to: '/#features' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Open source', to: '/#open-source' },
  { label: 'My QR Library', to: '/library' },
  { label: 'Generate QR', to: '/generate' },
];

const openSourceLinks = [
  { label: 'GitHub Repository', href: brand.githubUrl },
  { label: 'MIT License', href: brand.licenseUrl },
  { label: 'Issues & Roadmap', href: brand.issuesUrl },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface-elevated">
      <Container size="lg" className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-6 space-y-3.5">
            <Link
              to="/"
              className="inline-flex items-center rounded-[var(--radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2"
              aria-label="GlyphQR Home"
            >
              <Logo size="md" />
            </Link>
            <p className="text-sm font-medium text-ink-primary">
              {brand.tagline}
            </p>
            <p className="text-sm leading-relaxed text-ink-muted max-w-sm">
              A free, privacy-first, open-source QR code studio built to run
              entirely in your browser—with no accounts, no watermarks, and no
              tracking.
            </p>
          </div>

          {/* Product column */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-primary mb-3.5">
              Product
            </h2>
            <ul className="space-y-2.5">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Open source column */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-primary mb-3.5">
              Open Source
            </h2>
            <ul className="space-y-2.5">
              {openSourceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-150"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-muted"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-ink-muted">
            © 2026 {brand.name}. Released under the{' '}
            <a
              href={brand.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-secondary hover:text-ink-primary underline underline-offset-4 decoration-border-strong transition-colors"
            >
              {brand.license} License
            </a>
            .
          </p>

          <a
            href={brand.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-ink-primary transition-colors"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>thebiodundev/glyphqr</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
