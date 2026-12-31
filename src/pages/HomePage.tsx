import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Box,
  Check,
  Code2,
  Layers,
  Palette,
  QrCode,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Type,
} from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  getButtonClasses,
  Input,
} from '@/components/ui';
import { brand, colors, radii, shadows } from '@/design-system';

const brandSwatches = [
  { token: '50', hex: colors.brand[50], light: true },
  { token: '100', hex: colors.brand[100], light: true },
  { token: '200', hex: colors.brand[200], light: true },
  { token: '400', hex: colors.brand[400], light: false },
  { token: '500', hex: colors.brand[500], light: false },
  { token: '600', hex: colors.brand[600], light: false },
  { token: '700', hex: colors.brand[700], light: false },
  { token: '900', hex: colors.brand[900], light: false },
];

const neutralSwatches = [
  { name: 'Canvas', hex: colors.surface.canvas, bordered: true },
  { name: 'Elevated', hex: colors.surface.elevated, bordered: true },
  { name: 'Subtle', hex: colors.surface.subtle, bordered: true },
  { name: 'Border', hex: colors.border.default, bordered: false },
  { name: 'Ink Muted', hex: colors.ink.muted, bordered: false },
  { name: 'Ink Primary', hex: colors.ink.primary, bordered: false },
];

const stackItems = [
  { label: 'React + TypeScript', detail: 'Strict mode, React 19 JSX' },
  { label: 'Vite + Tailwind v4', detail: 'CSS-first @theme design tokens' },
  { label: 'React Router', detail: 'Client routing & shared layout' },
  { label: 'Lucide + qrcode', detail: 'Icons & core QR engine ready' },
];

export function HomePage() {
  const [sampleValue, setSampleValue] = useState('');
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);

  useEffect(() => {
    if (!isLoadingDemo) return;
    const timer = window.setTimeout(() => setIsLoadingDemo(false), 1200);
    return () => window.clearTimeout(timer);
  }, [isLoadingDemo]);

  const handlePreviewLoading = () => {
    setIsLoadingDemo(true);
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle hero aura & grid backdrop */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-glyph-aura"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-glyph-grid [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Brand Verification Header */}
      <section className="relative pt-14 pb-12 sm:pt-20 sm:pb-16">
        <Container size="lg">
          <div className="max-w-2xl">
            <Badge
              variant="brand"
              size="md"
              icon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
              className="mb-5"
            >
              Stage 1 · Project Foundation &amp; Design System
            </Badge>

            <div className="flex items-center gap-3.5 mb-4">
              <Logo size="lg" showWordmark={false} />
              <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-ink-primary">
                {brand.name}
              </h1>
            </div>

            <p className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-brand-600 mb-3">
              {brand.tagline}
            </p>

            <p className="text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-xl">
              A free and open-source QR code generator built with precision
              typography, tactile neutral surfaces, and an indigo accent system.
              This placeholder view verifies the Stage 1 foundation before the
              landing page and generator studio are built.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#components"
                className={getButtonClasses({ variant: 'primary', size: 'md' })}
              >
                <span>Inspect Components</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#tokens"
                className={getButtonClasses({ variant: 'secondary', size: 'md' })}
              >
                <Palette className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Design Tokens</span>
              </a>
            </div>
          </div>

          {/* Stack readiness strip */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {stackItems.map((item) => (
              <Card key={item.label} variant="default" padding="sm">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-50 text-success-600 border border-success-200">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink-primary">
                      {item.label}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">{item.detail}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Design Tokens Section */}
      <section
        id="tokens"
        className="py-12 border-t border-border-subtle scroll-mt-16"
      >
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-600 mb-1.5">
                Foundation
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-ink-primary">
                Design System Tokens
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              Defined in Tailwind v4 <code className="text-xs text-ink-secondary">@theme</code> and mirrored in typed TypeScript tokens.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Color Palette Card */}
            <Card variant="default" padding="md" className="lg:col-span-7">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <CardTitle>Color System</CardTitle>
                </div>
                <CardDescription>
                  Sophisticated neutral canvas paired with a distinctive indigo accent ramp.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                <div>
                  <p className="text-xs font-medium text-ink-muted mb-2.5">
                    Brand Accent (Indigo)
                  </p>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {brandSwatches.map((swatch) => (
                      <div key={swatch.token} className="flex flex-col gap-1.5">
                        <div
                          className="h-11 rounded-[var(--radius-sm)] border border-black/5 shadow-xs"
                          style={{ backgroundColor: swatch.hex }}
                          title={`brand-${swatch.token}: ${swatch.hex}`}
                        />
                        <div className="leading-tight">
                          <p className="text-[11px] font-medium text-ink-primary">
                            {swatch.token}
                          </p>
                          <p className="font-mono text-[10px] text-ink-muted">
                            {swatch.hex}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-ink-muted mb-2.5">
                    Neutrals &amp; Surfaces
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {neutralSwatches.map((swatch) => (
                      <div key={swatch.name} className="flex flex-col gap-1.5">
                        <div
                          className="h-10 rounded-[var(--radius-sm)] border border-border-default/80"
                          style={{ backgroundColor: swatch.hex }}
                          title={`${swatch.name}: ${swatch.hex}`}
                        />
                        <div className="leading-tight">
                          <p className="text-[11px] font-medium text-ink-primary">
                            {swatch.name}
                          </p>
                          <p className="font-mono text-[10px] text-ink-muted">
                            {swatch.hex}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Typography & Elevation Card */}
            <Card variant="default" padding="md" className="lg:col-span-5">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <CardTitle>Typography &amp; Depth</CardTitle>
                </div>
                <CardDescription>
                  Inter with tight display tracking, JetBrains Mono for code tokens, and subtle layered elevation.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2.5 rounded-[var(--radius-md)] bg-surface-subtle/70 border border-border-subtle p-4">
                  <p className="text-2xl font-bold tracking-[-0.03em] text-ink-primary">
                    Display Heading
                  </p>
                  <p className="text-base font-semibold tracking-[-0.015em] text-ink-primary">
                    Section Heading · 16px SemiBold
                  </p>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Clean body copy engineered for legibility across high-density controls and studio inspectors.
                  </p>
                  <p className="font-mono text-xs text-brand-600">
                    --radius-md: {radii.md} · --shadow-card
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <div
                    className="rounded-[var(--radius-md)] bg-surface-elevated border border-border-subtle p-3 text-center"
                    style={{ boxShadow: shadows.xs }}
                  >
                    <p className="text-xs font-medium text-ink-primary">xs</p>
                    <p className="text-[11px] text-ink-muted">Inputs</p>
                  </div>
                  <div
                    className="rounded-[var(--radius-md)] bg-surface-elevated border border-border-subtle p-3 text-center"
                    style={{ boxShadow: shadows.md }}
                  >
                    <p className="text-xs font-medium text-ink-primary">md</p>
                    <p className="text-[11px] text-ink-muted">Popovers</p>
                  </div>
                  <div
                    className="rounded-[var(--radius-md)] bg-brand-600 text-ink-inverse p-3 text-center"
                    style={{ boxShadow: shadows.brand }}
                  >
                    <p className="text-xs font-medium">brand</p>
                    <p className="text-[11px] text-brand-100">Primary</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Reusable Components Verification Section */}
      <section
        id="components"
        className="py-12 border-t border-border-subtle scroll-mt-16"
      >
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-600 mb-1.5">
                Primitives
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-ink-primary">
                Reusable UI Components
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              Accessible, strongly typed primitives ready for the GlyphQR landing page and studio workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Buttons */}
            <Card variant="default" padding="md">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <CardTitle>Buttons</CardTitle>
                </div>
                <CardDescription>
                  Five tactile variants across three sizes with Lucide icon and loading support.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    variant="primary"
                    leftIcon={<QrCode className="h-4 w-4" aria-hidden="true" />}
                  >
                    Primary
                  </Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="subtle">Subtle</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-border-subtle">
                  <Button size="sm" variant="secondary">
                    Small
                  </Button>
                  <Button size="md" variant="secondary">
                    Medium
                  </Button>
                  <Button size="lg" variant="secondary">
                    Large
                  </Button>
                  <Button
                    size="md"
                    variant="primary"
                    isLoading={isLoadingDemo}
                    onClick={handlePreviewLoading}
                  >
                    {isLoadingDemo ? 'Loading…' : 'Preview Loading'}
                  </Button>
                  <Button size="md" variant="secondary" disabled>
                    Disabled
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Inputs */}
            <Card variant="default" padding="md">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <CardTitle>Inputs</CardTitle>
                </div>
                <CardDescription>
                  Accessible labeled fields with focus rings, adornments, helper hints, and validation states.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <Input
                  label="Text field verification"
                  placeholder="Type anything to verify input interaction..."
                  value={sampleValue}
                  onChange={(event) => setSampleValue(event.target.value)}
                  leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
                  hint={
                    sampleValue
                      ? `Live value length: ${sampleValue.length} character${sampleValue.length === 1 ? '' : 's'}`
                      : 'Supports controlled values, icons, and accessible hint text.'
                  }
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <Input
                    label="Error state"
                    defaultValue="invalid-input"
                    error="Example validation error message."
                    leftIcon={
                      <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    }
                  />
                  <Input
                    label="Disabled state"
                    defaultValue="Read-only preview"
                    disabled
                  />
                </div>
              </CardContent>
            </Card>

            {/* Badges */}
            <Card variant="default" padding="md">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <CardTitle>Badges</CardTitle>
                </div>
                <CardDescription>
                  Compact metadata pills for status, licenses, formats, and feature flags.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="brand" dot>
                    Indigo Brand
                  </Badge>
                  <Badge variant="neutral">Neutral</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success" dot>
                    Operational
                  </Badge>
                  <Badge variant="warning" dot>
                    Beta
                  </Badge>
                  <Badge variant="danger" dot>
                    Error
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border-subtle">
                  <Badge
                    variant="brand"
                    size="sm"
                    icon={<Code2 className="h-3 w-3" aria-hidden="true" />}
                  >
                    Open Source
                  </Badge>
                  <Badge variant="neutral" size="sm">
                    100% Client-Side
                  </Badge>
                  <Badge variant="outline" size="sm">
                    No Tracking
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Cards */}
            <Card variant="default" padding="md">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Box className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <CardTitle>Cards &amp; Surfaces</CardTitle>
                </div>
                <CardDescription>
                  Composable surface variants with subtle borders, smooth hover elevation, and structured slots.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Card variant="subtle" padding="sm">
                  <CardTitle className="text-sm">Subtle Surface</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Recessed panel for secondary controls and token previews.
                  </CardDescription>
                </Card>

                <Card variant="interactive" padding="sm">
                  <CardTitle className="text-sm">Interactive Card</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Hover for tactile border and subtle elevation shift.
                  </CardDescription>
                </Card>
              </CardContent>

              <CardFooter>
                <span className="text-xs text-ink-muted">
                  Next milestone: Stage 2 · Landing Page &amp; Studio Architecture
                </span>
                <Badge variant="brand" size="sm">
                  Ready
                </Badge>
              </CardFooter>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
