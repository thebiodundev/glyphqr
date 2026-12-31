import { Link } from 'react-router';
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Image,
  Palette,
  QrCode,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon } from '@/components/brand/GitHubIcon';
import {
  Badge,
  Card,
  CardDescription,
  CardTitle,
  Container,
  getButtonClasses,
} from '@/components/ui';
import { brand } from '@/design-system';

const upcomingCapabilities = [
  {
    icon: QrCode,
    title: 'Multi-type QR Inputs',
    description: 'URLs, Wi-Fi networks, plain text, email, phone, and vCard payloads.',
  },
  {
    icon: Palette,
    title: 'Live Visual Styling',
    description: 'Custom foreground/background colors, corner geometry, and dot patterns.',
  },
  {
    icon: Image,
    title: 'Logo & Error Correction',
    description: 'Centered brand mark upload with automatic ECC Level H scan safety.',
  },
  {
    icon: Download,
    title: 'Vector & High-DPI Export',
    description: 'Instant one-click SVG and high-resolution PNG downloads in your browser.',
  },
];

export function GeneratePage() {
  return (
    <div className="relative overflow-x-clip">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-glyph-aura"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[320px] bg-glyph-grid [mask-image:linear-gradient(to_bottom,black_20%,transparent_100%)]"
        aria-hidden="true"
      />

      <Container size="md" className="relative py-16 sm:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <Badge
            variant="brand"
            size="md"
            icon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
            className="mb-5"
          >
            Stage 3 · Next Up
          </Badge>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-ink-primary">
            GlyphQR Studio is coming in Stage 3
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            The interactive client-side QR code generator is the next build
            milestone. No simulated controls here—everything in the studio will
            generate real, scannable, downloadable codes directly in your
            browser.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className={getButtonClasses({ variant: 'primary', size: 'md' })}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to Landing Page</span>
            </Link>

            <a
              href={brand.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={getButtonClasses({ variant: 'secondary', size: 'md' })}
            >
              <GitHubIcon className="h-4 w-4 shrink-0" />
              <span>Follow on GitHub</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {upcomingCapabilities.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} variant="default" padding="md">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-brand-50 text-brand-600 border border-brand-200/70">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <CardTitle className="text-[15px]">{item.title}</CardTitle>
                    <CardDescription className="mt-1 text-[13px]">
                      {item.description}
                    </CardDescription>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
