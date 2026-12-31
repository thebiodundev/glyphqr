import { BadgeCheck, Code2, ShieldCheck, UserCheck } from 'lucide-react';
import { Container } from '@/components/ui';

const trustItems = [
  {
    icon: BadgeCheck,
    title: '100% Free',
    description: 'No paywalls, watermarks, or scan limits.',
  },
  {
    icon: UserCheck,
    title: 'No account required',
    description: 'Open the studio and create immediately.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-first',
    description: 'Generated locally in your browser.',
  },
  {
    icon: Code2,
    title: 'Open source',
    description: 'MIT-licensed and auditable on GitHub.',
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Core principles"
      className="border-y border-border-subtle bg-surface-elevated"
    >
      <Container size="lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-border-subtle">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 py-5 sm:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-brand-50 text-brand-600 border border-brand-200/70">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold tracking-[-0.01em] text-ink-primary">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
