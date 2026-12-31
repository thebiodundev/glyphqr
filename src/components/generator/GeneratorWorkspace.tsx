import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { AlertCircle, RotateCcw } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import {
  assessScannability,
  createDefaultCustomization,
  createInitialFormState,
  DEFAULT_COLORS,
  DEFAULT_CORNERS,
  DEFAULT_FRAME,
  DEFAULT_LOGO,
  DEFAULT_PATTERN,
  evaluateQrForm,
  getSavedQrCode,
  listSavedQrCodes,
  QR_TYPE_MAP,
  saveNewQrCode,
  updateSavedQrCode,
  useStyledQrGenerator,
  type EmailFormData,
  type LocationFormData,
  type PhoneFormData,
  type QrColorSettings,
  type QrCornerSettings,
  type QrCustomizationState,
  type QrFormStateMap,
  type QrFrameSettings,
  type QrLogoSettings,
  type QrPatternSettings,
  type QrType,
  type SavedQrRecord,
  type SmsFormData,
  type TextFormData,
  type UrlFormData,
  type WifiFormData,
} from '@/features/qr';
import {
  EmailForm,
  LocationForm,
  PhoneForm,
  SmsForm,
  TextForm,
  UrlForm,
  WifiForm,
} from './forms';
import { ExportPanel } from './ExportPanel';
import { QrPreviewPanel } from './QrPreviewPanel';
import { QR_TYPE_ICONS, QrTypeSelector } from './QrTypeSelector';
import { SaveQrPanel } from './SaveQrPanel';
import { CustomizationStudio } from './studio';

type TouchedMap = {
  [K in QrType]: Partial<Record<keyof QrFormStateMap[K], boolean>>;
};

function createInitialTouchedMap(): TouchedMap {
  return {
    url: {},
    text: {},
    wifi: {},
    email: {},
    phone: {},
    sms: {},
    location: {},
  };
}

export function GeneratorWorkspace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const editId = searchParams.get('edit');

  const [activeType, setActiveType] = useState<QrType>('url');
  const [formState, setFormState] = useState<QrFormStateMap>(
    createInitialFormState
  );
  const [touchedState, setTouchedState] = useState<TouchedMap>(
    createInitialTouchedMap
  );
  const [customization, setCustomization] = useState<QrCustomizationState>(
    createDefaultCustomization
  );
  const [editingRecord, setEditingRecord] = useState<SavedQrRecord | null>(
    null
  );
  const [editLoadNotice, setEditLoadNotice] = useState<string | null>(null);
  const [libraryCount, setLibraryCount] = useState<number | null>(null);

  // Track active logo blob object URL for deterministic memory cleanup
  const logoObjectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (logoObjectUrlRef.current) {
        URL.revokeObjectURL(logoObjectUrlRef.current);
        logoObjectUrlRef.current = null;
      }
    };
  }, []);

  const revokeActiveLogoUrl = () => {
    if (logoObjectUrlRef.current) {
      URL.revokeObjectURL(logoObjectUrlRef.current);
      logoObjectUrlRef.current = null;
    }
  };

  // Load saved library count on mount
  useEffect(() => {
    let active = true;
    listSavedQrCodes()
      .then(({ items }) => {
        if (active) setLibraryCount(items.length);
      })
      .catch(() => {
        if (active) setLibraryCount(null);
      });
    return () => {
      active = false;
    };
  }, []);

  // Restore saved QR when navigating via /generate?edit=<id>
  useEffect(() => {
    if (!editId) {
      setEditLoadNotice(null);
      return;
    }

    let cancelled = false;

    getSavedQrCode(editId)
      .then((record) => {
        if (cancelled) return;
        if (!record) {
          setEditingRecord(null);
          setEditLoadNotice(
            'The requested saved QR code could not be found in local storage.'
          );
          return;
        }

        revokeActiveLogoUrl();
        setEditLoadNotice(null);
        setEditingRecord(record);
        setActiveType(record.type);
        setFormState((prev) => ({
          ...prev,
          [record.type]: { ...record.formData },
        }));
        setTouchedState(createInitialTouchedMap());
        setCustomization({
          colors: { ...record.customization.colors },
          pattern: { ...record.customization.pattern },
          corners: { ...record.customization.corners },
          logo: { ...record.customization.logo },
          frame: { ...record.customization.frame },
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setEditLoadNotice(
          err instanceof Error
            ? err.message
            : 'Unable to load saved QR code from local storage.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [editId]);

  const activeDefinition = QR_TYPE_MAP[activeType];
  const ActiveIcon = QR_TYPE_ICONS[activeType];

  const evaluation = useMemo(
    () => evaluateQrForm(activeType, formState),
    [activeType, formState]
  );

  const scannability = useMemo(
    () => assessScannability(customization),
    [customization]
  );

  const { dataUrl, status, error, regenerate } = useStyledQrGenerator(
    evaluation.isValid ? evaluation.payload : null,
    customization
  );

  const updateForm = <K extends QrType>(type: K, next: QrFormStateMap[K]) => {
    setFormState((prev) => ({
      ...prev,
      [type]: next,
    }));
  };

  const markFieldTouched = <K extends QrType>(
    type: K,
    field: keyof QrFormStateMap[K]
  ) => {
    setTouchedState((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: true,
      },
    }));
  };

  const handleResetActiveForm = () => {
    const defaults = createInitialFormState();
    setFormState((prev) => ({
      ...prev,
      [activeType]: defaults[activeType],
    }));
    setTouchedState((prev) => ({
      ...prev,
      [activeType]: {},
    }));
  };

  // Customization handlers (never touch formState)
  const handleChangeColors = (colors: QrColorSettings) => {
    setCustomization((prev) => ({ ...prev, colors }));
  };

  const handleResetColors = () => {
    setCustomization((prev) => ({ ...prev, colors: { ...DEFAULT_COLORS } }));
  };

  const handleChangePattern = (pattern: QrPatternSettings) => {
    setCustomization((prev) => ({ ...prev, pattern }));
  };

  const handleResetPattern = () => {
    setCustomization((prev) => ({ ...prev, pattern: { ...DEFAULT_PATTERN } }));
  };

  const handleChangeCorners = (corners: QrCornerSettings) => {
    setCustomization((prev) => ({ ...prev, corners }));
  };

  const handleResetCorners = () => {
    setCustomization((prev) => ({
      ...prev,
      corners: { ...DEFAULT_CORNERS },
      colors: {
        ...prev.colors,
        cornerSquare: prev.colors.foreground,
        cornerDot: prev.colors.foreground,
      },
    }));
  };

  const handleUploadLogo = (file: File) => {
    revokeActiveLogoUrl();
    const nextUrl = URL.createObjectURL(file);
    logoObjectUrlRef.current = nextUrl;

    setCustomization((prev) => ({
      ...prev,
      logo: {
        ...prev.logo,
        url: nextUrl,
        fileName: file.name,
        fileSize: file.size,
      },
    }));
  };

  const handleUpdateLogo = (patch: Partial<QrLogoSettings>) => {
    setCustomization((prev) => ({
      ...prev,
      logo: {
        ...prev.logo,
        ...patch,
      },
    }));
  };

  const handleRemoveLogo = () => {
    revokeActiveLogoUrl();
    setCustomization((prev) => ({
      ...prev,
      logo: { ...DEFAULT_LOGO },
    }));
  };

  const handleChangeFrame = (frame: QrFrameSettings) => {
    setCustomization((prev) => ({ ...prev, frame }));
  };

  const handleResetFrame = () => {
    setCustomization((prev) => ({ ...prev, frame: { ...DEFAULT_FRAME } }));
  };

  const handleResetAllCustomization = () => {
    revokeActiveLogoUrl();
    setCustomization(createDefaultCustomization());
  };

  const handleSaveNewQr = async (name: string): Promise<SavedQrRecord> => {
    if (!evaluation.isValid || !evaluation.payload) {
      throw new Error('Enter valid QR content before saving.');
    }

    const saved = await saveNewQrCode({
      name,
      type: activeType,
      formData: formState[activeType],
      payload: evaluation.payload,
      summary: evaluation.summary ?? evaluation.payload,
      customization,
      thumbnailDataUrl: dataUrl,
    });

    setEditingRecord(saved);
    setLibraryCount((prev) => (prev === null ? 1 : prev + 1));
    setSearchParams({ edit: saved.id }, { replace: true });
    return saved;
  };

  const handleUpdateSavedQr = async (
    id: string,
    name: string
  ): Promise<SavedQrRecord> => {
    if (!evaluation.isValid || !evaluation.payload) {
      throw new Error('Enter valid QR content before updating.');
    }

    const updated = await updateSavedQrCode(id, {
      name,
      type: activeType,
      formData: formState[activeType],
      payload: evaluation.payload,
      summary: evaluation.summary ?? evaluation.payload,
      customization,
      thumbnailDataUrl: dataUrl,
    });

    setEditingRecord(updated);
    return updated;
  };

  const handleDetachEditing = () => {
    setEditingRecord(null);
    setEditLoadNotice(null);
    if (searchParams.has('edit')) {
      const next = new URLSearchParams(searchParams);
      next.delete('edit');
      setSearchParams(next, { replace: true });
    }
  };

  const renderActiveForm = () => {
    switch (activeType) {
      case 'url':
        return (
          <UrlForm
            data={formState.url}
            errors={evaluation.errors as Partial<Record<keyof UrlFormData, string>>}
            touched={touchedState.url}
            normalizedHint={evaluation.normalizedHint}
            onChange={(next) => updateForm('url', next)}
            onBlur={(field) => markFieldTouched('url', field)}
          />
        );
      case 'text':
        return (
          <TextForm
            data={formState.text}
            errors={evaluation.errors as Partial<Record<keyof TextFormData, string>>}
            touched={touchedState.text}
            onChange={(next) => updateForm('text', next)}
            onBlur={(field) => markFieldTouched('text', field)}
          />
        );
      case 'wifi':
        return (
          <WifiForm
            data={formState.wifi}
            errors={evaluation.errors as Partial<Record<keyof WifiFormData, string>>}
            touched={touchedState.wifi}
            onChange={(next) => updateForm('wifi', next)}
            onBlur={(field) => markFieldTouched('wifi', field)}
          />
        );
      case 'email':
        return (
          <EmailForm
            data={formState.email}
            errors={evaluation.errors as Partial<Record<keyof EmailFormData, string>>}
            touched={touchedState.email}
            onChange={(next) => updateForm('email', next)}
            onBlur={(field) => markFieldTouched('email', field)}
          />
        );
      case 'phone':
        return (
          <PhoneForm
            data={formState.phone}
            errors={evaluation.errors as Partial<Record<keyof PhoneFormData, string>>}
            touched={touchedState.phone}
            onChange={(next) => updateForm('phone', next)}
            onBlur={(field) => markFieldTouched('phone', field)}
          />
        );
      case 'sms':
        return (
          <SmsForm
            data={formState.sms}
            errors={evaluation.errors as Partial<Record<keyof SmsFormData, string>>}
            touched={touchedState.sms}
            onChange={(next) => updateForm('sms', next)}
            onBlur={(field) => markFieldTouched('sms', field)}
          />
        );
      case 'location':
        return (
          <LocationForm
            data={formState.location}
            errors={
              evaluation.errors as Partial<Record<keyof LocationFormData, string>>
            }
            touched={touchedState.location}
            onChange={(next) => updateForm('location', next)}
            onBlur={(field) => markFieldTouched('location', field)}
          />
        );
    }
  };

  return (
    <div className="space-y-5">
      {editLoadNotice && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-warning-200 bg-warning-50 px-4 py-3 text-xs text-warning-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-warning-600" aria-hidden="true" />
          <p className="leading-relaxed">{editLoadNotice}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left Panel: Content Type, Dynamic Input Form & Customization Studio */}
      <div className="lg:col-span-7 space-y-5">
        <Card variant="default" padding="md">
          <CardHeader>
            <CardTitle className="text-[15px]">1. Choose QR type</CardTitle>
            <CardDescription className="text-[13px]">
              Select the type of data you want to encode. Your draft is preserved
              when switching tabs.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <QrTypeSelector value={activeType} onChange={setActiveType} />
          </CardContent>
        </Card>

        <Card
          id={`qr-panel-${activeType}`}
          role="tabpanel"
          aria-labelledby={`qr-tab-${activeType}`}
          variant="default"
          padding="md"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-subtle">
            <div className="flex items-start gap-3 min-w-0">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-brand-50 text-brand-600 border border-brand-200/70">
                <ActiveIcon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-base font-semibold tracking-[-0.015em] text-ink-primary">
                  2. {activeDefinition.label} details
                </h2>
                <p className="mt-0.5 text-[13px] text-ink-secondary">
                  {activeDefinition.description}
                </p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              disabled={evaluation.isEmpty}
              onClick={handleResetActiveForm}
              leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
              aria-label={`Clear ${activeDefinition.label} fields`}
            >
              Clear
            </Button>
          </div>

          <form
            className="mt-5"
            noValidate
            onSubmit={(event) => event.preventDefault()}
          >
            {renderActiveForm()}
          </form>
        </Card>

        <CustomizationStudio
          customization={customization}
          onChangeColors={handleChangeColors}
          onResetColors={handleResetColors}
          onChangePattern={handleChangePattern}
          onResetPattern={handleResetPattern}
          onChangeCorners={handleChangeCorners}
          onResetCorners={handleResetCorners}
          onUploadLogo={handleUploadLogo}
          onUpdateLogo={handleUpdateLogo}
          onRemoveLogo={handleRemoveLogo}
          onChangeFrame={handleChangeFrame}
          onResetFrame={handleResetFrame}
          onResetAll={handleResetAllCustomization}
        />
      </div>

      {/* Right Panel: Live Styled QR Preview, Save & Export Studio */}
      <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
        <QrPreviewPanel
          typeDefinition={activeDefinition}
          payload={evaluation.isValid ? evaluation.payload : null}
          summary={evaluation.isValid ? evaluation.summary : null}
          isEmpty={evaluation.isEmpty}
          hasValidationError={!evaluation.isValid && !evaluation.isEmpty}
          dataUrl={dataUrl}
          status={status}
          generationError={error}
          frame={customization.frame}
          qrBackgroundColor={customization.colors.background}
          scannability={scannability}
          onRegenerate={regenerate}
        />

        <SaveQrPanel
          typeDefinition={activeDefinition}
          payload={evaluation.isValid ? evaluation.payload : null}
          summary={evaluation.isValid ? evaluation.summary : null}
          generationStatus={status}
          editingRecord={editingRecord}
          libraryCount={libraryCount}
          onSaveNew={handleSaveNewQr}
          onUpdateExisting={handleUpdateSavedQr}
          onDetachEditing={handleDetachEditing}
        />

        <ExportPanel
          typeDefinition={activeDefinition}
          payload={evaluation.isValid ? evaluation.payload : null}
          summary={evaluation.isValid ? evaluation.summary : null}
          previewDataUrl={dataUrl}
          generationStatus={status}
          customization={customization}
        />
      </div>
      </div>
    </div>
  );
}
