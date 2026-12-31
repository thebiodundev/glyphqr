import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { Container } from './Container';

export interface ErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, message: null });
    }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Kept client-side with zero external telemetry
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: null });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <Container size="sm" className="py-16 sm:py-24">
        <Card
          role="alert"
          variant="default"
          padding="lg"
          className="text-center border-danger-200"
        >
          <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-danger-50 text-danger-600 border border-danger-200">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="text-xl font-bold tracking-[-0.025em] text-ink-primary">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
            {this.state.message ??
              'This section encountered an unexpected error. Your saved QR library remains safe in local browser storage.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={this.handleReset}
              leftIcon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
            >
              Try again
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => window.location.assign('/')}
            >
              Back to Home
            </Button>
          </div>
        </Card>
      </Container>
    );
  }
}
