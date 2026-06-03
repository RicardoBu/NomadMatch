import { HTMLAttributes } from 'react';
import { cx } from '@/utils/cx';

type Padding = 'none' | 'sm' | 'md' | 'lg';

const paddings: Record<Padding, string> = {
    none: '',
    sm:   'p-4',
    md:   'p-6',
    lg:   'p-8',
};

type CardProps = HTMLAttributes<HTMLDivElement> & {
    padding?: Padding;
};

export function Card({ padding = 'md', className, children, ...props }: CardProps) {
    return (
        <div
            className={cx(
                'bg-surface rounded-[16px]',
                'shadow-[0_1px_4px_0_rgb(0_0_0/0.06),0_4px_16px_0_rgb(0_0_0/0.06)]',
                paddings[padding],
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}
