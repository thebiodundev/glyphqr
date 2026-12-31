import { Logo } from '@/components/brand/Logo';
import { Container } from '@/components/ui';
import { brand } from '@/design-system';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface-elevated">
      <Container size="lg" className="py-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <p className="text-xs text-ink-muted">{brand.tagline}</p>
          </div>
          <p className="text-xs text-ink-muted">
            Free &amp; Open-Source · {brand.license} License
          </p>
        </div>
      </Container>
    </footer>
  );
}
