import { InputHTMLAttributes, forwardRef } from 'react';
import { cx } from '@/utils/cx';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    error?: string;
    hint?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, hint, className, id, ...props }, ref) => {
        const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

        return (
            <div className="flex flex-col gap-1.5">
                {label && (
                    <label htmlFor={inputId} className="text-sm font-medium text-text">
                        {label}
                    </label>
                )}

                <input
                    ref={ref}
                    id={inputId}
                    className={cx(
                        'w-full px-4 py-2.5 rounded-[12px] text-base text-text bg-surface',
                        'border border-muted/30 outline-none transition-all duration-150',
                        'placeholder:text-muted',
                        'focus:border-primary focus:ring-2 focus:ring-primary/20',
                        error && 'border-error focus:border-error focus:ring-error/20',
                        className,
                    )}
                    {...props}
                />

                {error && (
                    <p className="text-xs text-error">{error}</p>
                )}
                {hint && !error && (
                    <p className="text-xs text-muted">{hint}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
