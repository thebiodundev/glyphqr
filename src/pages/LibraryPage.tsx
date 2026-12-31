import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  AlertCircle,
  AlertTriangle,
  FolderOpen,
  HardDrive,
  Loader2,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import { LibraryToolbar, SavedQrCard } from '@/components/library';
import {
  Badge,
  Button,
  Card,
  Container,
  getButtonClasses,
} from '@/components/ui';
import {
  deleteSavedQrCode,
  duplicateSavedQrCode,
  filterAndSortSavedQrs,
  listSavedQrCodes,
  renameSavedQrCode,
  type LibrarySortOption,
  type QrType,
  type SavedQrRecord,
} from '@/features/qr';

export function LibraryPage() {
  const [items, setItems] = useState<SavedQrRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [skippedCorruptedCount, setSkippedCorruptedCount] = useState(0);

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | QrType>('all');
  const [sortBy, setSortBy] = useState<LibrarySortOption>('newest');

  const loadLibrary = useCallback(async () => {
    setIsLoading(true);
    setStorageError(null);

    try {
      const result = await listSavedQrCodes();
      setItems(result.items);
      setSkippedCorruptedCount(result.skippedCorruptedCount);
    } catch (err) {
      setStorageError(
        err instanceof Error
          ? err.message
          : 'Unable to load saved QR codes from browser storage.'
      );
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLibrary();
  }, [loadLibrary]);

  const visibleItems = useMemo(
    () => filterAndSortSavedQrs(items, { query, typeFilter, sortBy }),
    [items, query, typeFilter, sortBy]
  );

  const handleRename = async (id: string, nextName: string) => {
    const updated = await renameSavedQrCode(id, nextName);
    setItems((prev) => prev.map((item) => (item.id === id ? updated : item)));
  };

  const handleDuplicate = async (id: string) => {
    const duplicated = await duplicateSavedQrCode(id);
    setItems((prev) => [duplicated, ...prev]);
  };

  const handleDelete = async (id: string) => {
    await deleteSavedQrCode(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetFilters = () => {
    setQuery('');
    setTypeFilter('all');
    setSortBy('newest');
  };

  return (
    <div className="relative overflow-x-clip">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-glyph-aura"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-glyph-grid [mask-image:linear-gradient(to_bottom,black_15%,transparent_100%)]"
        aria-hidden="true"
      />

      <Container size="lg" className="relative py-10 sm:py-14 space-y-6">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <Badge
              variant="brand"
              size="sm"
              icon={<HardDrive className="h-3 w-3" aria-hidden="true" />}
              className="mb-3.5"
            >
              Local Browser Storage · 100% Private
            </Badge>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-ink-primary">
                My QR Library
              </h1>
              {!isLoading && (
                <Badge
                  variant="outline"
                  size="md"
                  data-testid="library-total-count"
                >
                  {items.length} saved
                </Badge>
              )}
            </div>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-ink-secondary">
              Reopen, customize, duplicate, rename, or export your saved QR
              codes anytime—stored locally in your browser with no accounts or
              cloud servers.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/generate"
              className={getButtonClasses({ variant: 'primary', size: 'md' })}
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Create QR Code</span>
            </Link>
          </div>
        </div>

        {/* Storage warnings / errors */}
        {skippedCorruptedCount > 0 && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-warning-200 bg-warning-50 px-4 py-3 text-xs text-warning-700"
          >
            <AlertTriangle
              className="h-4 w-4 shrink-0 mt-0.5 text-warning-600"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              Skipped {skippedCorruptedCount} corrupted local record
              {skippedCorruptedCount === 1 ? '' : 's'} to keep your library safe.
            </p>
          </div>
        )}

        {storageError && (
          <Card
            role="alert"
            variant="default"
            padding="md"
            className="border-danger-200 bg-danger-50/70"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-sm text-danger-700">
                <AlertCircle
                  className="h-5 w-5 shrink-0 mt-0.5 text-danger-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Local storage unavailable</p>
                  <p className="text-xs mt-0.5 leading-relaxed">{storageError}</p>
                </div>
              </div>
              <Button variant="secondary" size="sm" onClick={loadLibrary}>
                Retry
              </Button>
            </div>
          </Card>
        )}

        {/* Loading state */}
        {isLoading ? (
          <Card variant="default" padding="lg" className="text-center py-16">
            <Loader2
              className="mx-auto h-7 w-7 animate-spin text-brand-600 mb-3"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-ink-primary">
              Loading your saved QR codes…
            </p>
          </Card>
        ) : items.length === 0 ? (
          /* Empty Library State */
          <Card
            data-testid="library-empty-state"
            variant="default"
            padding="lg"
            className="text-center py-16"
          >
            <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-brand-50 text-brand-600 border border-brand-200/70">
              <FolderOpen className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-ink-primary">
              Your QR library is empty
            </h2>
            <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
              Create a QR code in the studio, customize its colors, pattern,
              logo, or frame, and save it here for instant access later.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                to="/generate"
                className={getButtonClasses({ variant: 'primary', size: 'md' })}
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Create your first QR code</span>
              </Link>
            </div>
          </Card>
        ) : (
          /* Active Library Dashboard */
          <div className="space-y-5">
            <LibraryToolbar
              items={items}
              query={query}
              typeFilter={typeFilter}
              sortBy={sortBy}
              onChangeQuery={setQuery}
              onChangeTypeFilter={setTypeFilter}
              onChangeSortBy={setSortBy}
              onResetFilters={handleResetFilters}
            />

            {visibleItems.length === 0 ? (
              <Card
                data-testid="library-no-results"
                variant="default"
                padding="lg"
                className="text-center py-14"
              >
                <span className="mx-auto mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-surface-subtle text-ink-muted border border-border-subtle">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-semibold text-ink-primary">
                  No matching QR codes
                </h2>
                <p className="mt-1.5 text-sm text-ink-secondary max-w-sm mx-auto">
                  Try adjusting your search query or clearing your QR type
                  filter.
                </p>
                <div className="mt-5 flex justify-center">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleResetFilters}
                    leftIcon={
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    }
                  >
                    Reset filters
                  </Button>
                </div>
              </Card>
            ) : (
              <div
                data-testid="saved-qr-grid"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {visibleItems.map((record) => (
                  <SavedQrCard
                    key={record.id}
                    record={record}
                    onRename={handleRename}
                    onDuplicate={handleDuplicate}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </div>
  );
}
