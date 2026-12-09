import { cn } from '@/lib/utils';
import { router, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({
    currentPage,
    lastPage,
    className = '',
}: {
    currentPage: number;
    lastPage: number;
    className?: string;
}) {
    const { url } = usePage();
    if (lastPage <= 1) return null;

    const goTo = (page: number) => {
        const target = Math.min(Math.max(page, 1), lastPage);
        const base = new URL(url, window.location.origin);
        base.searchParams.set('page', String(target));
        router.get(`${base.pathname}${base.search}`, {}, { preserveState: true, preserveScroll: true, replace: true });
    };

    return (
        <div className={cn('flex flex-wrap items-center justify-between gap-3', className)}>
            <span className="panel-value text-foreground-muted text-xs dark:text-white/45">
                Página {currentPage} de {lastPage}
            </span>
            <div className="flex items-center gap-1">
                <button
                    type="button"
                    aria-label="Página anterior"
                    disabled={currentPage <= 1}
                    onClick={() => goTo(currentPage - 1)}
                    className="border-border-soft text-foreground-muted hover:border-brand-accent hover:text-brand-accent-deep flex size-8 items-center justify-center rounded-sm border transition-colors disabled:cursor-not-allowed disabled:opacity-30 dark:border-white/15 dark:text-white/50 dark:hover:border-brand-secondary dark:hover:text-brand-secondary"
                >
                    <ChevronLeft className="size-4" />
                </button>
                <button
                    type="button"
                    aria-label="Página siguiente"
                    disabled={currentPage >= lastPage}
                    onClick={() => goTo(currentPage + 1)}
                    className="border-border-soft text-foreground-muted hover:border-brand-accent hover:text-brand-accent-deep flex size-8 items-center justify-center rounded-sm border transition-colors disabled:cursor-not-allowed disabled:opacity-30 dark:border-white/15 dark:text-white/50 dark:hover:border-brand-secondary dark:hover:text-brand-secondary"
                >
                    <ChevronRight className="size-4" />
                </button>
            </div>
        </div>
    );
}
