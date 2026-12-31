import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight, Menu, X } from 'lucide-react';
import { GitHubIcon } from '@/components/brand/GitHubIcon';
import { Logo } from '@/components/brand/Logo';
import { Container, getButtonClasses } from '@/components/ui';
import { brand } from '@/design-system';
import { cn } from '@/lib/cn';

export interface NavItem {
  label: string;
  to: string;
  matchPath?: string;
}

const navItems: NavItem[] = [
  { label: 'Features', to: '/#features' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Open source', to: '/#open-source' },
  { label: 'Library', to: '/library', matchPath: '/library' },
];

export interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b border-border-subtle/85 bg-surface-elevated/85 backdrop-blur-xl',
        className
      )}
    >
      <Container size="lg">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="inline-flex items-center rounded-[var(--radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2"
              aria-label="GlyphQR Home"
            >
              <Logo size="md" />
            </Link>

            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-1"
            >
              {navItems.map((item) => {
                const isActive = Boolean(
                  item.matchPath && pathname === item.matchPath
                );
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'px-3 py-1.5 text-sm font-medium rounded-[var(--radius-sm)] transition-colors duration-150',
                      isActive
                        ? 'text-brand-700 bg-brand-50/80'
                        : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={brand.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={getButtonClasses({
                variant: 'ghost',
                size: 'sm',
                className: 'text-ink-secondary hover:text-ink-primary',
              })}
            >
              <GitHubIcon className="h-4 w-4 shrink-0" />
              <span>GitHub</span>
            </a>

            <Link
              to="/generate"
              aria-current={pathname === '/generate' ? 'page' : undefined}
              className={getButtonClasses({ variant: 'primary', size: 'sm' })}
            >
              <span>Generate QR</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <Link
              to="/generate"
              aria-current={pathname === '/generate' ? 'page' : undefined}
              className={getButtonClasses({
                variant: 'primary',
                size: 'sm',
                className: 'hidden sm:inline-flex',
              })}
            >
              <span>Generate QR</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              className="inline-flex items-center justify-center h-9 w-9 rounded-[var(--radius-sm)] border border-border-default bg-surface-elevated text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-border-subtle bg-surface-elevated/98 backdrop-blur-xl shadow-md"
        >
          <Container size="lg" className="py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = Boolean(
                  item.matchPath && pathname === item.matchPath
                );
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'px-3 py-2.5 text-sm font-medium rounded-[var(--radius-sm)] transition-colors',
                      isActive
                        ? 'text-brand-700 bg-brand-50/80'
                        : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <a
                href={brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-ink-secondary rounded-[var(--radius-sm)] hover:text-ink-primary hover:bg-surface-subtle transition-colors"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
              </a>

              <div className="pt-3 mt-2 border-t border-border-subtle">
                <Link
                  to="/generate"
                  onClick={() => setMobileMenuOpen(false)}
                  className={getButtonClasses({
                    variant: 'primary',
                    size: 'md',
                    fullWidth: true,
                  })}
                >
                  <span>Generate QR</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
