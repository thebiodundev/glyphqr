import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cn } from '@/lib/cn';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  inputSize?: InputSize;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
  containerClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

const inputSizeClasses: Record<InputSize, string> = {
  sm: 'h-8.5 text-[13px] rounded-[var(--radius-sm)]',
  md: 'h-10 text-sm rounded-[var(--radius-md)]',
  lg: 'h-11.5 text-[15px] rounded-[var(--radius-md)]',
};

export function Input({
  label,
  hint,
  error,
  inputSize = 'md',
  leftIcon,
  rightElement,
  id,
  className,
  containerClassName,
  disabled,
  ref,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const hasError = Boolean(error);
  const message = error ?? hint;

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-[13px] font-medium text-ink-primary tracking-[-0.005em]"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className={cn(
              'pointer-events-none absolute left-3 inline-flex items-center text-ink-muted',
              hasError && 'text-danger-600'
            )}
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn(
            'w-full bg-surface-elevated text-ink-primary placeholder:text-ink-subtle',
            'border shadow-xs transition-all duration-150 ease-[var(--ease-snappy)]',
            'focus:outline-none focus:ring-4',
            hasError
              ? 'border-danger-600/70 focus:border-danger-600 focus:ring-danger-600/12'
              : 'border-border-default hover:border-border-strong focus:border-brand-500 focus:ring-brand-500/12',
            'disabled:bg-surface-subtle disabled:text-ink-muted disabled:cursor-not-allowed disabled:shadow-none',
            inputSizeClasses[inputSize],
            leftIcon ? 'pl-9.5' : 'pl-3.5',
            rightElement ? 'pr-10' : 'pr-3.5',
            className
          )}
          {...props}
        />

        {rightElement && (
          <span className="absolute right-2.5 inline-flex items-center">
            {rightElement}
          </span>
        )}
      </div>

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
