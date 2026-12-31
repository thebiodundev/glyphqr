import { useId, type Ref, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
  ref?: Ref<HTMLTextAreaElement>;
}

export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 4,
  className,
  containerClassName,
  disabled,
  ref,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-message`;
  const hasError = Boolean(error);
  const message = error ?? hint;

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', containerClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="text-[13px] font-medium text-ink-primary tracking-[-0.005em]"
        >
          {label}
        </label>
      )}

      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          'w-full rounded-[var(--radius-md)] bg-surface-elevated px-3.5 py-2.5 text-sm leading-relaxed text-ink-primary placeholder:text-ink-subtle',
          'border shadow-xs transition-all duration-150 ease-[var(--ease-snappy)] resize-y min-h-[96px]',
          'focus:outline-none focus:ring-4',
          hasError
            ? 'border-danger-600/70 focus:border-danger-600 focus:ring-danger-600/12'
            : 'border-border-default hover:border-border-strong focus:border-brand-500 focus:ring-brand-500/12',
          'disabled:bg-surface-subtle disabled:text-ink-muted disabled:cursor-not-allowed disabled:shadow-none',
          className
        )}
        {...props}
      />

      {message && (
        <p
          id={messageId}
          className={cn(
            'text-xs leading-relaxed',
            hasError ? 'text-danger-600 font-medium' : 'text-ink-muted'
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
