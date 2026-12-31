import { ArrowUpRight, Check, Cpu, Lock, Terminal } from 'lucide-react';
import { GitHubIcon } from '@/components/brand/GitHubIcon';
import { Badge, Container, getButtonClasses } from '@/components/ui';
import { brand } from '@/design-system';

const openSourceGuarantees = [
  '100% browser-based execution — zero backend servers or cloud storage',
  'Zero analytics trackers, ad scripts, or dynamic redirect traps',
  'Permissive MIT license for personal, commercial, and self-hosted use',
];

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="py-20 sm:py-28 scroll-mt-16"
    >
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial copy */}
          <div className="lg:col-span-6">
            <Badge variant="brand" size="md" dot className="mb-5">
              Open Source · MIT License
            </Badge>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] leading-[1.12] text-ink-primary">
              Free to use. Free to inspect. Free to improve.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Most QR tools lock basic downloads behind subscriptions or route
              your links through opaque tracking redirects. GlyphQR is built in
              the open and runs completely inside your browser—so you own every
              code you generate, forever.
            </p>

            <ul className="mt-6 space-y-3">
              {openSourceGuarantees.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 border border-brand-200/80">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={getButtonClasses({ variant: 'primary', size: 'md' })}
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>Explore on GitHub</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={brand.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={getButtonClasses({ variant: 'secondary', size: 'md' })}
              >
                <span>Read MIT License</span>
              </a>
            </div>
          </div>

          {/* Developer-friendly dark inspection panel */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[var(--radius-xl)] bg-surface-inverse text-ink-inverse border border-white/10 shadow-lg overflow-hidden">
              {/* Subtle top indigo sheen */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl"
                aria-hidden="true"
              />

              {/* Panel header */}
              <div className="relative flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-2 font-mono text-xs text-white/75">
                  <Terminal className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                  <span>thebiodundev/glyphqr</span>
                </div>
                <span className="rounded-full bg-brand-500/15 border border-brand-400/30 px-2.5 py-0.5 font-mono text-[11px] text-brand-200">
                  MIT · Public
                </span>
              </div>

              {/* Architectural inspection content */}
              <div className="relative p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed space-y-4">
                <div className="space-y-1.5 text-white/80">
                  <p className="text-white/45">// Transparent browser-only runtime</p>
                  <p>
                    <span className="text-brand-300">const</span>{' '}
                    <span className="text-white">glyphqr</span>{' '}
                    <span className="text-white/50">=</span>{' '}
                    <span className="text-white/50">{'{'}</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-white/60">execution:</span>{' '}
                    <span className="text-emerald-300">&apos;100% client-side&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-white/60">networkCalls:</span>{' '}
                    <span className="text-brand-300">0</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-white/60">license:</span>{' '}
                    <span className="text-emerald-300">&apos;MIT&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-white/60">stack:</span>{' '}
                    <span className="text-white/50">[</span>
                    <span className="text-emerald-300">&apos;React&apos;</span>,{' '}
                    <span className="text-emerald-300">&apos;TypeScript&apos;</span>,{' '}
                    <span className="text-emerald-300">&apos;qrcode&apos;</span>
                    <span className="text-white/50">]</span>,
                  </p>
                  <p>
                    <span className="text-white/50">{'}'};</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                  <div className="flex items-center gap-2.5 rounded-[var(--radius-md)] bg-white/[0.04] border border-white/8 px-3.5 py-2.5">
                    <Cpu className="h-4 w-4 text-brand-400 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-white">Local Engine</p>
                      <p className="text-[11px] text-white/55">Runs in your tab</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-[var(--radius-md)] bg-white/[0.04] border border-white/8 px-3.5 py-2.5">
                    <Lock className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-white">Zero Telemetry</p>
                      <p className="text-[11px] text-white/55">No tracking cookies</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
