import {
  Download,
  Image,
  Palette,
  QrCode,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  Badge,
  Card,
  CardDescription,
  CardTitle,
  Container,
} from '@/components/ui';

const features = [
  {
    icon: QrCode,
    title: 'Multiple QR code types',
    description:
      'Encode links, Wi-Fi credentials, plain text, email addresses, phone numbers, and contact cards with structured formatting.',
    meta: ['URL', 'Wi-Fi', 'vCard', 'Text'],
  },
  {
    icon: Palette,
    title: 'Custom colors and styles',
    description:
      'Tailor foreground and background palettes, rounded modules, and geometric finder corners to match your visual identity.',
    swatches: ['#4F46E5', '#7C3AED', '#0F1014', '#059669'],
  },
  {
    icon: Image,
    title: 'Logo integration',
    description:
      'Embed your brand mark right at the center with high error-correction presets so every code stays reliably scannable.',
    badge: 'ECC Level H',
  },
  {
    icon: Download,
    title: 'High-quality downloads',
    description:
      'Export crisp vector SVG files for large-format print or sharp high-resolution PNG assets for decks, apps, and social.',
    meta: ['SVG Vector', 'PNG 4×'],
  },
  {
    icon: Zap,
    title: 'Instant generation',
    description:
      'See every change reflected live as you type or adjust styling—zero loading spinners, zero server round-trips.',
    badge: 'Real-time',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-first processing',
    description:
      'Your URLs, Wi-Fi passwords, and contact details never leave your device. Everything runs locally in your browser.',
    badge: 'Zero servers',
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 scroll-mt-16"
    >
      <Container size="lg">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-brand-600 mb-2.5">
            Features
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-ink-primary">
            Everything you need. Nothing in your way.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
            Engineered with the precision of a developer tool and the craft of a
            modern design studio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                variant="interactive"
                padding="md"
                className="group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-brand-50 text-brand-600 border border-brand-200/70 transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-ink-inverse group-hover:border-brand-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    {feature.badge && (
                      <Badge variant="neutral" size="sm">
                        {feature.badge}
                      </Badge>
                    )}

                    {feature.swatches && (
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {feature.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-3.5 w-3.5 rounded-full border border-black/10 shadow-xs"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <CardTitle className="text-[16px] tracking-[-0.015em]">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="mt-2 text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </div>

                {feature.meta && (
                  <div className="mt-5 pt-4 border-t border-border-subtle flex flex-wrap items-center gap-1.5">
                    {feature.meta.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[var(--radius-xs)] bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary border border-border-subtle"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
