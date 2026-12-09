import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function StatCard({
    label,
    value,
    hint,
    icon: Icon,
    className = '',
}: {
    label: string;
    value: ReactNode;
    hint?: string;
    icon: LucideIcon;
    className?: string;
}) {
    return (
        <div className={cn('panel-sheet panel-sheet-interactive p-5', className)}>
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="panel-label">{label}</p>
                    <p className="panel-value text-foreground mt-2 text-2xl leading-none font-semibold dark:text-white">{value}</p>
                    {hint && <p className="text-foreground-muted mt-2 text-xs leading-relaxed dark:text-white/45">{hint}</p>}
                </div>
                <div className="border-border-soft text-brand-accent flex size-9 shrink-0 items-center justify-center border dark:border-white/15">
                    <Icon className="size-4" />
                </div>
            </div>
        </div>
    );
}
