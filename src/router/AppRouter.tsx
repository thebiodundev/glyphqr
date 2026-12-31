import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout';
import { Container } from '@/components/ui';
import { HomePage } from '@/pages/HomePage';

const GeneratePage = lazy(() =>
  import('@/pages/GeneratePage').then((mod) => ({ default: mod.GeneratePage }))
);
const LibraryPage = lazy(() =>
  import('@/pages/LibraryPage').then((mod) => ({ default: mod.LibraryPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <Container size="lg" className="py-24 flex flex-col items-center justify-center text-center">
      <Loader2
        className="h-7 w-7 animate-spin text-brand-600 mb-3"
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-ink-secondary">Loading view…</p>
    </Container>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="generate"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <GeneratePage />
              </Suspense>
            }
          />
          <Route
            path="library"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <LibraryPage />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
