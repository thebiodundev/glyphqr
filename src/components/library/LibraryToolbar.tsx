import { ArrowUpDown, ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import { QR_TYPE_ICONS } from '@/components/generator';
import { Button, Card, Input } from '@/components/ui';
import {
  QR_TYPES,
  type LibrarySortOption,
  type QrType,
  type SavedQrRecord,
} from '@/features/qr';
import { cn } from '@/lib/cn';

export interface LibraryToolbarProps {
  items: readonly SavedQrRecord[];
  query: string;
  typeFilter: 'all' | QrType;
  sortBy: LibrarySortOption;
  onChangeQuery: (value: string) => void;
  onChangeTypeFilter: (value: 'all' | QrType) => void;
  onChangeSortBy: (value: LibrarySortOption) => void;
  onResetFilters: () => void;
}

const SORT_OPTIONS: Array<{ value: LibrarySortOption; label: string }> = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'updated', label: 'Recently updated' },
  { value: 'name', label: 'Name (A–Z)' },
];

export function LibraryToolbar({
  items,
  query,
  typeFilter,
  sortBy,
  onChangeQuery,
  onChangeTypeFilter,
  onChangeSortBy,
  onResetFilters,
}: LibraryToolbarProps) {
  const hasActiveFilters =
    query.trim().length > 0 || typeFilter !== 'all' || sortBy !== 'newest';

  const countsByType = items.reduce(
    (acc, item) => {
      acc[item.type] = (acc[item.type] ?? 0) + 1;
      return acc;
    },
    {} as Partial<Record<QrType, number>>
  );

  return (
    <Card variant="default" padding="md" className="space-y-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* Search */}
        <div className="flex-1 min-w-0">
          <Input
            aria-label="Search saved QR codes"
            placeholder="Search by name, URL, network, or content..."
            value={query}
            onChange={(event) => onChangeQuery(event.target.value)}
            leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
            rightElement={
              query ? (
                <button
                  type="button"
                  onClick={() => onChangeQuery('')}
                  aria-label="Clear search"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-ink-muted hover:bg-surface-subtle hover:text-ink-primary cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : undefined
            }
          />
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative flex-1 sm:flex-none">
            <ArrowUpDown
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-muted"
              aria-hidden="true"
            />
            <select
              aria-label="Sort saved QR codes"
              value={sortBy}
              onChange={(event) =>
                onChangeSortBy(event.target.value as LibrarySortOption)
              }
              className="h-10 w-full sm:w-48 appearance-none rounded-[var(--radius-md)] border border-border-default bg-surface-elevated pl-9 pr-9 text-sm font-medium text-ink-primary shadow-xs transition-colors hover:border-border-strong focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/12 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
              aria-hidden="true"
            />
          </div>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onResetFilters}
              leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* QR Type Filter Pills */}
      <div
        role="group"
        aria-label="Filter saved QR codes by type"
        className="flex flex-wrap items-center gap-1.5"
      >
        <button
          type="button"
          aria-pressed={typeFilter === 'all'}
          onClick={() => onChangeTypeFilter('all')}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-all duration-150 cursor-pointer',
            typeFilter === 'all'
              ? 'border-brand-400 bg-brand-50 text-brand-700 shadow-xs'
              : 'border-border-subtle bg-surface-canvas text-ink-secondary hover:border-border-strong hover:text-ink-primary'
          )}
        >
          <span>All</span>
          <span className="font-mono text-[11px] opacity-75">
            {items.length}
          </span>
        </button>

        {QR_TYPES.map((type) => {
          const Icon = QR_TYPE_ICONS[type.id];
          const count = countsByType[type.id] ?? 0;
          const active = typeFilter === type.id;

          return (
            <button
              key={type.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChangeTypeFilter(type.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-all duration-150 cursor-pointer',
                active
                  ? 'border-brand-400 bg-brand-50 text-brand-700 shadow-xs'
                  : 'border-border-subtle bg-surface-canvas text-ink-secondary hover:border-border-strong hover:text-ink-primary'
              )}
            >
              <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{type.shortLabel}</span>
              <span className="font-mono text-[11px] opacity-75">{count}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
