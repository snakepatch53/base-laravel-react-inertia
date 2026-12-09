import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export function Spinner({ className = '', label = 'Cargando' }: { className?: string; label?: string }) {
    return (
        <span role="status" aria-label={label} className={cn('inline-flex', className)}>
            <Loader2 className="size-4 animate-spin" />
        </span>
    );
}

export function Skeleton({ className = '' }: { className?: string }) {
    return <span className={cn('bg-foreground/8 dark:bg-white/10 block animate-pulse rounded-sm', className)} />;
}
