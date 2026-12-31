import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Badge, Card, Container, getButtonClasses } from '@/components/ui';

export function NotFoundPage() {
  return (
    <Container size="sm" className="py-20 sm:py-28">
      <Card variant="default" padding="lg" className="text-center">
        <Badge variant="brand" size="sm" className="mb-4">
          404
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-ink-primary">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto">
          The route you requested does not exist yet in this Stage 1 foundation build.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            to="/"
            className={getButtonClasses({ variant: 'primary', size: 'md' })}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        </div>
      </Card>
    </Container>
  );
}
