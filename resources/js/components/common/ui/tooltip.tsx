import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

export function Tooltip({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
    return (
        <span className={cn('group/tooltip relative inline-flex', className)}>
            {children}
            <span
                role="tooltip"
                className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-1/2 z-50 hidden -translate-x-1/2 border border-white/15 bg-brand px-2.5 py-1.5 text-[0.625rem] font-bold tracking-[0.1em] whitespace-nowrap text-white uppercase shadow-[4px_4px_0_rgba(32,41,134,0.18)] group-hover/tooltip:block group-focus-within/tooltip:block dark:border-white/10"
            >
                {label}
            </span>
        </span>
    );
}
