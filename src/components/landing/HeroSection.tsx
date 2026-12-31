import { Link } from 'react-router';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { Badge, Container, getButtonClasses } from '@/components/ui';
import { HeroQrPreview } from './HeroQrPreview';

export function HeroSection() {
  return (
    <section className="relative overflow-x-clip pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      {/* Subtle Linear/Raycast ambient aura + grid */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-glyph-aura"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-glyph-grid [mask-image:linear-gradient(to_bottom,black_20%,transparent_100%)]"
        aria-hidden="true"
      />

      <Container size="lg" className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <Badge
              variant="brand"
              size="md"
              icon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
              className="mb-6"
            >
              Free &amp; Open-Source QR Studio
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.04em] leading-[1.06] text-ink-primary">
              Your ideas deserve a{' '}
              <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-accent-violet bg-clip-text text-transparent">
                better connection.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-secondary max-w-xl">
              Create beautiful, customizable QR codes in seconds. Completely
              free, private and open source.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/generate"
                className={getButtonClasses({
                  variant: 'primary',
                  size: 'lg',
                  className: 'group',
                })}
              >
                <span>Create your QR code</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#features"
                className={getButtonClasses({ variant: 'secondary', size: 'lg' })}
              >
                <Layers className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <span>Explore features</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                100% browser-based
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                Crisp SVG &amp; PNG export
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                MIT Licensed
              </span>
            </div>
          </div>

          {/* Right visual demonstration */}
          <div className="lg:col-span-6 xl:col-span-6 lg:pl-4">
            <HeroQrPreview />
          </div>
        </div>
      </Container>
    </section>
  );
}
