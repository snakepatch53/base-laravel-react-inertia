import { cn } from '@/lib/utils';

export function Layout({ as = 'label', className, label, error, children }) {
    const Component = as as any;

    return (
        <Component className={cn('flex h-24 flex-col', className)}>
            <span className="label pl-1 text-sm font-bold">{label}</span>
            {children}
            <span className="error mt-0.5 h-6 truncate text-sm text-red-500">{error || ''}</span>
        </Component>
    );
}
