import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  CopyPlus,
  FolderOpen,
  X,
} from 'lucide-react';
import { Badge, Button, Card, Input } from '@/components/ui';
import {
  buildSuggestedQrName,
  MAX_SAVED_QR_NAME_LENGTH,
  type QrGenerationStatus,
  type QrTypeDefinition,
  type SavedQrRecord,
} from '@/features/qr';

export interface SaveQrPanelProps {
  typeDefinition: QrTypeDefinition;
  payload: string | null;
  summary: string | null;
  generationStatus: QrGenerationStatus;
  editingRecord: SavedQrRecord | null;
  libraryCount: number | null;
  onSaveNew: (name: string) => Promise<SavedQrRecord>;
  onUpdateExisting: (id: string, name: string) => Promise<SavedQrRecord>;
  onDetachEditing: () => void;
}

export function SaveQrPanel({
  typeDefinition,
  payload,
  summary,
  generationStatus,
  editingRecord,
  libraryCount,
  onSaveNew,
  onUpdateExisting,
  onDetachEditing,
}: SaveQrPanelProps) {
  const [nameDraft, setNameDraft] = useState('');
  const [hasCustomName, setHasCustomName] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savingMode, setSavingMode] = useState<'save' | 'update' | 'as-new' | null>(
    null
  );
  const [feedback, setFeedback] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);

  const suggestedName = useMemo(
    () => buildSuggestedQrName(typeDefinition.id, payload, summary),
    [typeDefinition.id, payload, summary]
  );

  // Sync name field when opening a saved record for editing
  useEffect(() => {
    if (editingRecord) {
      setNameDraft(editingRecord.name);
      setHasCustomName(true);
    } else {
      setNameDraft('');
      setHasCustomName(false);
    }
  }, [editingRecord?.id, editingRecord?.name]);

  useEffect(() => {
    setFeedback(null);
  }, [payload]);

  useEffect(() => {
    if (!feedback || feedback.kind !== 'success') return;
    const timer = window.setTimeout(() => setFeedback(null), 5000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const displayedName = hasCustomName ? nameDraft : suggestedName;
  const effectiveName = displayedName.trim() || suggestedName;

  const canSave =
    Boolean(payload) &&
    generationStatus !== 'generating' &&
    generationStatus !== 'error' &&
    !isSaving;

  const handleSaveNew = async () => {
    if (!canSave) return;
    setIsSaving(true);
    setSavingMode(editingRecord ? 'as-new' : 'save');
    setFeedback(null);

    try {
      const saved = await onSaveNew(effectiveName);
      setFeedback({
        kind: 'success',
        message: editingRecord
          ? `Saved "${saved.name}" as a new QR code.`
          : `Saved "${saved.name}" to My QR Library.`,
      });
    } catch (err) {
      setFeedback({
        kind: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to save QR code locally.',
      });
    } finally {
      setIsSaving(false);
      setSavingMode(null);
    }
  };

  const handleUpdate = async () => {
    if (!canSave || !editingRecord) return;
    setIsSaving(true);
    setSavingMode('update');
    setFeedback(null);

    try {
      const updated = await onUpdateExisting(editingRecord.id, effectiveName);
      setFeedback({
        kind: 'success',
        message: `Updated "${updated.name}" in My QR Library.`,
      });
    } catch (err) {
      setFeedback({
        kind: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to update saved QR code.',
      });
    } finally {
      setIsSaving(false);
      setSavingMode(null);
    }
  };

  return (
    <Card
      variant="elevated"
      padding="none"
      className="overflow-hidden border-border-default/80"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-border-subtle bg-surface-canvas/75">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-brand-50 text-brand-600 border border-brand-200/70">
            {editingRecord ? (
              <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Bookmark className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.07em] text-ink-muted">
              Local Library
            </p>
            <p className="text-sm font-semibold text-ink-primary truncate">
              {editingRecord ? 'Update Saved QR' : 'Save QR Code'}
            </p>
          </div>
        </div>

        <Link
          to="/library"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:text-brand-700 transition-colors shrink-0"
        >
          <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Library</span>
          {libraryCount !== null && (
            <Badge variant="brand" size="sm">
              {libraryCount}
            </Badge>
          )}
        </Link>
      </div>

      <div className="p-5 space-y-4 bg-surface-elevated">
        {editingRecord && (
          <div
            data-testid="editing-banner"
            className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-brand-200 bg-brand-50/70 px-3 py-2 text-xs text-brand-800"
          >
            <span className="truncate">
              Editing <strong className="font-semibold">{editingRecord.name}</strong>
            </span>
            <button
              type="button"
              onClick={onDetachEditing}
              className="inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[11px] font-medium text-brand-700 hover:bg-brand-100 transition-colors cursor-pointer shrink-0"
              title="Stop editing this record and create a fresh QR"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              <span>New</span>
            </button>
          </div>
        )}

        <Input
          label="QR code name"
          placeholder={suggestedName}
          maxLength={MAX_SAVED_QR_NAME_LENGTH}
          value={displayedName}
          onChange={(event) => {
            setNameDraft(event.target.value);
            setHasCustomName(true);
          }}
          hint="Saved locally in your browser (IndexedDB) with full styling and logo."
        />

        {editingRecord ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button
              variant="subtle"
              size="md"
              fullWidth
              disabled={!canSave}
              isLoading={savingMode === 'update'}
              onClick={handleUpdate}
              leftIcon={
                <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
              }
            >
              Update Saved QR
            </Button>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              disabled={!canSave}
              isLoading={savingMode === 'as-new'}
              onClick={handleSaveNew}
              leftIcon={<CopyPlus className="h-4 w-4" aria-hidden="true" />}
            >
              Save as New
            </Button>
          </div>
        ) : (
          <Button
            variant="subtle"
            size="md"
            fullWidth
            disabled={!canSave}
            isLoading={savingMode === 'save'}
            onClick={handleSaveNew}
            leftIcon={<Bookmark className="h-4 w-4" aria-hidden="true" />}
          >
            Save QR Code
          </Button>
        )}

        {feedback && feedback.kind === 'success' && (
          <div
            role="status"
            data-testid="save-qr-success"
            className="flex items-start justify-between gap-2.5 rounded-[var(--radius-md)] border border-success-200 bg-success-50 px-3.5 py-2.5 text-xs text-success-700"
          >
            <div className="flex items-start gap-2 min-w-0">
              <CheckCircle2
                className="h-4 w-4 shrink-0 mt-0.5 text-success-600"
                aria-hidden="true"
              />
              <p className="leading-relaxed">{feedback.message}</p>
            </div>
            <Link
              to="/library"
              className="inline-flex items-center gap-1 font-semibold text-success-700 hover:underline shrink-0"
            >
              <span>View</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        )}

        {feedback && feedback.kind === 'error' && (
          <div
            role="alert"
            data-testid="save-qr-error"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-danger-200 bg-danger-50 px-3.5 py-2.5 text-xs text-danger-700"
          >
            <AlertCircle
              className="h-4 w-4 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="font-medium leading-relaxed">{feedback.message}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
