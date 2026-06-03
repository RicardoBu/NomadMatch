import { HTMLAttributes } from 'react';
import { cx } from '@/utils/cx';

type Variant = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'muted';

const variants: Record<Variant, string> = {
    primary:   'bg-primary/15   text-primary',
    secondary: 'bg-secondary/15 text-secondary',
    success:   'bg-success/15   text-success',
    error:     'bg-error/15     text-error',
    warning:   'bg-warning/15   text-warning',
    info:      'bg-info/15      text-info',
    muted:     'bg-muted/15     text-muted',
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
    variant?: Variant;
};

export function Badge({ variant = 'primary', className, children, ...props }: BadgeProps) {
    return (
        <span
            className={cx(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
                variants[variant],
                className,
            )}
            {...props}
        >
            {children}
        </span>
    );
}
