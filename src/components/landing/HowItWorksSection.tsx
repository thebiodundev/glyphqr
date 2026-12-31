import { Download, QrCode, Sliders } from 'lucide-react';
import { Card, CardDescription, CardTitle, Container } from '@/components/ui';

const steps = [
  {
    number: '01',
    icon: QrCode,
    title: 'Choose your QR type.',
    description:
      'Pick from links, Wi-Fi networks, plain text, email, or contact details and enter the content you want to share.',
  },
  {
    number: '02',
    icon: Sliders,
    title: 'Customize your design.',
    description:
      'Refine colors, module geometry, corner eyes, error correction, and optional center logo branding with live feedback.',
  },
  {
    number: '03',
    icon: Download,
    title: 'Download and share.',
    description:
      'Export production-ready vector SVG or crisp PNG assets instantly—no watermarks, no sign-up walls, no expirations.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 border-y border-border-subtle bg-surface-subtle/60 scroll-mt-16"
    >
      <Container size="lg">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-brand-600 mb-2.5">
            How it works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-ink-primary">
            From idea to scannable asset in three steps.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
            A streamlined workflow built to stay fast, predictable, and
            distraction-free.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Subtle desktop connector line */}
          <div
            className="pointer-events-none hidden md:block absolute top-11 left-[16%] right-[16%] h-px bg-gradient-to-r from-border-subtle via-brand-200 to-border-subtle"
            aria-hidden="true"
          />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Card
                key={step.number}
                variant="default"
                padding="md"
                className="relative flex flex-col"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-surface-canvas text-brand-600 border border-border-default shadow-xs">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.06em] text-brand-600 bg-brand-50 border border-brand-200/70 rounded-full px-2.5 py-0.5">
                    STEP {step.number}
                  </span>
                </div>

                <CardTitle className="text-[17px] tracking-[-0.015em]">
                  {step.title}
                </CardTitle>
                <CardDescription className="mt-2 text-sm leading-relaxed">
                  {step.description}
                </CardDescription>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
