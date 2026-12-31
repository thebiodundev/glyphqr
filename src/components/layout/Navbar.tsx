import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { Badge, Container } from '@/components/ui';
import { cn } from '@/lib/cn';

export interface NavItem {
  label: string;
  to: string;
  isAnchor?: boolean;
}

const navItems: NavItem[] = [
  { label: 'Overview', to: '/' },
  { label: 'Tokens', to: '/#tokens', isAnchor: true },
  { label: 'Components', to: '/#components', isAnchor: true },
];

export interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b border-border-subtle/90 bg-surface-elevated/80 backdrop-blur-md',
        className
      )}
    >
      <Container size="lg">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="inline-flex items-center rounded-[var(--radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2"
              aria-label="GlyphQR Home"
            >
              <Logo size="md" />
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
              {navItems.map((item) =>
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href={item.to}
                    className="px-3 py-1.5 text-sm font-medium text-ink-secondary rounded-[var(--radius-sm)] transition-colors duration-150 hover:text-ink-primary hover:bg-surface-subtle"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      cn(
                        'px-3 py-1.5 text-sm font-medium rounded-[var(--radius-sm)] transition-colors duration-150',
                        isActive
                          ? 'text-ink-primary bg-surface-subtle'
                          : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>
          </div>

          <div className="hidden sm:flex items-center gap-2.5">
            <Badge variant="brand" size="sm" dot>
              Stage 1 · Foundation
            </Badge>
            <Badge variant="outline" size="sm">
              MIT License
            </Badge>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center h-9 w-9 rounded-[var(--radius-sm)] border border-border-default bg-surface-elevated text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border-subtle bg-surface-elevated">
          <Container size="lg" className="py-3">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navItems.map((item) =>
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 text-sm font-medium text-ink-secondary rounded-[var(--radius-sm)] hover:text-ink-primary hover:bg-surface-subtle transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'px-3 py-2 text-sm font-medium rounded-[var(--radius-sm)] transition-colors',
                        isActive
                          ? 'text-ink-primary bg-surface-subtle'
                          : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
              <div className="flex items-center gap-2 pt-2 mt-2 border-t border-border-subtle px-3">
                <Badge variant="brand" size="sm" dot>
                  Stage 1 · Foundation
                </Badge>
                <Badge variant="outline" size="sm">
                  MIT License
                </Badge>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
