import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

export function Breadcrumbs({ items, className = '' }: { items: BreadcrumbItem[]; className?: string }) {
    if (items.length === 0) return null;

    return (
        <nav aria-label="Migas de pan" className={cn('flex min-w-0 items-center gap-1.5', className)}>
            {items.map((item, index) => {
                const isLast = index === items.length - 1;
                return (
                    <span key={`${item.href}-${index}`} className="flex min-w-0 items-center gap-1.5">
                        {isLast ? (
                            <span className="text-foreground truncate text-[0.625rem] font-bold tracking-[0.12em] uppercase dark:text-white/80">
                                {item.title}
                            </span>
                        ) : (
                            <Link
                                href={item.href}
                                className="text-foreground-muted hover:text-foreground truncate text-[0.625rem] font-bold tracking-[0.12em] uppercase transition-colors dark:text-white/40 dark:hover:text-white"
                            >
                                {item.title}
                            </Link>
                        )}
                        {!isLast && <ChevronRight className="text-foreground-muted size-3 shrink-0 dark:text-white/25" />}
                    </span>
                );
            })}
        </nav>
    );
}
