import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';

const tones: Record<BadgeTone, string> = {
    neutral: 'border-border-soft bg-background-alt text-foreground-muted dark:border-white/15 dark:bg-white/5 dark:text-white/55',
    brand: 'border-brand/25 bg-brand/5 text-brand dark:border-brand-secondary/30 dark:bg-brand-secondary/10 dark:text-brand-secondary',
    success: 'border-emerald-600/25 bg-emerald-500/8 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300',
    warning: 'border-amber-600/25 bg-amber-500/8 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300',
    danger: 'border-red-600/25 bg-red-500/8 text-red-700 dark:border-red-400/30 dark:bg-red-400/10 dark:text-red-300',
    info: 'border-sky-600/25 bg-sky-500/8 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300',
};

export function Badge({ tone = 'neutral', className = '', children }: { tone?: BadgeTone; className?: string; children: ReactNode }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-[0.625rem] font-bold tracking-[0.1em] whitespace-nowrap uppercase',
                tones[tone],
                className,
            )}
        >
            {children}
        </span>
    );
}

export function StatusBadge({ label, tone = 'neutral', className = '' }: { label: string; tone?: BadgeTone; className?: string }) {
    const dot: Record<BadgeTone, string> = {
        neutral: 'bg-foreground-muted dark:bg-white/50',
        brand: 'bg-brand dark:bg-brand-secondary',
        success: 'bg-emerald-500 dark:bg-emerald-400',
        warning: 'bg-amber-500 dark:bg-amber-400',
        danger: 'bg-red-500 dark:bg-red-400',
        info: 'bg-sky-500 dark:bg-sky-400',
    };

    return (
        <Badge tone={tone} className={className}>
            <span className={cn('size-1.5 shrink-0 rounded-full', dot[tone])} />
            {label}
        </Badge>
    );
}
