import { cn } from '@/lib/utils';
import type { DocGroup } from '@/types';
import { Link } from '@inertiajs/react';

export function DocsSidebar({ groups, current }: { groups: DocGroup[]; current?: string }) {
    return (
        <aside className="lg:sticky lg:top-24 lg:h-[calc(100svh-7rem)] lg:overflow-y-auto lg:pr-4">
            <nav className="space-y-6">
                {groups.map((group) => (
                    <div key={group.title}>
                        <p className="text-foreground-muted dark:text-foreground-muted-dark text-xs font-semibold tracking-[0.18em] uppercase">
                            {group.title}
                        </p>
                        <ul className="mt-2 space-y-0.5">
                            {group.docs.map((doc) => (
                                <li key={doc.slug}>
                                    <Link
                                        href={route('docs.show', doc.slug)}
                                        className={cn(
                                            'block rounded-lg px-3 py-1.5 text-sm transition-colors',
                                            current === doc.slug
                                                ? 'bg-brand/10 text-brand dark:text-foreground-dark dark:bg-white/10 font-medium'
                                                : 'text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark',
                                        )}
                                    >
                                        {doc.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>
        </aside>
    );
}
