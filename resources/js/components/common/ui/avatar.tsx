import { cn } from '@/lib/utils';

function initials(name: string) {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('')
        .toUpperCase();
}

export function Avatar({
    name,
    src,
    size = 'md',
    className = '',
}: {
    name: string;
    src?: string | null;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}) {
    const dimensions = { sm: 'size-8 text-[0.625rem]', md: 'size-9 text-xs', lg: 'size-12 text-sm' };

    return (
        <span
            className={cn(
                'border-border-soft bg-brand/8 text-brand flex shrink-0 items-center justify-center overflow-hidden rounded-full border font-bold dark:border-white/15 dark:bg-white/10 dark:text-white',
                dimensions[size],
                className,
            )}
        >
            {src ? <img src={src} alt={name} className="size-full object-cover" /> : initials(name)}
        </span>
    );
}
