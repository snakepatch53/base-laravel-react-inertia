import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function FormField({
    label,
    htmlFor,
    error,
    hint,
    required = false,
    disabled = false,
    action,
    className = '',
    children,
}: {
    label?: ReactNode;
    htmlFor?: string;
    error?: string;
    hint?: string;
    required?: boolean;
    disabled?: boolean;
    action?: ReactNode;
    className?: string;
    children: ReactNode;
}) {
    return (
        <div className={cn('flex min-w-0 flex-col gap-1.5', disabled && 'opacity-55', className)}>
            {(label || action) && (
                <div className="flex min-h-5 items-center justify-between gap-2">
                    {label && (
                        <label htmlFor={htmlFor} className="panel-label flex items-center gap-1 pl-0.5">
                            {required && <span className="text-brand-accent">*</span>}
                            {label}
                        </label>
                    )}
                    {action}
                </div>
            )}
            {children}
            {hint && !error && <p className="text-foreground-muted text-[0.6875rem] leading-relaxed dark:text-white/40">{hint}</p>}
            <p className="min-h-4 truncate text-[0.625rem] text-red-600 dark:text-red-400">{error || ''}</p>
        </div>
    );
}

export function FormSection({
    title,
    description,
    icon: Icon,
    className = '',
    classNameGrid = '',
    columns = 2,
    children,
}: {
    title?: string;
    description?: string;
    icon?: LucideIcon;
    className?: string;
    classNameGrid?: string;
    columns?: 1 | 2 | 3;
    children: ReactNode;
}) {
    return (
        <section className={cn('panel-sheet flex flex-col gap-4 p-5 sm:p-7', className)}>
            {(title || description) && (
                <header className="flex flex-col gap-1">
                    {title && (
                        <h2 className="text-brand flex items-center gap-2 border-l-2 border-brand-accent pl-3 text-base leading-tight font-extrabold tracking-tight uppercase dark:text-white">
                            {Icon && <Icon className="size-4 shrink-0 opacity-80" />}
                            {title}
                        </h2>
                    )}
                    {description && (
                        <p className="text-foreground-muted pl-3 text-sm leading-relaxed dark:text-white/50">{description}</p>
                    )}
                </header>
            )}
            <div
                className={cn(
                    'grid min-w-0 gap-x-5 gap-y-1 sm:gap-x-8',
                    columns === 2 && 'lg:grid-cols-2',
                    columns === 3 && 'sm:grid-cols-2 lg:grid-cols-3',
                    classNameGrid,
                )}
            >
                {children}
            </div>
        </section>
    );
}

export function FormActions({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <div
            className={cn(
                'col-span-full mt-1 flex flex-wrap items-center justify-end gap-2 border-t border-border-soft pt-4 dark:border-white/10',
                className,
            )}
        >
            {children}
        </div>
    );
}
