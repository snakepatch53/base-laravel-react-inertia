import { cn } from '@/lib/utils';
import { AlertTriangle, CheckCircle2, Info, XCircle, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

const tones: Record<AlertTone, { className: string; icon: LucideIcon }> = {
    info: { className: 'border-sky-500/25 bg-sky-500/8 text-sky-800 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-200', icon: Info },
    success: {
        className: 'border-emerald-500/25 bg-emerald-500/8 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-200',
        icon: CheckCircle2,
    },
    warning: {
        className: 'border-amber-500/25 bg-amber-500/8 text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-200',
        icon: AlertTriangle,
    },
    danger: {
        className: 'border-red-500/25 bg-red-500/8 text-red-800 dark:border-red-400/25 dark:bg-red-400/10 dark:text-red-200',
        icon: XCircle,
    },
};

export function Alert({
    tone = 'info',
    title,
    children,
    className = '',
}: {
    tone?: AlertTone;
    title?: string;
    children?: ReactNode;
    className?: string;
}) {
    const { className: toneClass, icon: Icon } = tones[tone];

    return (
        <div className={cn('flex items-start gap-3 rounded-sm border px-4 py-3 text-sm', toneClass, className)}>
            <Icon className="mt-0.5 size-4 shrink-0" />
            <div className="min-w-0">
                {title && <p className="font-semibold">{title}</p>}
                {children && <div className={cn('leading-relaxed', title && 'mt-1')}>{children}</div>}
            </div>
        </div>
    );
}
