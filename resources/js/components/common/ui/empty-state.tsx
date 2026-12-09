import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function EmptyState({
    title,
    description,
    icon: Icon,
    children,
    className = '',
}: {
    title: string;
    description?: string;
    icon?: LucideIcon;
    children?: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'panel-grid-paper border-border-soft dark:bg-background-dark-2 flex flex-col items-center justify-center border border-dashed bg-white px-6 py-14 text-center dark:border-white/15',
                className,
            )}
        >
            {Icon && (
                <span className="border-border-soft text-brand-accent mb-4 flex size-12 items-center justify-center border dark:border-white/15">
                    <Icon className="size-5" />
                </span>
            )}
            <h3 className="text-brand text-xl leading-tight font-extrabold tracking-tight uppercase dark:text-white">{title}</h3>
            {description && (
                <p className="text-foreground-muted mt-2 max-w-md text-sm leading-relaxed dark:text-white/50">{description}</p>
            )}
            {children && <div className="mt-5 flex flex-wrap items-center justify-center gap-3">{children}</div>}
        </div>
    );
}
