import { ButtonHTMLAttributes } from 'react';
import { cx } from '@/utils/cx';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size    = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
    primary:   'bg-primary text-white hover:bg-primary-dark active:opacity-80',
    secondary: 'bg-secondary text-white hover:opacity-90 active:opacity-80',
    outline:   'border border-primary text-primary bg-transparent hover:bg-primary/10',
    ghost:     'text-primary bg-transparent hover:bg-primary/10',
    danger:    'bg-error text-white hover:opacity-90 active:opacity-80',
};

const sizes: Record<Size, string> = {
    sm: 'px-3 py-1.5 text-sm  rounded-[8px]',
    md: 'px-4 py-2   text-base rounded-[12px]',
    lg: 'px-6 py-3   text-lg  rounded-[16px]',
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
    fullWidth?: boolean;
};

export function Button({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className,
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            className={cx(
                'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                variants[variant],
                sizes[size],
                fullWidth && 'w-full',
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
}
