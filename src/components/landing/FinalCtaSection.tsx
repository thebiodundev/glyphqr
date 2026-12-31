import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { GitHubIcon } from '@/components/brand/GitHubIcon';
import { Container, getButtonClasses } from '@/components/ui';
import { brand } from '@/design-system';

export function FinalCtaSection() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container size="lg">
        <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-border-default/90 bg-surface-elevated shadow-md px-6 py-14 sm:px-12 sm:py-16 text-center">
          {/* Subtle top indigo radiance & dot grid */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-glyph-aura"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-glyph-grid opacity-60 [mask-image:radial-gradient(65%_65%_at_50%_0%,black,transparent)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent"
            aria-hidden="true"
          />

          <div className="relative max-w-xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-brand-600 mb-3">
              {brand.tagline}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-ink-primary">
              Ready to make your first QR code?
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
              No sign-up, no watermarks, and no hidden fees. Launch the studio
              and create a clean, scannable code in seconds.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/generate"
                className={getButtonClasses({
                  variant: 'primary',
                  size: 'lg',
                  className: 'group',
                })}
              >
                <span>Generate QR</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={getButtonClasses({ variant: 'secondary', size: 'lg' })}
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
