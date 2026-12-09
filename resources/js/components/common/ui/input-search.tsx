import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';

export function InputSearch({
    className = '',
    onSearch,
    ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> & { onSearch: (value: string) => void; className?: string }) {
    return (
        <div
            className={cn(
                'border-border-soft focus-within:border-brand flex h-10 items-center rounded-sm border bg-white transition-colors dark:border-white/15 dark:bg-white/5',
                className,
            )}
        >
            <Search className="text-foreground-muted ml-3 size-4 shrink-0 dark:text-white/40" />
            <input
                type="search"
                className="text-foreground placeholder:text-foreground-muted/60 h-full w-full bg-transparent px-2.5 text-sm outline-none dark:text-white dark:placeholder:text-white/35"
                onChange={(event) => onSearch(event.target.value)}
                {...props}
            />
        </div>
    );
}
