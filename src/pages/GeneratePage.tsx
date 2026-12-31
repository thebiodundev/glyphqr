import { Sparkles } from 'lucide-react';
import { GeneratorWorkspace } from '@/components/generator';
import { Badge, Container } from '@/components/ui';

export function GeneratePage() {
  return (
    <div className="relative overflow-x-clip">
      {/* Subtle studio top aura */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-glyph-aura"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-glyph-grid [mask-image:linear-gradient(to_bottom,black_15%,transparent_100%)]"
        aria-hidden="true"
      />

      <Container size="lg" className="relative py-10 sm:py-14">
        {/* Workspace page header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <Badge
            variant="brand"
            size="sm"
            icon={<Sparkles className="h-3 w-3" aria-hidden="true" />}
            className="mb-3.5"
          >
            GlyphQR Customization Studio · 100% Local
          </Badge>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-ink-primary">
            QR Customization Studio
          </h1>

          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-ink-secondary">
            Choose a QR format, enter your content, and customize colors, dot
            patterns, finder eyes, center logos, and frames with live
            high-error-correction rendering.
          </p>
        </div>

        <GeneratorWorkspace />
      </Container>
    </div>
  );
}
