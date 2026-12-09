import type { TocItem } from '@/types';

export function DocsToc({ items }: { items: TocItem[] }) {
    if (items.length === 0) {
        return null;
    }

    return (
        <aside className="hidden xl:block">
            <div className="sticky top-24">
                <p className="text-foreground-muted dark:text-foreground-muted-dark text-xs font-semibold tracking-[0.18em] uppercase">
                    En esta página
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                    {items.map((item) => (
                        <li key={`${item.id}-${item.level}`} className={item.level === 3 ? 'pl-3' : ''}>
                            <a
                                href={`#${item.id}`}
                                className="text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark transition-colors"
                            >
                                {item.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}
