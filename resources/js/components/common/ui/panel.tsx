import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function Panel({
    className = '',
    interactive = false,
    children,
}: {
    className?: string;
    interactive?: boolean;
    children: ReactNode;
}) {
    return <div className={cn('panel-sheet', interactive && 'panel-sheet-interactive', className)}>{children}</div>;
}

export function SectionHeader({
    title,
    description,
    icon: Icon,
    actions,
    className = '',
}: {
    title: string;
    description?: string;
    icon?: LucideIcon;
    actions?: ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('flex flex-wrap items-start justify-between gap-3', className)}>
            <div className="min-w-0">
                <h2 className="text-brand flex items-center gap-2 text-base leading-tight font-extrabold tracking-tight uppercase dark:text-white">
                    {Icon && <Icon className="text-brand-accent size-4 shrink-0" />}
                    {title}
                </h2>
                {description && <p className="text-foreground-muted mt-1 text-sm leading-relaxed dark:text-white/50">{description}</p>}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </div>
    );
}

export function PageHeader({
    title,
    description,
    icon: Icon,
    actions,
    context,
    className = '',
}: {
    title: string;
    description?: string;
    icon?: LucideIcon;
    actions?: ReactNode;
    context?: ReactNode;
    className?: string;
}) {
    return (
        <section className={cn('panel-sheet flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between', className)}>
            <div className="min-w-0">
                <h1 className="text-brand flex items-center gap-2 text-xl leading-tight font-extrabold tracking-tight uppercase dark:text-white">
                    {Icon && <Icon className="text-brand-accent size-5 shrink-0" />}
                    {title}
                </h1>
                {description && <p className="text-foreground-muted mt-1 text-sm leading-relaxed dark:text-white/50">{description}</p>}
                {context && <div className="mt-2 flex flex-wrap items-center gap-2">{context}</div>}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </section>
    );
}
