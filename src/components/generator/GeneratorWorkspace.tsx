import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import {
  createInitialFormState,
  evaluateQrForm,
  QR_TYPE_MAP,
  useQrGenerator,
  type EmailFormData,
  type LocationFormData,
  type PhoneFormData,
  type QrFormStateMap,
  type QrType,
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
import { QrPreviewPanel } from './QrPreviewPanel';
import { QR_TYPE_ICONS, QrTypeSelector } from './QrTypeSelector';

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
  const [activeType, setActiveType] = useState<QrType>('url');
  const [formState, setFormState] = useState<QrFormStateMap>(
    createInitialFormState
  );
  const [touchedState, setTouchedState] = useState<TouchedMap>(
    createInitialTouchedMap
  );

  const activeDefinition = QR_TYPE_MAP[activeType];
  const ActiveIcon = QR_TYPE_ICONS[activeType];

  const evaluation = useMemo(
    () => evaluateQrForm(activeType, formState),
    [activeType, formState]
  );

  const { dataUrl, status, error, regenerate } = useQrGenerator(
    evaluation.isValid ? evaluation.payload : null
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left Panel: QR Type Selector & Dynamic Input Form */}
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
      </div>

      {/* Right Panel: Live QR Preview & Actions */}
      <div className="lg:col-span-5">
        <QrPreviewPanel
          typeDefinition={activeDefinition}
          payload={evaluation.isValid ? evaluation.payload : null}
          summary={evaluation.isValid ? evaluation.summary : null}
          isEmpty={evaluation.isEmpty}
          hasValidationError={!evaluation.isValid && !evaluation.isEmpty}
          dataUrl={dataUrl}
          status={status}
          generationError={error}
          onRegenerate={regenerate}
        />
      </div>
    </div>
  );
}
